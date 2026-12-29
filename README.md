# Blood-OS

**Goal:** the fastest OS. Linux kernel + Blood userspace/desktop.

## Direction
- **Kernel:** Linux (stable LTS) for boot, hardware, drivers.
- **Userspace / Desktop / Apps:** written in **Blood** (native, no GC), matching the HTML reference in `reference/`.
- **Style:** bloody/scarlet dark UI (see reference).
- **Rule:** Blood-first. C/Rust only as minimal bootstrap glue where Blood has no support yet.

## Status
- [x] HTML reference (`reference/`)
- [ ] Blood toolchain setup
- [ ] Linux boot image (VirtualBox)
- [ ] Blood desktop shell
- [ ] Core apps in Blood: file manager, terminal, settings, notepad, clock

## Reference
Open `reference/index.html` for the target UI/behavior.
