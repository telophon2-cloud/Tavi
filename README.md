# Tavi 3.5.1

Исходники интерфейса Tavi, лаунчера, установщика и изменения модулей Gecko. Архив подходит для загрузки в репозиторий GitHub. Бинарные файлы Gecko и установщик в него не входят.

Скрипт сборки обновляет пакет на основе установщика Tavi 3.5 x86. Нужны Bash, Python 3 с pefile, 7-Zip, patch и NSIS с поддержкой x86-unicode.

    bash build.sh /path/to/Tavi-3.5-Setup-x86.exe

Результат находится в fix/Tavi-3.5.1-Setup-x86.exe. Скрипт использует лаунчер из базовой сборки. Его исходник включён отдельно.

Изменения модулей Gecko применяются к файлам из базовой сборки. Оригинальные модули Gecko и их модификации распространяются по MPL 2.0. Сведения о компонентах Gecko находятся в about:license.

## License

Copyright (c) 2026 VladisApps

Licensed under the VladisApps Public License v1.0.

See the [LICENSE](LICENSE) file for details.
