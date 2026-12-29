# Blood-OS Linux / VirtualBox

## Что это
- Ядро: Linux (LTS)
- Userspace: Blood (нативные бинарники, без GC)
- Цель: самая быстрая ОС

## Сборка (на Linux x86_64)
```bash
cd linux
sudo bash build-image.sh
```
Скрипт скачает Blood toolchain, соберёт `src/bloodos` в нативный бинарник и подготовит rootfs.

## Образ для VirtualBox
После сборки rootfs упакуйте диск в VDI (grub-install + qemu-img convert) и положите `linux/out/blood-os.vdi`.
Затем на Windows:
```powershell
powershell -ExecutionPolicy Bypass -File .\linux\run-vbox.ps1
```

## Быстрая проверка Blood-компонента (Windows)
```powershell
cd src\bloodos
..\..\toolchain\win\bin\blood.exe run main.blood
```