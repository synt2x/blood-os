#!/usr/bin/env bash
set -euo pipefail

# Install Blood toolchain (Linux x86_64). Usage: ./linux/install-blood.sh [DEST_DIR]
DEST="${1:-$HOME/.blood}"
BLOOD_VER="${BLOOD_VER:-0.0.26}"
ARCHIVE="blood-${BLOOD_VER}-linux-x86_64.tar.gz"
URL="https://github.com/anomalyco/blood/releases/download/v${BLOOD_VER}/${ARCHIVE}"

mkdir -p "$DEST"
if [ ! -x "$DEST/bin/blood" ]; then
  echo "[blood] downloading ${URL}"
  curl -fsSLO "$URL"
  tar -xzf "$ARCHIVE" -C "$DEST" --strip-components=1
  rm -f "$ARCHIVE"
fi
"$DEST/bin/blood" --version
