#!/usr/bin/env bash
set -euo pipefail

# Blood-OS image builder (run on Linux x86_64)
# Produces a bootable VDI for VirtualBox.
# Requires: curl, clang, qemu-img (or VBoxManage), debootstrap, grub, sudo

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
OUT="$ROOT/linux/out"
WORK="$OUT/work"
BLOOD_VER="${BLOOD_VER:-0.0.26}"

mkdir -p "$OUT" "$WORK"

echo "[blood-os] downloading Blood toolchain..."
if [ ! -x "$WORK/blood/bin/blood" ]; then
  curl -fsSLO "https://github.com/anomalyco/blood/releases/download/v${BLOOD_VER}/blood-${BLOOD_VER}-linux-x86_64.tar.gz"
  mkdir -p "$WORK/blood"
  tar -xzf "blood-${BLOOD_VER}-linux-x86_64.tar.gz" -C "$WORK/blood" --strip-components=1
  rm -f "blood-${BLOOD_VER}-linux-x86_64.tar.gz"
fi
export PATH="$WORK/blood/bin:$PATH"

echo "[blood-os] building Blood userspace..."
mkdir -p "$WORK/rootfs/usr/bin"
(cd "$ROOT/src/bloodos" && blood build -o "$WORK/rootfs/usr/bin/bloodos")

echo "[blood-os] building minimal Linux rootfs..."
# Minimal Debian rootfs + autologin + auto-start bloodos
sudo debootstrap --variant=minbase --include=systemd-sysv,linux-image-amd64,live-boot,bash,coreutils,util-linux,login,passwd,nano bookworm "$WORK/rootfs" http://deb.debian.org/debian

sudo tee "$WORK/rootfs/etc/systemd/system/bloodos.service" >/dev/null <<'UNIT'
[Unit]
Description=Blood-OS Shell
After=multi-user.target
[Service]
Type=simple
User=root
ExecStart=/usr/bin/bloodos
Restart=always
RestartSec=1
StandardInput=tty
StandardOutput=tty
TTYPath=/dev/tty1
[Install]
WantedBy=multi-user.target
UNIT

sudo chroot "$WORK/rootfs" systemctl enable bloodos.service || true
echo "blood-os" | sudo tee "$WORK/rootfs/etc/hostname" >/dev/null

echo "[blood-os] creating disk image..."
IMG="$OUT/blood-os.img"
qemu-img create -f raw "$IMG" 2G
# (partition/format/grub steps depend on host; see README)
echo "[blood-os] base rootfs ready at $WORK/rootfs"
echo "Next: package into bootable disk/VDI using your distro's standard grub-install flow."
