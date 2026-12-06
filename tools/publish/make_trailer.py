"""Edit the trailer from make_trailer.js's frames: a 960 x 540 window on the action shown at exactly 2x (1920 x 1080,
nearest-neighbour, so the pixel art stays sharp), the title, short captions, an end card, and the game's own music
and sound effects mixed back in at the times the game played them.

    node tools/publish/make_trailer.js docs <dir> 34 30
    node tools/publish/make_trailer.js docs <vdir> 34 30 360 110
    python3 tools/publish/make_trailer.py <vdir> [out.mp4] --vertical

--vertical: 1080 x 1920 for TikTok / Shorts / Reels (a 540 x 960 window, the phone view, at 2x).

Music: 'Act of War' by Alexandr Zhelanov (CC BY 3.0), credited on the end card. Effects: Juhani Junkala (CC0).
"""
import glob
import json
import os
import subprocess
import sys

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
DOCS = os.path.join(ROOT, "docs")
FONT_TITLE = "/usr/share/fonts/opentype/inter/InterDisplay-Black.otf"
FONT_TAG = "/usr/share/fonts/opentype/inter/Inter-ExtraBold.otf"
FILL, INK, WHITE = (255, 226, 120), (34, 22, 20), (245, 245, 240)
FPS, RATE = 30, 44100
CROP_X, CROP_Y, CROP_UP = 200, 410, 230  # the window on the 1707 x 960 frame; CROP_UP while the level-up panel shows
CAPTIONS = [(3.4, 6.0, "BLAST A TUNNEL"), (6.2, 11.6, "FIRE YOUR POWERS"), (22.0, 28.5, "OUTRUN THE GAS")]
CREDIT = "Music: 'Act of War' by Alexandr Zhelanov (CC BY 3.0)   Sound effects: Juhani Junkala (CC0)"


def text(draw, xy, s, font, fill, stroke, anchor="mm", alpha=255):
    draw.text(xy, s, font=font, fill=fill + (alpha,), stroke_width=stroke, stroke_fill=INK + (alpha,), anchor=anchor)


def overlay(size, items, alpha):
    """items: [(text, font, fill, stroke, (x, y))] with a soft shadow, at the given opacity (0..1)."""
    a = int(255 * max(0, min(1, alpha)))
    layer = Image.new("RGBA", size, (0, 0, 0, 0))
    if a == 0:
        return layer
    shadow = Image.new("RGBA", size, (0, 0, 0, 0))
    d, ds = ImageDraw.Draw(layer), ImageDraw.Draw(shadow)
    for s, font, fill, stroke, (x, y) in items:
        ds.text((x + stroke, y + stroke * 1.4), s, font=font, fill=(0, 0, 0, a * 6 // 10), stroke_width=stroke,
                stroke_fill=(0, 0, 0, a * 6 // 10), anchor="mm")
        text(d, (x, y), s, font, fill, stroke, alpha=a)
    shadow = shadow.filter(ImageFilter.GaussianBlur(max(2, 6)))
    shadow.alpha_composite(layer)
    return shadow


def ramp(t, a, b, fade=0.35):
    if t < a or t > b:
        return 0.0
    return min(1.0, (t - a) / fade, (b - t) / fade)


def smooth(x):
    x = max(0.0, min(1.0, x))
    return x * x * (3 - 2 * x)


def mix_audio(sounds, dur, wav):
    """The game's own sound files, at the volumes and times it played them, faded out at the end, to wav (f32le)."""
    cache = {}

    def load(name):
        if name not in cache:
            raw = subprocess.run(["ffmpeg", "-v", "error", "-i", os.path.join(DOCS, name), "-f", "f32le", "-ac", "2", "-ar", str(RATE), "-"],
                                 capture_output=True, check=True).stdout
            cache[name] = np.frombuffer(raw, dtype=np.float32).reshape(-1, 2)
        return cache[name]
    mix = np.zeros((int(dur * RATE) + RATE, 2), dtype=np.float32)
    for s in sounds:
        if s["kind"] not in ("sound", "music") or s["t"] >= dur:
            continue
        clip = load(s["name"]) * (s["vol"] / 100.0) * (0.8 if s["kind"] == "music" else 0.7)
        if s["kind"] == "music":  # loops
            reps = int(np.ceil(len(mix) / len(clip))) + 1
            clip = np.tile(clip, (reps, 1))
        at = int(s["t"] * RATE)
        seg = clip[: len(mix) - at]
        mix[at: at + len(seg)] += seg
    mix = mix[: int(dur * RATE)]
    fade = int(1.5 * RATE)
    mix[-fade:] *= np.linspace(1, 0, fade)[:, None]
    peak = np.abs(mix).max()
    if peak > 0:
        mix *= 0.95 / peak  # normalised to just under full scale
    mix.astype(np.float32).tofile(wav)


def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    vertical = "--vertical" in sys.argv
    src = args[0]
    out = args[1] if len(args) > 1 else os.path.join(src, "trailer_vertical.mp4" if vertical else "trailer.mp4")
    # Window on the 1707 x 960 frame: (x, y) normally and while the level-up cards show; size; output size.
    if vertical:  # exactly the phone view (x 583..1123 of the frame); record with the gas closer (gas_to 110)
        normal, cards, size, outsz = (583, 0), (583, 0), (540, 960), (1080, 1920)
    else:
        normal, cards, size, outsz = (CROP_X, CROP_Y), (CROP_X, CROP_UP), (960, 540), (1920, 1080)
    OW, OH = outsz
    frames = sorted(glob.glob(os.path.join(src, "frames", "f*.jpg")))
    events = json.load(open(os.path.join(src, "events.json")))
    sounds = json.load(open(os.path.join(src, "sounds.json")))
    n = len(frames)
    dur = n / FPS
    card = next((e["t"] for e in events if e["e"] == "card"), None)
    k_ = 0.8 if vertical else 1.0
    big, mid, small = (ImageFont.truetype(FONT_TITLE, int(150 * k_)), ImageFont.truetype(FONT_TITLE, int(70 * k_)),
                       ImageFont.truetype(FONT_TAG, int(50 * k_)))
    tiny = ImageFont.truetype(FONT_TAG, 24)
    cx = OW // 2
    title_y, tag_y, cap_y = (560, 670, 560) if vertical else (250, 380, 120)
    end_y = OH // 2
    end_at = dur - 3.6
    tmp = os.path.join(src, "edit")
    os.makedirs(tmp, exist_ok=True)
    for f in glob.glob(os.path.join(tmp, "*.png")):
        os.remove(f)
    for i, path in enumerate(frames):
        t = i / FPS
        up = 0.0
        if card is not None:  # pan up to show the level-up cards (the panel opens ~2.2 s before the pick)
            up = smooth((t - (card - 2.6)) / 0.5) * (1 - smooth((t - (card + 0.2)) / 0.5))
        x = round(normal[0] + (cards[0] - normal[0]) * up)
        y = round(normal[1] + (cards[1] - normal[1]) * up)
        im = Image.open(path).convert("RGB").crop((x, y, x + size[0], y + size[1])).resize(outsz, Image.NEAREST).convert("RGBA")
        if t < 3.2:  # title over the opening
            im.alpha_composite(overlay(im.size, [("TOWER RUSH", big, FILL, 12, (cx, title_y)),
                                                 ("Blast through. Outrun the gas.", small, WHITE, 6, (cx, tag_y))], ramp(t, -1, 3.2, 0.5)))
        for a, b, s in CAPTIONS:
            if vertical and s == "OUTRUN THE GAS":  # the narrow phone view rarely shows the gas itself
                s = "HOW FAR CAN YOU GO?"
            if a <= t <= b:
                im.alpha_composite(overlay(im.size, [(s, mid, WHITE, 7, (cx, cap_y))], ramp(t, a, b)))
        if t >= end_at:  # end card
            k = smooth((t - end_at) / 0.6)
            im.alpha_composite(Image.new("RGBA", im.size, (14, 12, 18, int(200 * k))))
            im.alpha_composite(overlay(im.size, [("TOWER RUSH", big, FILL, 12, (cx, end_y - 80)),
                                                 ("PLAY FREE NOW", mid, WHITE, 7, (cx, end_y + 80))], k))
            d = ImageDraw.Draw(im)
            for j, line in enumerate(CREDIT.split("   ") if vertical else [CREDIT]):
                d.text((cx, OH - 50 - 34 * (len(CREDIT.split("   ")) - 1 - j if vertical else 0)), line, font=tiny,
                       fill=(220, 220, 220, int(255 * k)), anchor="mm")
        im.convert("RGB").save(os.path.join(tmp, "e%05d.png" % i), compress_level=1)
    wav = os.path.join(tmp, "audio.f32")
    mix_audio(sounds, dur, wav)
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-framerate", str(FPS), "-i", os.path.join(tmp, "e%05d.png"),
                    "-f", "f32le", "-ar", str(RATE), "-ac", "2", "-i", wav,
                    "-c:v", "libx264", "-preset", "slow", "-crf", "18", "-pix_fmt", "yuv420p", "-profile:v", "high",
                    "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", "-shortest", out], check=True)
    print(out, os.path.getsize(out), "bytes,", round(dur, 2), "s")


if __name__ == "__main__":
    main()
