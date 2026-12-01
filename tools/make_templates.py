"""
Guide images for drawing art (e.g. in ibisPaint X): import one as a layer, draw on layers above it,
and hide or delete the guide layer before exporting your PNG.

Run: python3 tools/make_templates.py   -> art/templates/
"""
import os
from PIL import Image, ImageDraw

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "art", "templates")
CELL = 12
CLEAR = 84  # the tower needs this much free height above the ground




def tower():
    im = Image.new("RGBA", (60, 96), (255, 255, 255, 255))
    d = ImageDraw.Draw(im)
    d.rectangle([8, 16, 52, 95], outline=(230, 40, 40, 255))        # collision box (chassis)
    d.rectangle([16, 8, 20, 12], fill=(40, 120, 230, 255))          # turret mount point (18, 10), movable
    d.line([(20, 10), (52, 10)], fill=(180, 180, 180, 255))         # barrel reach when level: ends at the front
    d.line([(30, 90), (30, 95)], fill=(40, 160, 60, 255))           # origin: bottom centre
    return im




def dotted_h(d, y, w, col):
    for x in range(0, w, 4):
        d.point((x, y), fill=col)


def ground():
    """128 x 160: the strip the tower drives on. Its top edge is the ground line. Repeats sideways."""
    im = Image.new("RGBA", (128, 160), (255, 255, 255, 255))
    d = ImageDraw.Draw(im)
    d.rectangle([0, 0, 127, 5], fill=(255, 225, 200, 255))      # top ~6 px: the surface the tracks touch
    d.line([(0, 0), (127, 0)], fill=(230, 40, 40, 255))         # ground line (tracks sit on it)
    d.rectangle([0, 0, 2, 159], fill=(40, 120, 230, 255))       # left and right edges must join up
    d.rectangle([125, 0, 127, 159], fill=(40, 120, 230, 255))
    return im




def sky():
    """540 x 960: the whole screen, does not move."""
    im = Image.new("RGBA", (540, 960), (255, 255, 255, 255))
    d = ImageDraw.Draw(im)
    d.rectangle([0, 0, 539, 129], fill=(225, 235, 250, 255))     # score and buttons sit here
    d.rectangle([0, 520, 539, 799], fill=(235, 235, 235, 255))   # usually covered by the far skyline
    d.rectangle([0, 800, 539, 959], fill=(215, 200, 185, 255))   # covered by the ground strip
    dotted_h(d, 800, 540, (230, 40, 40, 255))                    # ground line
    dotted_h(d, 520, 540, (40, 120, 230, 255))                   # top of a 300 px far layer
    return im


os.makedirs(OUT, exist_ok=True)
ground().save(os.path.join(OUT, "ground_guide_128x160.png"))
sky().save(os.path.join(OUT, "sky_guide_540x960.png"))
tower().save(os.path.join(OUT, "tower_guide_60x96.png"))
print("templates written to art/templates/")


def track_animation_guide():
    """How to animate tracks: 4 frames, the tread marks move 2 px (a quarter of their 8 px spacing) per frame.
    Saved enlarged x6 with a red reference line, for reading only (not a drawing template)."""
    from PIL import ImageFont  # noqa: F401  (default bitmap font)
    k, frames, spacing = 6, 4, 8
    sheet = Image.new("RGBA", (60 * k + 40, frames * (24 * k + 30) + 10), (255, 255, 255, 255))
    for f in range(frames):
        im = Image.new("RGBA", (60, 24), (255, 255, 255, 255))
        d = ImageDraw.Draw(im)
        d.rounded_rectangle([2, 1, 57, 22], radius=10, fill=(40, 40, 46), outline=(16, 16, 20))
        shift = f * spacing // frames
        for x in range(4 - spacing + shift, 56, spacing):   # tread marks top and bottom, moving opposite ways
            if 6 <= x <= 52:
                d.rectangle([x, 2, x + 2, 4], fill=(150, 150, 160))
            xb = 56 - (x - 4)
            if 6 <= xb <= 52:
                d.rectangle([xb, 19, xb + 2, 21], fill=(150, 150, 160))
        for cx in (12, 24, 36, 48):                          # wheels: the bolt turns a quarter each frame
            d.ellipse([cx - 5, 7, cx + 5, 17], fill=(90, 90, 98), outline=(30, 30, 36))
            bx, by = [(cx, 9), (cx + 3, 12), (cx, 15), (cx - 3, 12)][f]
            d.rectangle([bx - 1, by - 1, bx, by], fill=(220, 220, 230))
        big = im.resize((60 * k, 24 * k), Image.NEAREST)
        y = 10 + f * (24 * k + 30)
        sheet.alpha_composite(big, (20, y + 20))
        dd = ImageDraw.Draw(sheet)
        dd.text((20, y + 4), "frame %d  (tread marks moved %d px)" % (f, shift), fill=(0, 0, 0, 255))
        rx = 20 + 10 * k                                     # fixed red line: watch the marks slide past it
        dd.line([(rx, y + 20), (rx, y + 20 + 24 * k)], fill=(230, 40, 40, 255), width=2)
    return sheet


track_animation_guide().save(os.path.join(OUT, "track_animation_guide_x6.png"))
