#!/usr/bin/env python3
"""Build Blood-OS cloud-init seed ISO.

If linux/out/bloodos-linux exists, seed is OFFLINE (binary embedded, no apt/curl in VM).
Otherwise seed uses online bootstrap (downloads Blood toolchain and builds).
"""
import hashlib
import io
from pathlib import Path

import pycdlib

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "linux" / "out"
SRC = ROOT / "src" / "bloodos"
OUT.mkdir(parents=True, exist_ok=True)

BLOOD_VER = "0.0.26"
INSTANCE_ID = "blood-os-real-009"

main_blood = (SRC / "main.blood").read_text(encoding="utf-8")
pkg_blood = (SRC / "package.blood").read_text(encoding="utf-8")
binary_path = OUT / "bloodos-linux"
binary = binary_path.read_bytes() if binary_path.exists() else None
binary_sha = hashlib.sha256(binary).hexdigest() if binary else ""

if binary:
    install_block = (
        "      mkdir -p /mnt/bloodos-seed\n"
        "      mount -o ro /dev/cdrom /mnt/bloodos-seed 2>/dev/null || mount -o ro /dev/sr0 /mnt/bloodos-seed 2>/dev/null || mount -o ro /dev/sr1 /mnt/bloodos-seed\n"
        "      test -f /mnt/bloodos-seed/bloodos-linux\n"
        f"      echo '{binary_sha}  /mnt/bloodos-seed/bloodos-linux' | sha256sum -c -\n"
        "      install -m 0755 /mnt/bloodos-seed/bloodos-linux /usr/local/bin/bloodos\n"
        "      umount /mnt/bloodos-seed || true"
    )
    pkg_block = ""
else:
    install_block = (
        "      rm -f /etc/resolv.conf\n"
        "      printf 'nameserver 1.1.1.1\\nnameserver 8.8.8.8\\n' > /etc/resolv.conf\n"
        "      cd /tmp\n"
        f"      curl -fsSLO \"https://github.com/anomalyco/blood/releases/download/v{BLOOD_VER}/blood-{BLOOD_VER}-linux-x86_64.tar.gz\"\n"
        "      mkdir -p /opt/blood\n"
        f"      tar -xzf \"blood-{BLOOD_VER}-linux-x86_64.tar.gz\" -C /opt/blood --strip-components=1\n"
        "      cd /opt/bloodos-src\n"
        "      /opt/blood/bin/blood build main.blood -o /usr/local/bin/bloodos"
    )
    pkg_block = """package_update: true
packages:
  - curl
  - ca-certificates
  - clang
  - lld
  - build-essential
  - openssh-server
"""

def yml_block(text: str, indent: int = 6) -> str:
    pad = " " * indent
    return "".join(pad + line + "\n" for line in text.splitlines())

user_data = f"""#cloud-config
hostname: blood-os
manage_etc_hosts: true
users:
  - default
  - name: blood
    gecos: Blood-OS
    groups: [sudo, audio, video, render, input, tty]
    shell: /bin/bash
    lock_passwd: false
    plain_text_passwd: blood
    sudo: ALL=(ALL) NOPASSWD:ALL
chpasswd:
  expire: false
ssh_pwauth: true
bootcmd:
  - [ sh, -c, "rm -f /etc/resolv.conf && printf 'nameserver 1.1.1.1\\nnameserver 8.8.8.8\\n' > /etc/resolv.conf" ]
  - [ sh, -c, "systemctl stop systemd-resolved 2>/dev/null || true" ]
{pkg_block}write_files:
  - path: /opt/bloodos-src/main.blood
    permissions: '0644'
    content: |
{yml_block(main_blood)}
  - path: /opt/bloodos-src/package.blood
    permissions: '0644'
    content: |
{yml_block(pkg_blood)}
  - path: /usr/local/bin/bloodos-bootstrap
    permissions: '0755'
    content: |
      #!/usr/bin/env bash
      set -euo pipefail
      echo "[bloodos] bootstrap start $(date -u +%FT%TZ)"
      mkdir -p /etc/systemd/system/getty@tty1.service.d
      cat > /etc/systemd/system/getty@tty1.service.d/autologin.conf <<'UNIT'
      [Service]
      ExecStart=
      ExecStart=-/sbin/agetty --autologin blood --noclear %I $TERM
      UNIT
      cat > /home/blood/.bash_profile <<'PROF'
      # Blood-OS: run shell only on tty1
      if [ "$(tty)" = "/dev/tty1" ]; then
        export TERM=linux
        if [ -x /usr/local/bin/bloodos ]; then
          clear
          exec /usr/local/bin/bloodos
        else
          echo "Blood-OS binary not found: /usr/local/bin/bloodos"
        fi
      fi
      PROF
      chown blood:blood /home/blood/.bash_profile
      chmod 0644 /home/blood/.bash_profile

{install_block}

      chmod +x /usr/local/bin/bloodos
      test -x /usr/local/bin/bloodos
      echo "Blood-OS built $(date -u +%FT%TZ)" > /etc/bloodos-installed
      systemctl daemon-reload || true
      systemctl enable --now ssh || true
      systemctl restart getty@tty1.service || true
      echo "[bloodos] bootstrap OK $(date -u +%FT%TZ)"
      reboot
runcmd:
  - [ /usr/bin/bash, /usr/local/bin/bloodos-bootstrap ]
"""
meta_data = f"instance-id: {INSTANCE_ID}\nlocal-hostname: blood-os\n"

(OUT / "user-data").write_text(user_data, encoding="utf-8", newline="\n")
(OUT / "meta-data").write_text(meta_data, encoding="utf-8", newline="\n")

iso = pycdlib.PyCdlib()
iso.new(interchange_level=4, joliet=3, vol_ident="CIDATA")
for name in ("user-data", "meta-data"):
    data = (OUT / name).read_bytes()
    iso.add_fp(io.BytesIO(data), len(data), "/" + name.upper() + ";1", joliet_path="/" + name)
if binary:
    iso.add_fp(io.BytesIO(binary), len(binary), "/BLOODOS.;1", joliet_path="/bloodos-linux")
    (OUT / "bloodos-linux.sha256").write_text(f"{binary_sha}  bloodos-linux\n", encoding="utf-8")
iso.write(str(OUT / "seed.iso"))
iso.close()
print("seed.iso", (OUT / "seed.iso").stat().st_size)
print("offline", bool(binary))
if binary:
    print("sha256", binary_sha)
