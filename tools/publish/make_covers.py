"""Crop the Playgama covers out of the gameplay frame made by make_covers.js and add the title.

    node tools/publish/make_covers.js docs <dir> gen_z4_house 2 1707 300 cover_frame
    node tools/publish/make_covers.js docs <dir> gen_z4_house 3 760 140 cover_frame_3x
    python3 tools/publish/make_covers.py <dir> [out_dir]

The frame is the real game (the owner's and third-party human-made art) rendered at exactly 2x with the HUD hidden.
Each cover is a crop of it (1:1 where it fits, so the pixel art stays sharp) with the title in the sky.
Writes cover_square.png (800 x 800), cover_portrait.png (1080 x 1920) and cover_landscape.png (1920 x 1080).
"""
import json
import os
import sys

from PIL import Image, ImageDraw, ImageFilter, ImageFont

TITLE = "TOWER RUSH"
TAGLINE = "Blast through. Outrun the gas."
FONT_TITLE = "/usr/share/fonts/opentype/inter/InterDisplay-Black.otf"
FONT_TAG = "/usr/share/fonts/opentype/inter/Inter-ExtraBold.otf"
FILL = (255, 226, 120)       # warm yellow, like the game's region titles
INK = (34, 22, 20)           # outline
TAG_FILL = (245, 245, 240)


def text_layer(size, lines, centre_x, top):
    """lines: [(text, font, fill, stroke)]; drawn centred, with a soft shadow."""
    layer = Image.new("RGBA", size, (0, 0, 0, 0))
    shadow = Image.new("RGBA", size, (0, 0, 0, 0))
    d, ds = ImageDraw.Draw(layer), ImageDraw.Draw(shadow)
    y = top
    for text, font, fill, stroke in lines:
        w = d.textlength(text, font=font)
        x = centre_x - w / 2
        ds.text((x + stroke * 0.8, y + stroke * 1.2), text, font=font, fill=(0, 0, 0, 150), stroke_width=stroke, stroke_fill=(0, 0, 0, 150))
        d.text((x, y), text, font=font, fill=fill, stroke_width=stroke, stroke_fill=INK)
        asc, desc = font.getmetrics()
        y += asc + desc + stroke * 2
    shadow = shadow.filter(ImageFilter.GaussianBlur(max(2, stroke)))
    shadow.alpha_composite(layer)
    return shadow


def cover(frame, box, out_size, title_px, tag_px, top, tagline=True):
    im = frame.crop(box)
    if im.size != out_size:
        im = im.resize(out_size, Image.LANCZOS)
    im = im.convert("RGBA")
    t = ImageFont.truetype(FONT_TITLE, title_px)
    g = ImageFont.truetype(FONT_TAG, tag_px)
    lines = [(TITLE, t, FILL, max(4, title_px // 12))]
    if tagline:  # CrazyGames covers allow the title only
        lines.append((TAGLINE, g, TAG_FILL, max(3, tag_px // 9)))
    im.alpha_composite(text_layer(im.size, lines, im.width / 2, top))
    return im.convert("RGB")


def main():
    src = sys.argv[1]
    out = sys.argv[2] if len(sys.argv) > 2 else src
    def load(name):
        return (Image.open(os.path.join(src, name + ".png")).convert("RGB"),
                json.load(open(os.path.join(src, name + ".json"))))
    os.makedirs(out, exist_ok=True)
    # Landscape: the 2x wide frame at 1:1, from the gas edge past the next building.
    frame, meta = load("cover_frame")
    tx, gy = meta["towerX"], meta["groundY"]  # the tower and the ground line on the frame
    x0 = max(0, tx - 790); y0 = gy - 840
    cover(frame, (x0, y0, x0 + 1920, y0 + 1080), (1920, 1080), 150, 50, 50).save(os.path.join(out, "cover_landscape.png"))
    # Portrait and square: the 3x frame (gas closer): portrait at 1:1, square 1200 px shown at 800.
    frame, meta = load("cover_frame_3x")
    tx, gy = meta["towerX"], meta["groundY"]
    x0 = max(0, tx - 690)
    cover(frame, (x0, gy - 1440, x0 + 1080, gy + 480), (1080, 1920), 150, 54, 300).save(os.path.join(out, "cover_portrait.png"))
    x0 = max(0, tx - 720)
    cover(frame, (x0, gy - 1080, x0 + 1200, gy + 120), (800, 800), 104, 38, 36).save(os.path.join(out, "cover_square.png"))
    for n in ("square", "portrait", "landscape"):
        p = os.path.join(out, "cover_%s.png" % n)
        print(p, Image.open(p).size, os.path.getsize(p), "bytes")


if __name__ == "__main__":
    main()
