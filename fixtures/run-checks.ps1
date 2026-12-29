$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
$blood = Join-Path $root "toolchain\win\bin\blood.exe"
$pkg = Join-Path $root "src\blood-pkg"

Push-Location (Join-Path $root "fixtures\apps\good")
try {
  $out = & $blood run (Join-Path $pkg "main.blood") 2>&1 | Out-String
  if ($out -notmatch "profile ") { throw "good fixture failed:`n$out" }
  Write-Host "[ok] good fixture accepted"
} finally { Pop-Location }

Push-Location (Join-Path $root "fixtures\apps\bad")
try {
  $out = & $blood run (Join-Path $pkg "main.blood") 2>&1 | Out-String
  if ($out -notmatch "untrusted app cannot request network") { throw "bad fixture was not rejected:`n$out" }
  Write-Host "[ok] bad fixture rejected"
} finally { Pop-Location }

Write-Host "blood-pkg v0: fixtures passed"
