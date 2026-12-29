param(
  [string]$Name = "Blood-OS-Real",
  [int]$MemoryMB = 3072,
  [int]$Cpus = 2,
  [switch]$Recreate
)

$ErrorActionPreference = "Continue"
$root = Split-Path -Parent $PSScriptRoot
$out = Join-Path $PSScriptRoot "out"
$baseQcow = Join-Path $out "debian-12-genericcloud-amd64.qcow2"
$diskVdi  = Join-Path $out "Blood-OS.vdi"
$seedIso  = Join-Path $out "seed.iso"

function Find-VBox {
  $cmd = Get-Command VBoxManage -ErrorAction SilentlyContinue
  if ($cmd) { return $cmd.Source }
  foreach ($p in @("$env:ProgramFiles\Oracle\VirtualBox\VBoxManage.exe","${env:ProgramFiles(x86)}\Oracle\VirtualBox\VBoxManage.exe")) { if (Test-Path $p) { return $p } }
  throw "VBoxManage not found."
}
function Find-QemuImg {
  $cmd = Get-Command qemu-img -ErrorAction SilentlyContinue
  if ($cmd) { return $cmd.Source }
  $cand = Get-ChildItem "$env:TEMP\qemu-extract" -Recurse -Filter "qemu-img.exe" -ErrorAction SilentlyContinue | Select-Object -First 1
  if ($cand) { return $cand.FullName }
  return $null
}

$vbox = Find-VBox
if (-not (Test-Path $seedIso)) { throw "Missing $seedIso" }
if (-not (Test-Path $baseQcow)) { throw "Missing $baseQcow" }

$vmExists = $false
& $vbox list vms 2>$null | ForEach-Object { if ($_ -match '"' + [regex]::Escape($Name) + '"') { $vmExists = $true } }
if ($vmExists -and $Recreate) {
  Write-Host "[Blood-OS] Removing existing VM $Name..." -ForegroundColor DarkRed
  try { & $vbox controlvm $Name poweroff 2>$null | Out-Null } catch {}
  Start-Sleep -Seconds 2
  try { & $vbox unregistervm $Name --delete 2>$null | Out-Null } catch {}
  $vmExists = $false
}

if (-not $vmExists) {
  if (Test-Path $diskVdi) { Remove-Item -Force $diskVdi }
  $qemuImg = Find-QemuImg
  if (-not $qemuImg) { throw "qemu-img not found" }
  $raw = Join-Path $out "blood-os.raw"
  Write-Host "[Blood-OS] Converting base image..." -ForegroundColor DarkRed
  & $qemuImg convert -f qcow2 -O raw $baseQcow $raw
  if ($LASTEXITCODE -ne 0) { throw "qemu-img convert failed" }
  # patch GRUB root to /dev/sda1 (stable for converted image)
  python -c "p=r'$raw'; b=open(p,'rb').read(); old=b'root=PARTUUID=30da5cb0-52c1-44b5-a826-a7958e6f6a33'; new=b'root=/dev/sda1' + b' '*(len(old)-14); assert old in b; open(p,'wb').write(b.replace(old,new)); print('patched')"
  & $vbox convertfromraw $raw $diskVdi --format VDI
  if ($LASTEXITCODE -ne 0) { throw "convertfromraw failed" }
  Remove-Item -Force $raw

  Write-Host "[Blood-OS] Creating VM..." -ForegroundColor DarkRed
  & $vbox createvm --name $Name --ostype Debian_64 --register | Out-Null
  & $vbox modifyvm $Name --memory $MemoryMB --cpus $Cpus --vram 64 --graphicscontroller vmsvga --accelerate3d off
  & $vbox modifyvm $Name --boot1 disk --boot2 dvd --boot3 none --boot4 none
    & $vbox modifyvm $Name --nic1 nat --audio-enabled off --usb off
  & $vbox modifyvm $Name --natpf1 "ssh,tcp,,2222,,22"
  & $vbox modifyvm $Name --uart1 0x3F8 4 --uartmode1 file (Join-Path $out "serial.log")
  & $vbox modifyvm $Name --description "Blood-OS (Linux kernel + Blood userspace). Login: blood / blood"
  & $vbox storagectl $Name --name "IDE" --add ide --controller PIIX4 --bootable on
  & $vbox storageattach $Name --storagectl "IDE" --port 0 --device 0 --type hdd --medium $diskVdi
  & $vbox storageattach $Name --storagectl "IDE" --port 1 --device 0 --type dvddrive --medium $seedIso
} else {
  & $vbox storageattach $Name --storagectl "IDE" --port 1 --device 0 --type dvddrive --medium $seedIso 2>$null | Out-Null
}

Write-Host "[Blood-OS] Starting VM..." -ForegroundColor DarkRed
& $vbox startvm $Name --type gui
Write-Host "[Blood-OS] Launched. First boot installs Blood + builds bloodos, then reboots into Blood-OS shell." -ForegroundColor DarkRed
