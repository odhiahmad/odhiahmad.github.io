#!/bin/bash
# Rebuilds the CV PDFs (English and Indonesian), the link preview image, and the touch icon from the HTML sources in this folder.
set -euo pipefail
cd "$(dirname "$0")"
chrome="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
run() { "$chrome" --headless=new --disable-gpu --hide-scrollbars --allow-file-access-from-files --virtual-time-budget=8000 "$@" 2>/dev/null; }
run --no-pdf-header-footer --print-to-pdf="$PWD/../../public/cv-odhi-ahmad.pdf" "file://$PWD/cv-en.html"
run --no-pdf-header-footer --print-to-pdf="$PWD/../../public/cv-odhi-ahmad-id.pdf" "file://$PWD/cv-id.html"
run --window-size=1200,630 --screenshot="$PWD/../../public/og-cv.png" "file://$PWD/og.html"
run --window-size=600,600 --screenshot="$PWD/icon.tmp.png" "file://$PWD/icon.html"
sips -z 180 180 "$PWD/icon.tmp.png" --out "$PWD/../../public/apple-touch-icon.png" >/dev/null
rm -f "$PWD/icon.tmp.png"
