# Blood-OS Security Manifest (v0 draft)

## Goal
Make `blood-shell` the single launch point for apps, with default-deny permissions enforced by Linux (AppArmor + seccomp) and a clear trust model for package sources.

Fast path, low overhead: small profiles, no background scanners by default except optional ClamAV.

## Trust model

| Trust | Source | Default policy |
|---|---|---|
| `first-party` | Blood-OS org releases (`github:your-org/...`) | Manifest permissions allowed after review/signature check |
| `untrusted` | Any third-party GitHub repo | Deny-by-default sandbox. No network, no exec, no home access except app sandbox. User must explicitly grant extra permissions |

Rules:
- Install only pinned release tags (never branch head / `latest`).
- Never run `install.sh` / build scripts from third-party repos on host.
- Verify `sha256` (and GPG/minisign signature when available) before install.
- If a new release changes requested permissions, require explicit user approval.

## Manifest format (TOML)

`spec_version` is required. Current: `"1"`. Unknown/unsupported versions are rejected (`unsupported spec_version`).

```toml
# /usr/lib/bloodos/apps/files/manifest.toml
spec_version = "1"

[app]
id = "bloodos.files"                 # reverse-DNS id
name = "Files"
version = "0.1.0"
entry = "/usr/lib/bloodos/apps/files/blood-files" # native Blood binary
user = "app_bloodos_files"           # dedicated system user (optional v1, recommended)

[source]
origin = "github:your-org/files"     # or github:owner/repo
release = "v0.1.0"                   # pinned tag
integrity = "sha256:<hex>"           # package/binary hash
trust = "first-party"                # first-party | untrusted

[permissions]
network = false
exec = []                            # allowlisted commands; empty = none

[permissions.fs]
read  = ["$HOME/Documents", "$HOME/Downloads", "$HOME/Desktop"]
write = ["$HOME/Documents", "$HOME/Downloads", "$HOME/Desktop"]
# for untrusted apps installer rewrites to sandbox only:
# ["$HOME/.local/share/bloodos/sandbox/bloodos.files/**"]

[permissions.devices]
audio = false
camera = false
microphone = false
gpu = true

[permissions.ui]
windows = true
clipboard = true
notifications = false
```

### Validation rules
- `spec_version`, `id`, `version`, `entry`, `source.origin`, `source.release`, `source.integrity`, `source.trust` are required.
- `entry` must be inside the app's install dir (`/usr/lib/bloodos/apps/<id>/`).
- Unknown fields fail install (no silent ignore).
- `untrusted` apps cannot request raw device access or arbitrary `exec` in v1 (hard fail or force review).

## Install flow (GitHub release)

```text
blood-pkg install github:owner/repo@v0.1.0
  -> fetch release assets for pinned tag
  -> read manifest
  -> verify sha256/signature
  -> show permission diff (new app / changed permissions)
  -> if untrusted: force sandbox defaults + explicit user consent
  -> install to /usr/lib/bloodos/apps/<id>/
  -> generate AppArmor profile from manifest
  -> apparmor_parser -r <profile>
  -> register app in shell catalog
```

Never execute repo scripts during install.

## AppArmor profile generation (example)

Generated at install time by `blood-pkg`:

```apparmor
#include <tunables/global>

profile bloodos.apps.bloodos.files /usr/lib/bloodos/apps/files/blood-files {
  #include <abstractions/base>

  # binary
  /usr/lib/bloodos/apps/files/blood-files mr,
  /usr/lib/bloodos/apps/** r,

  # granted fs access (owner only)
  owner @{HOME}/Documents/** rwk,
  owner @{HOME}/Downloads/** rwk,
  owner @{HOME}/Desktop/** rwk,

  # app sandbox/private data
  owner @{HOME}/.local/share/bloodos/apps/bloodos.files/** rwk,

  # gpu/ui (only if granted)
  /dev/dri/** rw,
  /etc/fonts/** r,
  /usr/share/fonts/** r,

  # explicitly deny sensitive areas for untrusted apps
  deny /proc/*/mem rwklx,
  deny /proc/*/maps r,
  deny /proc/*/fd/** rwklx,
  deny /proc/sys/** rwklx,
  deny /sys/** rwklx,
  deny ptrace,
  deny /home/*/.ssh/** rwklx,
  deny /home/*/.gnupg/** rwklx,

  # network: no "network" rules => denied
}
```

Notes:
- Use `owner` for home paths so apps can't read other users' files.
- For `untrusted`, omit network rules and restrict fs to sandbox only.
- Add seccomp filter from manifest (deny syscalls not needed; block mount/ptrace/bpf/kexec/load_module by default).

## Shell as the single launch point

```text
user action
  -> blood-shell
      -> resolve app id
      -> load manifest (cached, verified)
      -> check requested action (fs/network/exec)
      -> launch via confinement:
           aa-exec -p bloodos.apps.<id> -- <entry> [args]
           ( + seccomp filter )
```

No direct app launch path bypassing shell. Package manager installs binaries without executable shortcuts outside shell catalog.

## Runtime defaults (v1)
- User: `blood` (non-root), sudo only when needed.
- App binaries: `/usr/lib/bloodos/apps/` root-owned, read-only.
- Firewall: nftables default deny incoming, allow established/related, allow loopback.
- No listening services by default.
- ClamAV: optional; scan on install + manual scan button.

## Implementation priority
1. Non-root + sudo + no root password in image.
2. nftables deny-by-default.
3. Manifest schema + shell-enforced launch.
4. AppArmor profile generator from manifest.
5. Package integrity (sha256/signature) + pinned GitHub releases.
6. seccomp + untrusted sandbox UI.
7. ClamAV (optional).