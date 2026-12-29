# Известные грабли (и фиксы)

## 1) `initramfs: /dev/sda1 does not exist` (VirtualBox)
- Симптом: ядро грузится, потом падает в initramfs с `Gave up waiting for root file system device`.
- Причина: Debian cloud image + контроллер **SATA/AHCI** в VirtualBox (диск не обнаруживается как ожидается).
- Фикс: использовать **IDE (PIIX4)**.
- Где зафиксировано: `linux/run-vbox.ps1` (создаёт контроллер IDE).

## 2) Гонка tty1 (getty vs shell-сервис)
- Симптом: после загрузки `login:` вместо Blood-OS shell, либо пустой tty1.
- Причина: `getty@tty1` и сервис shell борются за один tty.
- Фикс: автологин через drop-in `getty@tty1` + запуск `/usr/local/bin/bloodos` из `~/.bash_profile` только на tty1 (`exec ...`).
- Где зафиксировано: `linux/out/seed.iso` (генерируется скриптом сборки seed).

## 3) Blood runtime crash на Windows (`0xc000001d`, illegal instruction)
- Симптом: `blood run` иногда падает на Windows с illegal instruction/slab backtrace.
- Вероятная причина: CPU/инструкции или pre-alpha баг генерации/рантайма.
- Обход: `blood check` локально; `blood run/build` и fixture-прогоны — в Linux/CI/VM.
- TODO: собрать репорт авторам Blood (версия, CPU, backtrace).

## 4) Прерванный cloud-init прогон
- Симптом: после `-Recreate`/перезагрузки нет `/etc/bloodos-installed`, бинарника нет.
- Причина: VM выключили/перезагрузили во время apt/build.
- Фикс: не лечить грязный диск; сделать чистый `run-vbox.ps1 -Recreate` и дождаться ребута.
- Проверка: `/etc/bloodos-installed`, `/usr/local/bin/bloodos`, `blood-os>` на tty1.

## 5) Строки в Blood: `$HOME`
- В Blood строках `$NAME` — интерполяция. Литерал `$HOME` писать как `$$HOME`.

## 6) ??? SSH ?? ?????????
- ???????? `openssh-server` ? cloud-init packages ? ??????? ?????: `VBoxManage controlvm <vm> natpf1 "ssh,tcp,,2222,,22"`.
- ???????????: `ssh -p 2222 blood@127.0.0.1`.
