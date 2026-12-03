#!/usr/bin/env bash
# Export game/TowerRush.json to an HTML5 build with the official GDevelop CLI (headless).
# Usage: tools/export.sh <path to the extracted GDevelop Linux zip> [output dir, default docs]
#   (GDevelop-5-<version>-linux.zip from https://github.com/4ian/GDevelop/releases; 5.6.285 is tested)
set -euo pipefail
GD_APP="${1:?path to the extracted GDevelop app}"
OUT="${2:-docs}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
WORK="$(mktemp -d)"
cp -r "$ROOT/game/." "$WORK/"
NODE_OPTIONS= timeout 600 xvfb-run -a "$GD_APP/gdevelop" --no-sandbox --disable-update-check --disable-gpu \
  --run-command EXPORT_HTML5_EXTERNAL "$WORK/TowerRush.json" > "$WORK/export.log" 2>&1 || true
grep -iE "error|fail|export" "$WORK/export.log" | grep -viE "dbus|gpu|bus.cc" || true
# GDevelop drops a whole events sheet when one expression does not parse, and only logs it: stop here instead.
if grep -q 'Error: "' "$WORK/export.log"; then
  echo "EXPORT FAILED: an expression did not parse (see the Error lines above); events were dropped." >&2
  rm -rf "$WORK"; exit 1
fi
test -f "$WORK/build/index.html" || { echo "Export failed: no index.html"; exit 1; }
rm -rf "$ROOT/$OUT"
mkdir -p "$ROOT/$OUT"
cp -r "$WORK/build/." "$ROOT/$OUT/"
# The Playgama Bridge reads its config next to index.html (written by build_project.py).
if [ -f "$ROOT/game/playgama-bridge-config.json" ]; then cp "$ROOT/game/playgama-bridge-config.json" "$ROOT/$OUT/"; fi
# Phones: one tap = one press, no long-press menu (tools/web/touchguard.js), loaded before everything else.
cp "$ROOT/tools/web/touchguard.js" "$ROOT/$OUT/"
python3 - "$ROOT/$OUT/index.html" <<'PY'
import sys
p = sys.argv[1]; s = open(p).read()
tag = '<script src="touchguard.js" crossorigin="anonymous"></script>'
if tag not in s:
    i = s.index("<!-- Libs and GDJS core files : -->")
    s = s[:i] + tag + "\n    " + s[i:]
    open(p, "w").write(s)
PY
touch "$ROOT/$OUT/.nojekyll"
rm -rf "$WORK"
echo "Exported to $OUT ($(du -sh "$ROOT/$OUT" | cut -f1))"
