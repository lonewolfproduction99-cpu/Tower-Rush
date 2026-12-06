"""Edit the "close calls" clip from make_closecall.js's frames: the whole game view, captions on the two near misses,
an end card, and the game's own music and sound effects (make_trailer.mix_audio).

    node tools/publish/make_closecall.js docs <vdir> 15 30 540 960      (phone view -> vertical 1080 x 1920)
    node tools/publish/make_closecall.js docs <ldir> 15 30 1707 960     (desktop view -> 1920 x 1080)
    python3 tools/publish/make_closecall.py <dir> [out.mp4] [--tiktok]

The phone view is scaled exactly 2x (nearest neighbour, sharp pixels); the desktop view 1.125x (smooth).
Captions are placed from events.json: CLOSE CALL! / TOO CLOSE! when the gas is closest, then the end card.
--tiktok (vertical only): a hook in a white box on screen all the way through, and an end card that asks a question
to draw comments. All text stays inside TikTok's safe area (clear of its top bar, right-hand buttons and caption).
"""
import glob
import json
import os
import subprocess
import sys

from PIL import Image, ImageDraw, ImageFont

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from make_trailer import CREDIT, FILL, FONT_TAG, FONT_TITLE, FPS, RATE, WHITE, mix_audio, overlay, ramp, smooth  # noqa: E402

RED = (255, 92, 70)
END = 2.8  # seconds of end card
TIKTOK_END = 3.6
HOOK = ["THE GAS WAS 1 METER", "BEHIND ME"]  # true to the clip: the HUD reads "GAS 1 m BEHIND" at both near misses
QUESTION = ["WOULD YOU HAVE", "MADE IT OUT?"]
ASK = "COMMENT YOUR BEST DISTANCE \u2193"
INK_BLACK = (12, 12, 14)


def boxed(size, lines, font, y, alpha, pad=(34, 18), gap=10):
    """TikTok-style text: black words on a white rounded box, centred at height y, at the given opacity (0..1)."""
    a = int(255 * max(0, min(1, alpha)))
    layer = Image.new("RGBA", size, (0, 0, 0, 0))
    if a == 0:
        return layer
    d = ImageDraw.Draw(layer)
    hs = [font.getbbox(l)[3] - font.getbbox(l)[1] for l in lines]
    ws = [d.textlength(l, font=font) for l in lines]
    lh = max(hs)
    total = len(lines) * lh + (len(lines) - 1) * (gap + 2 * pad[1])
    top = y - total / 2
    for j, (l, w) in enumerate(zip(lines, ws)):
        cy = top + j * (lh + gap + 2 * pad[1]) + lh / 2
        d.rounded_rectangle((size[0] / 2 - w / 2 - pad[0], cy - lh / 2 - pad[1], size[0] / 2 + w / 2 + pad[0], cy + lh / 2 + pad[1]),
                            radius=18, fill=(255, 255, 255, a))
        d.text((size[0] / 2, cy), l, font=font, fill=INK_BLACK + (a,), anchor="mm")
    return layer


def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    tiktok = "--tiktok" in sys.argv
    src = args[0]
    out = args[1] if len(args) > 1 else os.path.join(src, "closecall_tiktok.mp4" if tiktok else "closecall.mp4")
    frames = sorted(glob.glob(os.path.join(src, "frames", "f*.jpg")))
    events = json.load(open(os.path.join(src, "events.json")))
    sounds = json.load(open(os.path.join(src, "sounds.json")))
    fw, fh = Image.open(frames[0]).size
    vertical = fh > fw
    if tiktok and not vertical:
        raise SystemExit("--tiktok needs the phone-view (vertical) recording")
    outsz = (fw * 2, fh * 2) if vertical else (1920, 1080)
    OW, OH = outsz
    n = len(frames)
    dur = n / FPS
    k_ = 1.0 if vertical else 0.9
    big, mid, small = (ImageFont.truetype(FONT_TITLE, int(150 * k_)), ImageFont.truetype(FONT_TITLE, int(110 * k_)),
                       ImageFont.truetype(FONT_TAG, int(58 * k_)))
    tiny = ImageFont.truetype(FONT_TAG, 26 if vertical else 24)
    cx = OW // 2
    cap_y = int(OH * (0.44 if tiktok else 0.36 if vertical else 0.43))  # below the HUD, the region banner (and the hook)
    hook_font, ask_font = ImageFont.truetype(FONT_TITLE, 66), ImageFont.truetype(FONT_TITLE, 50)
    hook_y = int(OH * 0.315)
    closest = {e["n"]: e["t"] for e in events if e["e"] == "closest"}
    escape = {e["n"]: e["t"] for e in events if e["e"] == "escape"}
    start = next(e["t"] for e in events if e["e"] == "start")
    caps = [] if tiktok else [(start, closest.get(0, 3) - 0.6, "THE GAS IS COMING", WHITE, small)]
    for i, word in ((0, "CLOSE CALL!"), (1, "TOO CLOSE!")):
        if i in closest:
            caps.append((closest[i] - 0.5, escape.get(i, closest[i]) + 0.9, word, RED, mid))
    end_at = dur - (TIKTOK_END if tiktok else END)
    if not tiktok:  # (the TikTok end card asks its own question)
        caps.append((escape.get(1, end_at - 2) + 1.2, end_at - 0.1, "HOW FAR CAN YOU GO?", WHITE, small))
    tmp = os.path.join(src, "edit")
    os.makedirs(tmp, exist_ok=True)
    for f in glob.glob(os.path.join(tmp, "*.png")):
        os.remove(f)
    for i, path in enumerate(frames):
        t = i / FPS
        im = Image.open(path).convert("RGB").resize(outsz, Image.NEAREST if vertical else Image.LANCZOS).convert("RGBA")
        if tiktok and t < end_at:  # the hook, from the first frame (no fade-in: it has to stop the scroll)
            im.alpha_composite(boxed(im.size, HOOK, hook_font, hook_y, 1 - smooth((t - end_at + 0.4) / 0.4)))
        for a, b, s, colour, font in caps:
            if a <= t <= b:
                pop = 1.0
                if colour == RED:  # a quick pop-in for the near-miss words
                    pop = 1.0 + 0.25 * (1 - smooth((t - a) / 0.18))
                f = font if pop == 1.0 else ImageFont.truetype(FONT_TITLE, int(font.size * pop))
                im.alpha_composite(overlay(im.size, [(s, f, colour, 9 if font is mid else 6, (cx, cap_y))], ramp(t, a, b, 0.15)))
        if t >= end_at:
            k = smooth((t - end_at) / 0.5)
            im.alpha_composite(Image.new("RGBA", im.size, (14, 12, 18, int(205 * k))))
            if tiktok:  # title, the question, the ask; the credits above TikTok's caption area
                k2 = smooth((t - end_at - 0.5) / 0.4)
                im.alpha_composite(overlay(im.size, [("TOWER RUSH", ImageFont.truetype(FONT_TITLE, 120), FILL, 11, (cx, int(OH * 0.25)))], k))
                im.alpha_composite(overlay(im.size, [(QUESTION[0], ImageFont.truetype(FONT_TITLE, 84), WHITE, 7, (cx, int(OH * 0.37))),
                                                     (QUESTION[1], ImageFont.truetype(FONT_TITLE, 84), WHITE, 7, (cx, int(OH * 0.37) + 100))], k2))
                k3 = smooth((t - end_at - 1.0) / 0.4)
                im.alpha_composite(boxed(im.size, [ASK], ask_font, int(OH * 0.53), k3))
                im.alpha_composite(overlay(im.size, [("PLAY FREE - LINK IN BIO", small, WHITE, 6, (cx, int(OH * 0.61)))], k3))
                credit_y = int(OH * 0.69)
            else:
                im.alpha_composite(overlay(im.size, [("TOWER RUSH", big, FILL, 12, (cx, OH // 2 - 90)),
                                                     ("PLAY FREE NOW", small, WHITE, 6, (cx, OH // 2 + 60))], k))
                credit_y = OH - 60
            d = ImageDraw.Draw(im)
            lines = CREDIT.split("   ") if vertical else [CREDIT]
            for j, line in enumerate(lines):
                d.text((cx, credit_y - 36 * (len(lines) - 1 - j)), line, font=tiny, fill=(220, 220, 220, int(255 * k)), anchor="mm")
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
