"""Edit the "what's new" clips from make_update.js's frames (the phone view, 1080 x 1920): captions timed by the
recorded events, a title, an end card and the game's own music and sound effects mixed back in.

    node tools/publish/make_update.js docs <dir> 30
    python3 tools/publish/make_update.py <dir> [out_dir]

Writes tower_rush_update_tiktok.mp4 (1080 x 1920, 9:16) and tower_rush_update_reddit.mp4 (1080 x 1350, 4:5: the
middle of the phone view, where the action is).
"""
import glob
import json
import os
import subprocess
import sys

from PIL import Image, ImageDraw, ImageFont

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from make_trailer import FILL, FONT_TAG, FONT_TITLE, FPS, RATE, WHITE, mix_audio, overlay, ramp, smooth  # noqa: E402

CREDIT = ["Music: 'Act of War' by Alexandr Zhelanov (CC BY 3.0)", "Sound effects: Juhani Junkala (CC0)",
          "Icons: Lorc & Delapouite, game-icons.net (CC BY 3.0)"]
REDDIT_Y = 280  # the 4:5 window's top in the 1080 x 1920 frame (UI y 140 .. 815)
CAP_UI_Y, TITLE_UI_Y, LOW_UI_Y = 330, 540, 770  # LOW: under the garage panel  # caption / title heights in the game's 960-high UI (sky above the buildings)
YELLOW, RED, ORANGE, BLUE, GREEN = FILL, (255, 110, 110), (255, 180, 80), (130, 185, 255), (150, 255, 170)


def captions(events):
    at = {e["e"]: e["t"] for e in events}
    out = []

    def add(key, lines, colour=WHITE, before=0.2, length=2.8, ui_y=CAP_UI_Y):
        if key in at:
            out.append((at[key] - before, at[key] - before + length, lines, colour, ui_y))
    add("boost", ["NEW: BOOST", "SMASH FORWARD"], YELLOW, 0.1, 2.6)
    add("power1_6.4", ["CHAIN SMASH COMBOS", "FOR BONUS GEMS"], WHITE, 0.0, 3.6)
    add("gascan", ["SKULL BLOCK", "PULLS THE GAS CLOSER"], RED, 0.5, 2.8)
    add("tar", ["TAR BLOCK", "SLOWS YOU DOWN"], ORANGE, 0.5, 2.8)
    add("jam", ["LIGHTNING BLOCK", "JAMS YOUR POWERS"], BLUE, 0.5, 3.0)
    add("catchup", ["NO HIDING FROM THE GAS:", "IT CATCHES UP NOW"], RED, 0.0, 2.6)
    add("garage", ["NEW: TOWER SKINS"], GREEN, -0.3, 4.2, LOW_UI_Y)
    if "hazards" in at and "gascan" in at and at["gascan"] - at["hazards"] > 1.2:  # a heads-up while aiming at it
        out.append((at["hazards"], min(at["gascan"] - 0.6, at["hazards"] + 2.2), ["NEW HAZARD BLOCKS!"], YELLOW, CAP_UI_Y))
    # No two captions at once: each one ends when the next starts.
    out.sort()
    for i in range(len(out) - 1):
        a, b, l, c, y = out[i]
        out[i] = (a, min(b, out[i + 1][0]), l, c, y)
    return out


def render(src, out, top, height, events, sounds):
    frames = sorted(glob.glob(os.path.join(src, "frames", "f*.jpg")))
    n = len(frames)
    end_len = 3.4
    dur = n / FPS + end_len  # the end card holds the last frame
    OW, OH = 1080, height
    k = 0.82
    big, mid, tiny = ImageFont.truetype(FONT_TITLE, int(150 * k)), ImageFont.truetype(FONT_TITLE, int(64 * k)), ImageFont.truetype(FONT_TAG, 26)
    small = ImageFont.truetype(FONT_TAG, int(50 * k))
    cx = OW // 2
    title_y = TITLE_UI_Y * 2 - top
    caps = captions(events)
    tmp = os.path.join(src, "edit_%d" % height)
    os.makedirs(tmp, exist_ok=True)
    for f in glob.glob(os.path.join(tmp, "*.png")):
        os.remove(f)
    total = int(round(dur * FPS))
    for i in range(total):
        t = i / FPS
        path = frames[min(i, n - 1)]
        im = Image.open(path).convert("RGB")
        im = im.crop((0, top, OW, top + OH)).convert("RGBA")
        if t < 2.6:
            im.alpha_composite(overlay(im.size, [("TOWER RUSH", big, FILL, 12, (cx, title_y)),
                                                 ("NEW UPDATE", mid, WHITE, 7, (cx, title_y + 120))], ramp(t, -1, 2.6, 0.4)))
        for a, b, lines, colour, ui_y in caps:
            cap_y = ui_y * 2 - top
            if a <= t <= b:
                items = [(s, mid, colour if j == 0 else WHITE, 7, (cx, cap_y + j * 72)) for j, s in enumerate(lines)]
                im.alpha_composite(overlay(im.size, items, ramp(t, a, b, 0.25)))
        end_at = n / FPS
        if t >= end_at:
            e = smooth((t - end_at) / 0.6)
            im.alpha_composite(Image.new("RGBA", im.size, (14, 12, 18, int(205 * e))))
            mid_y = OH // 2
            im.alpha_composite(overlay(im.size, [("TOWER RUSH", big, FILL, 12, (cx, mid_y - 110)),
                                                 ("UPDATE OUT NOW", mid, WHITE, 7, (cx, mid_y + 40)),
                                                 ("PLAY FREE IN YOUR BROWSER", small, WHITE, 5, (cx, mid_y + 130))], e))
            d = ImageDraw.Draw(im)
            for j, line in enumerate(CREDIT):
                d.text((cx, OH - 40 - 34 * (len(CREDIT) - 1 - j)), line, font=tiny, fill=(220, 220, 220, int(255 * e)), anchor="mm")
        im.convert("RGB").save(os.path.join(tmp, "e%05d.png" % i), compress_level=1)
    wav = os.path.join(tmp, "audio.f32")
    mix_audio(sounds, dur, wav)
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-framerate", str(FPS), "-i", os.path.join(tmp, "e%05d.png"),
                    "-f", "f32le", "-ar", str(RATE), "-ac", "2", "-i", wav,
                    "-c:v", "libx264", "-preset", "slow", "-crf", "18", "-pix_fmt", "yuv420p", "-profile:v", "high",
                    "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", "-shortest", out], check=True)
    print(out, os.path.getsize(out), "bytes,", round(dur, 2), "s")


def main():
    src = sys.argv[1]
    out_dir = sys.argv[2] if len(sys.argv) > 2 else src
    events = json.load(open(os.path.join(src, "events.json")))
    sounds = json.load(open(os.path.join(src, "sounds.json")))
    render(src, os.path.join(out_dir, "tower_rush_update_tiktok.mp4"), 0, 1920, events, sounds)
    render(src, os.path.join(out_dir, "tower_rush_update_reddit.mp4"), REDDIT_Y, 1350, events, sounds)


if __name__ == "__main__":
    main()
