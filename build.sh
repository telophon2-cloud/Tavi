#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
base=$(realpath "${1:?Path to Tavi-3.5-Setup-x86.exe}")
mkdir -p fix/app fix/src/installer
7z x -y -ofix/app "$base"
rm -rf 'fix/app/$PLUGINSDIR'
cp installer/tavi.ico fix/src/installer/
cp tavi.js tavi.css browser.xhtml fix/
python3 - <<'PY'
from pathlib import Path
import zipfile
for file in ['browser/omni.ja','omni.ja']:
    with zipfile.ZipFile(Path('fix/app/Gecko')/file) as archive:
        for name in archive.namelist():
            leaf=Path(name).name
            if Path(leaf+'.patch').is_file():
                (Path('fix')/leaf).write_bytes(archive.read(name))
PY
for diff in *.mjs.patch; do
    patch "fix/${diff%.patch}" < "$diff"
done
python3 icon.py
python3 repack.py
mkdir -p fix/src
cp manifest.py formats.json fix/src/
cp installer/* fix/src/installer/
python3 fix/src/manifest.py payload
makensis -INPUTCHARSET UTF8 fix/src/installer/setup.nsi
