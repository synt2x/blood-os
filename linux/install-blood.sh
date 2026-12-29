#!/usr/bin/env bash
set -euo pipefail

# Install Blood toolchain (Linux x86_64). Usage: ./linux/install-blood.sh [DEST_DIR]
DEST="${1:-$HOME/.blood}"
BLOOD_VER="${BLOOD_VER:-0.0.26}"
ARCHIVE="blood-${BLOOD_VER}-linux-x86_64.tar.gz"
URL="https://github.com/anomalyco/blood/releases/download/v${BLOOD_VER}/${ARCHIVE}"

mkdir -p "$DEST/bin"
if [ ! -x "$DEST/bin/blood" ]; then
  echo "[blood] downloading ${URL}"
  tmp="$(mktemp -d)"
  curl -fsSL "$URL" -o "$tmp/$ARCHIVE"
  tar -xzf "$tmp/$ARCHIVE" -C "$tmp"
  # archive ships blood, blood-dev, std-store/ at root
  cp "$tmp/blood" "$DEST/bin/blood"
  chmod +x "$DEST/bin/blood"
  if [ -f "$tmp/blood-dev" ]; then cp "$tmp/blood-dev" "$DEST/bin/blood-dev"; chmod +x "$DEST/bin/blood-dev"; fi
  if [ -d "$tmp/std-store" ]; then mkdir -p "$DEST/share/blood"; cp -r "$tmp/std-store" "$DEST/share/blood/std-store"; fi
  rm -rf "$tmp"
fi
"$DEST/bin/blood" --version
