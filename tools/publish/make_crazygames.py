"""Everything the CrazyGames submission asks for, made from the same real-game frames as the Playgama media.

    python3 tools/publish/make_covers.py ...        (frames: cover_frame, cover_frame_3x; see make_covers.py)
    node tools/publish/make_trailer.js docs <tdir> 34 30                 (landscape recording)
    node tools/publish/make_trailer.js docs <vdir> 34 30 360 110         (phone-view recording)
    python3 tools/publish/make_crazygames.py <cover_frames_dir> <tdir> <vdir> [out_dir=art/store/crazygames]

Writes (CrazyGames requirements, docs.crazygames.com/requirements/game-covers and technical, Dec 2026):
  cover_landscape.png 1920 x 1080, cover_portrait.png 800 x 1200, cover_square.png 800 x 800: the title only
      (no other text, logos, borders);
  preview_landscape.mp4 1920 x 1080 and preview_portrait.mp4 1080 x 1620 (2:3): 19 s, no sound, no text, opening
      on the static cover, no black bars, no mouse cursor, real speed;
  tower-rush-crazygames.zip: the web export with Tuning.AdsEnabled = 0. In Basic Launch CrazyGames shows no ads,
      and a rewarded button that does nothing is a rejection; build with ads again for Full Launch.
"""
import glob
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import zipfile

from PIL import Image

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from make_covers import cover  # noqa: E402

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
FPS = 30
CLIP = (1.0, 19.0)      # seconds of the recordings used (after the start tap, through the level-up)
HOLD = 1.0              # the static cover first


def covers(src, out):
    load = lambda n: (Image.open(os.path.join(src, n + ".png")).convert("RGB"), json.load(open(os.path.join(src, n + ".json"))))
    frame, m = load("cover_frame")
    tx, gy = m["towerX"], m["groundY"]
    x0, y0 = max(0, tx - 790), gy - 840
    cover(frame, (x0, y0, x0 + 1920, y0 + 1080), (1920, 1080), 160, 40, 70, tagline=False).save(os.path.join(out, "cover_landscape.png"))
    frame, m = load("cover_frame_3x")
    tx, gy = m["towerX"], m["groundY"]
    x0 = max(0, tx - 690)
    cover(frame, (x0, gy + 480 - 1800, x0 + 1200, gy + 480), (800, 1200), 104, 40, 150, tagline=False).save(os.path.join(out, "cover_portrait.png"))
    x0 = max(0, tx - 720)
    cover(frame, (x0, gy - 1080, x0 + 1200, gy + 120), (800, 800), 104, 40, 60, tagline=False).save(os.path.join(out, "cover_square.png"))


def video(frames_dir, events, box_fn, size, opening, out):
    """box_fn(t) -> crop box on the 1707 x 960 recording; size = output; opening = the cover (resized)."""
    frames = sorted(glob.glob(os.path.join(frames_dir, "f*.jpg")))
    ff = subprocess.Popen(["ffmpeg", "-y", "-v", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", "%dx%d" % size, "-r", str(FPS),
                           "-i", "-", "-an", "-c:v", "libx264", "-preset", "slow", "-crf", "18", "-pix_fmt", "yuv420p",
                           "-movflags", "+faststart", out], stdin=subprocess.PIPE)
    first = opening.convert("RGB").resize(size, Image.LANCZOS)
    for _ in range(int(HOLD * FPS)):
        ff.stdin.write(first.tobytes())
    a, b = int(CLIP[0] * FPS), int(CLIP[1] * FPS)
    for i in range(a, min(b, len(frames))):
        im = Image.open(frames[i]).convert("RGB").crop(box_fn(i / FPS)).resize(size, Image.NEAREST)
        if i - a < 8:  # a short cross-fade from the cover into play
            im = Image.blend(first, im, (i - a + 1) / 9)
        ff.stdin.write(im.tobytes())
    ff.stdin.close()
    ff.wait()


def smooth(x):
    x = max(0.0, min(1.0, x))
    return x * x * (3 - 2 * x)


def build_zip(out):
    src = os.path.join(ROOT, "docs")
    tmp = tempfile.mkdtemp()
    dst = os.path.join(tmp, "game")
    shutil.copytree(src, dst, ignore=shutil.ignore_patterns(".nojekyll"))
    p = os.path.join(dst, "data.js")
    s = open(p).read()
    s, n = re.subn(r'("name":"AdsEnabled","type":"number","value":)[0-9.]+', r"\g<1>0", s)
    if n != 1:
        raise SystemExit("AdsEnabled not found in data.js")
    open(p, "w").write(s)
    files, total = 0, 0
    with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED) as z:
        for base, _d, names in os.walk(dst):
            for name in names:
                path = os.path.join(base, name)
                z.write(path, os.path.relpath(path, dst).replace(os.sep, "/"))
                files += 1
                total += os.path.getsize(path)
    shutil.rmtree(tmp)
    print("%s: %d files, %.1f MB unpacked (limits: 1,500 files; 50 MB without the CrazyGames SDK)" % (out, files, total / 1e6))
    if files > 1500 or total > 50e6:
        raise SystemExit("over CrazyGames' limits")


def main():
    fsrc, tdir, vdir = sys.argv[1:4]
    out = sys.argv[4] if len(sys.argv) > 4 else os.path.join(ROOT, "art", "store", "crazygames")
    os.makedirs(out, exist_ok=True)
    covers(fsrc, out)
    card = lambda d: next((e["t"] for e in json.load(open(os.path.join(d, "events.json"))) if e["e"] == "card"), None)
    ct = card(tdir)

    def land(t):  # same window as the trailer: 960 x 540 at 2x, panning up while the level-up cards show
        up = 0.0 if ct is None else smooth((t - (ct - 2.6)) / 0.5) * (1 - smooth((t - (ct + 0.2)) / 0.5))
        y = round(410 - 180 * up)
        return (200, y, 1160, y + 540)
    video(os.path.join(tdir, "frames"), None, land, (1920, 1080), Image.open(os.path.join(out, "cover_landscape.png")),
          os.path.join(out, "preview_landscape.mp4"))
    # Portrait 2:3: the phone view (x 583..1123) without the top bar: 540 x 810 at 2x.
    video(os.path.join(vdir, "frames"), None, lambda t: (583, 150, 1123, 960), (1080, 1620),
          Image.open(os.path.join(out, "cover_portrait.png")), os.path.join(out, "preview_portrait.mp4"))
    build_zip(os.path.join(out, "tower-rush-crazygames.zip"))
    for n in sorted(os.listdir(out)):
        print(n, os.path.getsize(os.path.join(out, n)), "bytes")


if __name__ == "__main__":
    main()
