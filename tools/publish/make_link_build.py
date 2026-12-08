"""
Package the HTML5 export (docs/) for a claude.ai artifact link.

The artifact page wraps the export's index.html body; the game starts once the document body
exists (the host may run scripts earlier).

Usage: python3 tools/publish/make_link_build.py <out dir>
Writes <out dir>/build/ (files to publish) and <out dir>/tower-rush.html (the page).
"""
import os
import re
import shutil
import sys

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..")
out = os.path.abspath(sys.argv[1])
build = os.path.join(out, "build")
shutil.rmtree(build, ignore_errors=True)
shutil.copytree(os.path.join(ROOT, "docs"), build, ignore=shutil.ignore_patterns(".nojekyll", "index.html"))
src = open(os.path.join(ROOT, "docs", "index.html")).read()
scripts = re.findall(r'<script src="[^"]+" crossorigin="anonymous"></script>', src)
inline = src[src.index("<body>") + 6:src.index("</body>")]
a = inline.index("(function() {")
b = inline.index("})();", a) + len("})();")
inline = (inline[:a] + "function trStart() {\n" + inline[a:b] +
          "\n}\nif (document.body) trStart();\nelse document.addEventListener('DOMContentLoaded', trStart);" + inline[b:])
page = """<title>Tower Rush</title>
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover">
<style>
  :root { --bg: #000000; color-scheme: dark; }
  html, body { height: 100%; }
  body { margin: 0; padding: 0; background: var(--bg); overflow: hidden; }
  #canvasArea { margin-left: auto; margin-right: auto; overflow: hidden; }
</style>
""" + "\n".join(scripts) + "\n" + inline
# An artifact version holds at most 512 files: join the export's scripts into one bundle, in page order.
names = [re.search(r'src="([^"]+)"', t).group(1) for t in scripts]
with open(os.path.join(build, "bundle.js"), "w") as f:
    for n in names:
        f.write("/* " + n + " */\n" + open(os.path.join(build, n)).read() + "\n;\n")
for n in names:
    os.remove(os.path.join(build, n))
page = page.replace("\n".join(scripts), '<script src="bundle.js" crossorigin="anonymous"></script>')
open(os.path.join(out, "tower-rush.html"), "w").write(page)

# The Playgama Bridge script normally loads from bridge.playgama.com, which the artifact page may not allow:
# ship a copy next to the game and load it from there (local play = the Bridge's mock platform).
BRIDGE_URL = "https://bridge.playgama.com/v2/stable/playgama-bridge.js"
loader = os.path.join(build, "bundle.js")
if os.path.exists(loader) and BRIDGE_URL in open(loader).read():
    import urllib.request
    try:
        data = urllib.request.urlopen(BRIDGE_URL, timeout=30).read()
        open(os.path.join(build, "playgama-bridge.js"), "wb").write(data)
        code = open(loader).read().replace(BRIDGE_URL, "playgama-bridge.js")
        open(loader, "w").write(code)
        print("Bundled the Playgama Bridge script (%d KB)" % (len(data) // 1024))
    except Exception as e:
        print("WARNING: could not download the Bridge script (%s); the link build loads it from Playgama" % e)
print("Wrote", os.path.join(out, "tower-rush.html"), "and", build)
