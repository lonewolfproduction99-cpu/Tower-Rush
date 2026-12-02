"""Package the web export (default docs/) as the zip to upload to Playgama (and CrazyGames).

    python3 tools/publish/make_playgama_zip.py [export_dir] [out.zip]

Checks what the archive rules ask for that can be checked here: index.html at the root (Playgama 1.3.2),
playgama-bridge-config.json next to it (Bridge required step 1), Latin-only file names (1.3.2) and the size
(1.3.1: 300 MB; CrazyGames: 250 MB and 1,500 files).
"""
import os
import subprocess
import sys
import zipfile

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))


def main():
    src = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, "docs"))
    for need in ("index.html", "playgama-bridge-config.json"):
        if not os.path.isfile(os.path.join(src, need)):
            raise SystemExit("%s has no %s: run build_project.py and export.sh first" % (src, need))
    try:
        rev = subprocess.check_output(["git", "-C", ROOT, "rev-parse", "--short", "HEAD"], text=True).strip()
    except Exception:
        rev = "local"
    out = os.path.abspath(sys.argv[2] if len(sys.argv) > 2 else os.path.join(ROOT, "tower-rush-%s.zip" % rev))
    files, total = 0, 0
    with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED) as z:
        for base, _dirs, names in os.walk(src):
            for name in names:
                path = os.path.join(base, name)
                arc = os.path.relpath(path, src).replace(os.sep, "/")
                if not arc.isascii():
                    raise SystemExit("non-Latin file name (Playgama rule 1.3.2): " + arc)
                if name in (".nojekyll",):
                    continue
                z.write(path, arc)
                files += 1
                total += os.path.getsize(path)
    size = os.path.getsize(out)
    print("%s: %d files, %.1f MB unpacked, %.1f MB zipped" % (out, files, total / 1e6, size / 1e6))
    if total > 250e6 or files > 1500:
        print("WARNING: over CrazyGames' limits (250 MB, 1,500 files)")


if __name__ == "__main__":
    main()
