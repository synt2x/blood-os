#!/usr/bin/env python3
"""Build Blood-OS cloud-init seed ISO.

OFFLINE when linux/out/bloodos-linux exists (binary embedded, sha256 checked, no apt/curl in VM).
"""
import hashlib
import io
from pathlib import Path
import pycdlib

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "linux" / "out"
SRC = ROOT / "src" / "bloodos"
OUT.mkdir(parents=True, exist_ok=True)

INSTANCE_ID = "blood-os-real-011"
main_blood = (SRC / "main.blood").read_text(encoding="utf-8")
pkg_blood = (SRC / "package.blood").read_text(encoding="utf-8")
binary_path = OUT / "bloodos-linux"
binary = binary_path.read_bytes() if binary_path.exists() else None
binary_sha = hashlib.sha256(binary).hexdigest() if binary else ""

def yml(text):
    return "".join("      " + l + "\n" for l in text.splitlines())

runcmd = r"""runcmd:
  - |
    set -eu
    mkdir -p /mnt/seed
    mount -o ro /dev/sr0 /mnt/seed 2>/dev/null || mount -o ro /dev/sr1 /mnt/seed 2>/dev/null || mount -o ro /dev/cdrom /mnt/seed
    echo '__SHA__  /mnt/seed/bloodos-linux' | sha256sum -c -
    install -m 755 /mnt/seed/bloodos-linux /usr/local/bin/bloodos
    umount /mnt/seed || true
    mkdir -p /etc/systemd/system/getty@tty1.service.d
    printf '[Service]\nExecStart=\nExecStart=-/sbin/agetty --autologin blood --noclear %%I $TERM\n' > /etc/systemd/system/getty@tty1.service.d/autologin.conf
    mkdir -p /home/blood
    printf '# Blood-OS\nif [ "$(tty)" = "/dev/tty1" ]; then\n  export TERM=linux\n  if [ -x /usr/local/bin/bloodos ]; then\n    clear\n    exec /usr/local/bin/bloodos\n  fi\nfi\n' > /home/blood/.bash_profile
    chown blood:blood /home/blood/.bash_profile
    chmod 644 /home/blood/.bash_profile
    echo "Blood-OS built $(date -u +%FT%TZ)" > /etc/bloodos-installed
    systemctl daemon-reload || true
    systemctl restart getty@tty1 || true
""".replace("__SHA__", binary_sha)

user_data = f"""#cloud-config
hostname: blood-os
manage_etc_hosts: true
network: {{config: disabled}}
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
write_files:
  - path: /opt/bloodos-src/main.blood
    permissions: '0644'
    content: |
{yml(main_blood)}
  - path: /opt/bloodos-src/package.blood
    permissions: '0644'
    content: |
{yml(pkg_blood)}
  - path: /opt/bloodos/examples/hello.blood
    permissions: '0644'
    content: |
      help
      echo hello-from-script
      ver
  - path: /opt/bloodos/examples/broken.blood
    permissions: '0644'
    content: |
      echo before-error
      blah
      echo after-error
  - path: /opt/bloodos/examples/vars.blood
    permissions: '0644'
    content: |
      # variables: set, overwrite, unknown literal
      set greeting hello blood
      echo $greeting
      set greeting hi again
      echo $greeting
      echo $missing
      echo after-error
  - path: /opt/bloodos/examples/comments.blood
    permissions: '0644'
    content: |
      # full line comment

      set greeting hello blood
      echo $greeting
      # echo hidden
      echo visible
  - path: /opt/bloodos/examples/hello.blood
    permissions: '0644'
    content: |
      help
      echo hello-from-script
      ver
  - path: /opt/bloodos/examples/broken.blood
    permissions: '0644'
    content: |
      echo before-error
      blah
      echo after-error
  - path: /opt/bloodos/examples/cond.blood
    permissions: '0644'
    content: |
      # conditionals: == and !=
      set mode demo
      if $mode == demo echo mode-is-demo
      if $mode != demo echo should-not-print
      if $mode == other echo should-not-print-too
      echo end
  - path: /opt/bloodos/examples/math.blood
    permissions: '0644'
    content: |
      # arithmetic: add/sub
      set count 0
      add count 5
      echo $count
      add count -2
      echo $count
      sub count 10
      echo $count
      echo end
  - path: /opt/bloodos/examples/while.blood
    permissions: '0644'
    content: |
      # while loop with counter
      set i 0
      while $i != 3
      echo tick $i
      add i 1
      end
      echo done $i
  - path: /opt/bloodos/examples/spin.blood
    permissions: '0644'
    content: |
      # infinite loop guard
      set i 0
      while $i != 3
      end
      echo unreachable
  - path: /opt/bloodos/examples/fn.blood
    permissions: '0644'
    content: |
      # fn with arguments and return
      fn greet
      echo hello $1
      end
      call greet world
      call greet blood
      echo [$1]
      echo done
  - path: /opt/bloodos/examples/args.blood
    permissions: '0644'
    content: |
      # script arguments
      echo $1 $2
      echo done
  - path: /opt/bloodos/examples/deep.blood
    permissions: '0644'
    content: |
      # call depth guard
      fn recurse
      call recurse
      end
      call recurse
      echo unreachable
  - path: /opt/bloodos/examples/cmp.blood
    permissions: '0644'
    content: |
      # numeric comparison
      set a 05
      if $a < 6
      echo lt-ok
      end
      if 5 > 3
      echo gt-ok
      end
      if 3 < 3
      echo should-not-print
      end
      echo done
  - path: /opt/bloodos/examples/cmp-err.blood
    permissions: '0644'
    content: |
      # non-numeric operand
      if abc < 6
      echo unreachable
      end
  - path: /opt/bloodos/examples/demo.blood
    permissions: '0644'
    content: |
      # Blood-OS demo: fn + while + args + counter
      fn tick
      echo tick $1
      end
      set i 5
      while $i > 0
      call tick $i
      sub i 1
      end
      echo done $i
  - path: /opt/bloodos/examples/desk.blood
    permissions: '0644'
    content: |
      # Blood-OS launcher
      set __trace 0
      set run 1
      while $run == 1
      cls
      at 2 30
      bg 1
      color 9
      echo BLOOD-OS
      bg 0
      at 4 10
      echo 1) demo   2) cmp   3) while   4) fn
      at 5 10
      echo 5) exit
      at 23 1
      echo choice:
      at 23 9
      input choice
      if $choice == 1
      cls
      set __trace 1
      run /opt/bloodos/examples/demo.blood
      set __trace 0
      echo press enter
      input hold
      end
      if $choice == 2
      cls
      set __trace 1
      run /opt/bloodos/examples/cmp.blood
      set __trace 0
      echo press enter
      input hold
      end
      if $choice == 3
      cls
      set __trace 1
      run /opt/bloodos/examples/while.blood
      set __trace 0
      echo press enter
      input hold
      end
      if $choice == 4
      cls
      set __trace 1
      run /opt/bloodos/examples/fn.blood
      set __trace 0
      echo press enter
      input hold
      end
      if $choice == 5
      cls
      exit
      end
      end
  - path: /opt/bloodos/examples/rec-run.blood
    permissions: '0644'
    content: |
      # run depth guard
      run /opt/bloodos/examples/rec-run.blood
      echo unreachable
{runcmd}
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
