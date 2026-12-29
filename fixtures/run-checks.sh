#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
BLOOD="${BLOOD:-$ROOT/toolchain/linux/bin/blood}"
if [ ! -x "$BLOOD" ]; then
  if command -v blood >/dev/null 2>&1; then BLOOD="$(command -v blood)"; fi
fi

cd "$ROOT/fixtures/apps/good"
out="$($BLOOD run "$ROOT/src/blood-pkg/main.blood" 2>&1)"
echo "$out" | grep -q "profile " || { echo "good fixture failed"; echo "$out"; exit 1; }
echo "[ok] good fixture accepted"

cd "$ROOT/fixtures/apps/bad"
out="$($BLOOD run "$ROOT/src/blood-pkg/main.blood" 2>&1 || true)"
echo "$out" | grep -q "untrusted app cannot request network" || { echo "bad fixture was not rejected"; echo "$out"; exit 1; }
echo "[ok] bad fixture rejected"

echo "blood-pkg v0: fixtures passed"
