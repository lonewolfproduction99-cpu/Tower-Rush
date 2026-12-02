"""
Reference sheets for the owner to redraw the last code-drawn assets (Pixilart, max canvas 512 x 512).

For each asset group (one canvas size) it writes to art/templates/redraw/:
  <group>_guide.png     enlarged: the canvas grid, the current placeholder as a reference, and markers
                        (origin, the edge that touches the tower or the ground, frame boundaries)
  <group>_template.png  the exact canvas size at 1x with faint guide marks: import it as a bottom layer, draw
                        above it, hide it before exporting

The current placeholders are only a reference for size and placement, to be redrawn by hand.
Run: python3 tools/make_redraw_templates.py
"""

import os

from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
ASSETS = os.path.join(ROOT, "game", "assets")
OUT = os.path.join(ROOT, "art", "templates", "redraw")
FONT = "/usr/share/fonts/opentype/inter/Inter-Bold.otf"


def font(sz):
    try:
        return ImageFont.truetype(FONT, sz)
    except OSError:
        return ImageFont.load_default()


def img(name):
    path = os.path.join(ASSETS, name)
    if not os.path.exists(path):  # already replaced by the owner's art (and no longer generated)
        return Image.new("RGBA", (8, 8), (0, 0, 0, 0))
    return Image.open(path).convert("RGBA")


RED, BLUE, GREEN, GREY = (230, 40, 40, 255), (40, 110, 230, 255), (30, 170, 70, 255), (150, 150, 160, 255)


def checker(w, h, s):
    im = Image.new("RGBA", (w, h), (236, 236, 240, 255))
    d = ImageDraw.Draw(im)
    for y in range(0, h, s):
        for x in range(0, w, s):
            if (x // s + y // s) % 2:
                d.rectangle([x, y, x + s - 1, y + s - 1], fill=(214, 214, 220, 255))
    return im


def guide(frames, cw, ch, scale, title, notes, marks=(), labels=None):
    """frames: list of (reference image or None) drawn in cw x ch slots side by side. marks: (kind, args) drawn in
    canvas pixels on every frame."""
    n = len(frames)
    global _LAST
    _LAST = (frames, cw, ch, labels)
    W, H = cw * n * scale, ch * scale
    pad, head = 24, 70
    note_h = 26 * len(notes) + 16
    sheet = Image.new("RGBA", (max(W + 2 * pad, 780), H + head + note_h + 2 * pad + 24), (250, 250, 252, 255))
    d = ImageDraw.Draw(sheet)
    d.text((pad, pad), title, font=font(26), fill=(20, 20, 28, 255))
    ox, oy = pad, pad + head
    sheet.alpha_composite(checker(W, H, max(4, scale)), (ox, oy))
    for i, f in enumerate(frames):
        if f is not None:
            big = f.resize((f.width * scale, f.height * scale), Image.NEAREST)
            sheet.alpha_composite(big, (ox + i * cw * scale + ((cw - f.width) * scale) // 2 * 0, oy + (ch - f.height) * scale))
    # pixel grid when big enough
    if scale >= 6:
        for x in range(0, W + 1, scale):
            d.line([(ox + x, oy), (ox + x, oy + H)], fill=(0, 0, 0, 22))
        for y in range(0, H + 1, scale):
            d.line([(ox, oy + y), (ox + W, oy + y)], fill=(0, 0, 0, 22))
    for i in range(n):
        fx = ox + i * cw * scale
        d.rectangle([fx, oy, fx + cw * scale - 1, oy + H - 1], outline=(20, 20, 28, 255), width=2)
        if labels:
            d.text((fx + 4, oy + H + 6), labels[i], font=font(16), fill=(60, 60, 70, 255))
        for kind, a in marks:
            if kind == "dot":  # (x, y, colour)
                x, y, c = a
                d.ellipse([fx + x * scale - 6, oy + y * scale - 6, fx + x * scale + 6, oy + y * scale + 6], outline=c, width=3)
            elif kind == "hline":
                y, c = a
                for x in range(fx, fx + cw * scale, 10):
                    d.line([(x, oy + y * scale), (x + 5, oy + y * scale)], fill=c, width=2)
            elif kind == "vline":
                x, c = a
                for y in range(oy, oy + H, 10):
                    d.line([(fx + x * scale, y), (fx + x * scale, y + 5)], fill=c, width=2)
            elif kind == "box":
                x0, y0, x1, y1, c = a
                d.rectangle([fx + x0 * scale, oy + y0 * scale, fx + x1 * scale - 1, oy + y1 * scale - 1], outline=c, width=2)
    ny = oy + H + (30 if labels else 12)
    for t in notes:
        d.text((pad, ny), t, font=font(17), fill=(40, 40, 50, 255))
        ny += 26
    return sheet


def template(cw, ch, n, marks=()):
    """1x template, the full sheet size, with faint guides (hide this layer before exporting)."""
    im = Image.new("RGBA", (cw * n, ch), (0, 0, 0, 0))
    px = im.load()
    for i in range(n):
        for y in range(ch):
            for x in (i * cw, i * cw + cw - 1):
                px[x, y] = (0, 0, 0, 60)
        for kind, a in marks:
            if kind == "hline":
                y, c = a
                for x in range(i * cw, i * cw + cw, 2):
                    px[x, min(y, ch - 1)] = c[:3] + (150,)
            elif kind == "dot":
                x, y, c = a
                px[min(i * cw + x, i * cw + cw - 1), min(y, ch - 1)] = c[:3] + (220,)
            elif kind == "box":
                x0, y0, x1, y1, c = a
                for x in range(x0, x1):
                    px[i * cw + x, y0] = c[:3] + (120,); px[i * cw + x, y1 - 1] = c[:3] + (120,)
                for y in range(y0, y1):
                    px[i * cw + x0, y] = c[:3] + (120,); px[i * cw + x1 - 1, y] = c[:3] + (120,)
    return im


def nine_ref(name, b=12):
    """A 48 x 48 reference made of the placeholder's own corners and edges (what a 9-slice piece looks like)."""
    src = img(name)
    w, h = src.size
    out = Image.new("RGBA", (48, 48), (0, 0, 0, 0))
    out.alpha_composite(src.crop((w // 2 - 12, h // 2 - 12, w // 2 + 12, h // 2 + 12)), (b, b))
    for (sx, sy), (dx, dy) in (((0, 0), (0, 0)), ((w - b, 0), (48 - b, 0)), ((0, h - b), (0, 48 - b)), ((w - b, h - b), (48 - b, 48 - b))):
        out.alpha_composite(src.crop((sx, sy, sx + b, sy + b)), (dx, dy))
    out.alpha_composite(src.crop((w // 2 - 12, 0, w // 2 + 12, b)), (b, 0))
    out.alpha_composite(src.crop((w // 2 - 12, h - b, w // 2 + 12, h)), (b, 48 - b))
    out.alpha_composite(src.crop((0, h // 2 - 12, b, h // 2 + 12)), (0, b))
    out.alpha_composite(src.crop((w - b, h // 2 - 12, w, h // 2 + 12)), (48 - b, b))
    return out


def faded(f, alpha=0.5):
    f = f.copy()
    a = f.getchannel("A").point(lambda v: int(v * alpha))
    f.putalpha(a)
    return f


def save(name, sheet, tpl):
    """Writes the guide (enlarged), the template (1x, guide marks only) and the trace reference(s): the exact canvas
    with the current drawing at half opacity under the guide marks, to import as a layer and trace over."""
    os.makedirs(OUT, exist_ok=True)
    sheet.save(os.path.join(OUT, name + "_guide.png"))
    tpl.save(os.path.join(OUT, name + "_template.png"))
    return  # trace files replaced by the native references (make_refs)
    frames, cw, ch, labels = _LAST
    if tpl.width >= cw * len(frames):  # one sheet: every frame in its slot
        tr = Image.new("RGBA", tpl.size, (0, 0, 0, 0))
        for i, f in enumerate(frames):
            tr.alpha_composite(faded(f), (i * cw, ch - f.height))
        tr.alpha_composite(tpl)
        tr.save(os.path.join(OUT, name + "_trace.png"))
    else:  # separate canvases: one trace file each
        for i, f in enumerate(frames):
            tr = Image.new("RGBA", tpl.size, (0, 0, 0, 0))
            tr.alpha_composite(faded(f), (0, ch - f.height))
            tr.alpha_composite(tpl)
            tr.save(os.path.join(OUT, "%s_%s_trace.png" % (name, labels[i] if labels else i)))


# ------------------------------------------------------------------ native references (drawn at the exact size)
# Code-drawn shapes at the real canvas size, every pixel deliberate (no resizing, no smoothing), so they can be
# traced. They show size, placement and the parts each piece needs; the owner draws the real art over them.
INK, STEEL, STEEL_D, STEEL_L = (34, 30, 28, 255), (150, 152, 156, 255), (96, 98, 104, 255), (205, 208, 212, 255)
RUST, RUST_D, GAS, GAS_D, GAS_L = (160, 84, 44, 255), (110, 54, 28, 255), (120, 170, 60, 255), (80, 125, 40, 255), (170, 215, 110, 255)


def cv(w, h):
    return Image.new("RGBA", (w, h), (0, 0, 0, 0))


def ref_crack(heavy):
    im = cv(12, 12); d = ImageDraw.Draw(im)
    d.line([(6, 0), (5, 3), (7, 5), (6, 8), (8, 11)], fill=INK)
    if heavy:
        d.line([(5, 3), (2, 4), (0, 3)], fill=INK); d.line([(7, 5), (10, 6), (11, 8)], fill=INK)
        d.line([(6, 8), (3, 10), (2, 11)], fill=INK); d.line([(6, 1), (7, 1)], fill=INK)
    return im


def ref_sprout():
    im = cv(12, 12); d = ImageDraw.Draw(im)
    d.line([(6, 11), (6, 5)], fill=(60, 130, 40, 255))
    d.polygon([(6, 7), (2, 5), (3, 4), (6, 6)], fill=(110, 190, 70, 255))
    d.polygon([(6, 5), (10, 2), (10, 4), (7, 6)], fill=(110, 190, 70, 255))
    d.line([(4, 11), (8, 11)], fill=(90, 70, 50, 255))
    return im


def ref_shell():
    im = cv(12, 12); d = ImageDraw.Draw(im)
    d.ellipse([2, 2, 9, 9], fill=(70, 74, 60, 255), outline=INK)
    d.point([(4, 4), (5, 4), (4, 5)], fill=(150, 150, 130, 255))
    return im


def ref_debris():
    im = cv(18, 6); d = ImageDraw.Draw(im)
    d.polygon([(1, 1), (4, 0), (5, 3), (2, 5)], fill=(225, 225, 225, 255), outline=(150, 150, 150, 255))
    d.polygon([(7, 2), (11, 1), (10, 5), (8, 4)], fill=(225, 225, 225, 255), outline=(150, 150, 150, 255))
    d.rectangle([13, 2, 16, 4], fill=(225, 225, 225, 255), outline=(150, 150, 150, 255))
    return im


def ref_bullet():
    im = cv(32, 6); px = im.load()
    for f, trail in ((0, 11), (1, 8)):
        ox = f * 16
        for i in range(trail):  # the tracer: fades out to the left
            a = int(230 * (i + 1) / trail)
            px[ox + 12 - trail + i, 2] = (255, 200, 80, a); px[ox + 12 - trail + i, 3] = (255, 170, 60, a // 2)
        for x in range(12, 16):  # the bullet, tip on the right edge
            px[ox + x, 2] = (255, 245, 200, 255); px[ox + x, 3] = (230, 190, 90, 255)
        px[ox + 15, 2] = (255, 255, 255, 255)
    return im


def ref_ram(h):
    """A plough h px tall in a 16 x 48 slot: a back plate bolted to the tracks, a slanted blade facing right."""
    im = cv(16, 48); d = ImageDraw.Draw(im)
    top = 48 - h
    d.polygon([(0, top), (5, top), (15, 47), (0, 47)], fill=STEEL, outline=INK)
    d.rectangle([0, top, 2, 47], fill=STEEL_D)
    for y in range(top + 5, 46, 6):  # plates
        d.line([(3, y), (4 + (y - top) * 10 // max(1, h), y)], fill=STEEL_D)
    d.line([(5, top), (15, 47)], fill=STEEL_L)  # the blade's edge
    for y in range(top + 3, 47, 8):
        d.point((1, y), fill=STEEL_L)  # bolts
    return im


def ref_drill(f):
    im = cv(14, 84); d = ImageDraw.Draw(im)
    d.rectangle([0, 0, 4, 83], fill=STEEL_D, outline=INK)
    for y0 in range(-12, 84 + 12, 12):
        y = y0 + 3 * f
        d.polygon([(4, y), (13, y + 5), (4, y + 10)], fill=(200, 180, 110, 255), outline=(120, 100, 60, 255))
    return im


def ref_saw(size):
    import math
    im = cv(84, 84); d = ImageDraw.Draw(im)
    c, r = 41.5, size / 2 - 2
    teeth = max(12, size // 4)
    pts = []
    for i in range(teeth * 2):
        a = i * math.pi / teeth
        rr = r if i % 2 == 0 else r - max(4, size // 10)
        a2 = a + (0.18 if i % 2 == 0 else 0)  # teeth lean clockwise
        pts.append((round(c + rr * math.cos(a2)), round(c + rr * math.sin(a2))))
    d.polygon(pts, fill=STEEL, outline=INK)
    hub = max(5, size // 6)
    d.ellipse([c - hub, c - hub, c + hub, c + hub], fill=STEEL_D, outline=INK)
    d.ellipse([c - 2, c - 2, c + 2, c + 2], fill=INK)
    return im


def ref_ring():
    im = cv(512, 512); d = ImageDraw.Draw(im)
    d.ellipse([2, 2, 509, 509], outline=(120, 230, 255, 255), width=6)
    d.ellipse([14, 14, 497, 497], outline=(120, 230, 255, 110), width=3)
    return im


def ref_cloud(frame):
    import random
    rnd = random.Random(7 + frame)
    im = cv(300, 480); d = ImageDraw.Draw(im)
    d.rectangle([0, 0, 220, 479], fill=GAS_D)
    y = -20
    while y < 500:  # the bulging front, a little different each frame
        r = rnd.randint(28, 52)
        x = 236 + rnd.randint(-8, 8) + (frame - 1) * rnd.randint(-6, 6)
        d.ellipse([x - r, y - r, x + r, y + r], fill=GAS, outline=GAS_D)
        y += r
    for _ in range(18):  # bubbles in the body
        bx, by, br = rnd.randint(10, 230), rnd.randint(0, 479), rnd.randint(4, 12)
        d.ellipse([bx - br, by - br, bx + br, by + br], fill=GAS_L)
    return im


def ref_button():
    im = cv(48, 48); d = ImageDraw.Draw(im)
    d.rectangle([0, 0, 47, 47], fill=RUST_D)                 # bottom 4 px stay dark: the button's edge
    d.rectangle([0, 0, 47, 43], fill=(225, 160, 60, 255), outline=INK)
    d.rectangle([3, 3, 44, 40], outline=(250, 205, 120, 255))
    for x, y in ((5, 5), (42, 5), (5, 38), (42, 38)):
        d.rectangle([x - 1, y - 1, x + 1, y + 1], fill=RUST_D)  # rivets in the corners
    return im


def ref_power_frame():
    im = cv(150, 60); d = ImageDraw.Draw(im)
    d.rectangle([0, 0, 149, 59], fill=(30, 32, 36, 235), outline=(235, 235, 235, 255), width=3)
    d.rectangle([5, 5, 144, 54], outline=(170, 170, 170, 255))
    for x, y in ((3, 3), (146, 3), (3, 56), (146, 56)):
        d.point((x, y), fill=(120, 120, 120, 255))
    return im


def ref_xp():
    im = cv(24, 12); d = ImageDraw.Draw(im)
    d.rectangle([0, 0, 23, 11], fill=(20, 24, 30, 230), outline=(150, 152, 156, 255))
    d.rectangle([1, 1, 22, 10], outline=(70, 74, 80, 255))
    return im


def ref_xp_fill():
    im = cv(8, 8); d = ImageDraw.Draw(im)
    for y, c in enumerate([(200, 255, 160), (170, 245, 120), (150, 240, 110), (150, 240, 110), (130, 220, 95), (120, 200, 85), (100, 180, 70), (80, 150, 60)]):
        d.line([(0, y), (7, y)], fill=c + (255,))
    return im


def ref_warning():
    im = cv(96, 16); px = im.load()
    for y in range(16):
        for x in range(96):
            a = int(230 * (1 - x / 96) ** 1.4)
            stripe = ((x + y) // 8) % 2 == 0  # diagonal hazard stripes, repeat every 16 rows
            px[x, y] = ((230, 50, 30, a) if stripe else (30, 24, 20, a))
    return im


def save_refs(name, images):
    """name_ref.png at 1x (full strength, to import and trace) and name_ref_big.png (blocky, to look at)."""
    os.makedirs(OUT, exist_ok=True)
    for suffix, im in images:
        nm = name + (("_" + suffix) if suffix else "")
        im.save(os.path.join(OUT, nm + "_ref.png"))
        k = max(2, min(16, 1600 // im.width, 1200 // im.height))
        big = Image.new("RGBA", (im.width * k, im.height * k), (238, 238, 242, 255))
        big.alpha_composite(checker(im.width * k, im.height * k, k)) if k >= 4 else None
        big.alpha_composite(im.resize((im.width * k, im.height * k), Image.NEAREST))
        big.save(os.path.join(OUT, nm + "_ref_big.png"))


def make_refs():
    save_refs("A_12x12", [("crack_1", ref_crack(False)), ("crack_2", ref_crack(True)), ("regrowth", ref_sprout()),
                          ("power_shell", ref_shell())])
    save_refs("B_debris_18x6", [("", ref_debris())])
    save_refs("B_bullet_32x6", [("", ref_bullet())])
    ram = cv(80, 48)
    for i, h in enumerate([22, 28, 35, 41, 48]):
        ram.alpha_composite(ref_ram(h), (i * 16, 0))
    save_refs("C_ram_80x48", [("", ram)])
    drill = cv(56, 84)
    for f in range(4):
        drill.alpha_composite(ref_drill(f), (f * 14, 0))
    save_refs("C_drill_56x84", [("", drill)])
    saw = cv(336, 84)
    for i, sz in enumerate((48, 60, 72, 84)):
        saw.alpha_composite(ref_saw(sz), (i * 84, 0))
    save_refs("D_saw_336x84", [("", saw)])
    save_refs("E_pulse_512", [("", ref_ring())])
    save_refs("F_cloud_300x480", [("cloud_%d" % f, ref_cloud(f)) for f in range(3)])
    save_refs("G_button_48", [("", ref_button())])
    save_refs("G_power_frame_150x60", [("", ref_power_frame())])
    save_refs("G_xp_bar", [("xp_back", ref_xp()), ("xp_fill", ref_xp_fill())])
    save_refs("G_warning_96x16", [("", ref_warning())])


def main():
    # ---- 12 x 12: cracks, regrowth seed, mortar shell (four separate canvases)
    frames = [ref_crack(False), ref_crack(True), ref_sprout(), ref_shell()]
    save("A_12x12", guide(frames, 12, 12, 24, "12 x 12 canvas (one file each)",
                          ["crack_1, crack_2: transparent, dark lines only (they sit on every material).",
                           "regrowth: the growth sprout, standing on the bottom edge.",
                           "power_shell: the mortar shell. It spins in flight, so keep it round-ish, centred."],
                          labels=["crack_1", "crack_2", "regrowth", "power_shell"]),
         template(12, 12, 1))
    # ---- tiny: debris chips 6 x 6 (three on one 18 x 6 sheet), bullet + tracer 16 x 6 (two frames, 32 x 6)
    debs = [ref_debris().crop((i * 6, 0, i * 6 + 6, 6)) for i in range(3)]
    save("B_debris_18x6", guide(debs, 6, 6, 40, "Debris chips: 18 x 6 sheet (three 6 x 6 chips)",
                                ["Draw in light grey / white: the game tints each chip to the broken material's colour.",
                                 "Three different broken bits; the game picks one at random for each chip."],
                                labels=["chip 1", "chip 2", "chip 3"]),
         template(6, 6, 3))
    bs = ref_bullet()
    save("B_bullet_32x6", guide([bs.crop((0, 0, 16, 6)), bs.crop((16, 0, 32, 6))], 16, 6, 30, "Bullet + tracer: 32 x 6 sheet (two 16 x 6 frames)",
                                ["The bullet's tip touches the RIGHT edge at mid-height (red dot): that point is where it hits.",
                                 "The trail runs to the left and fades out (lighter, see-through pixels).",
                                 "Frame 2 = the same bullet with the trail flickered (a little shorter or brighter)."],
                                marks=[("dot", (15, 3, RED))], labels=["frame 1", "frame 2"]),
         template(16, 6, 2, marks=[("dot", (15, 3, RED))]))
    # ---- 84 tall: ram (5 sizes, 16 wide each), drill (4 spin frames, 14 wide each)
    ram = img("power_ram.png")
    sizes = [22, 28, 35, 41, 48]  # Mods.RamSize: the tracks at first, half the tower (48 of 96 px) at most
    ram_frames = [ref_ram(h) for h in sizes]
    save("C_ram_80x48", guide(ram_frames, 16, 48, 10, "Ram plough: 80 x 48 sheet (five 16 x 48 frames)",
                              ["One frame per RAM SIZE perk level: plough heights 22, 28, 35, 41, 48 px.",
                               "48 px = half the tower's height (96 px), the most it ever covers.",
                               "Each plough stands on the BOTTOM edge (green line = the ground).",
                               "Leave the space above each plough empty (see-through).",
                               "The LEFT edge bolts onto the front of your tracks; the blade faces right.",
                               "The game shows the frame that matches the player's perk level (no stretching)."],
                              marks=[("hline", (48, GREEN)), ("vline", (0, BLUE))],
                              labels=["%d px" % h for h in sizes]),
         template(16, 48, 5, marks=[("hline", (47, GREEN))]))
    d0, d1 = img("power_drill_0.png"), img("power_drill_1.png")
    save("C_drill_56x84", guide([ref_drill(f) for f in range(4)], 14, 84, 8, "Drill: 56 x 84 sheet (four 14 x 84 spin frames)",
                                ["The drill covers the tower's full height; its LEFT edge touches the tower front.",
                                 "Spin loop: draw the screw thread on frame 1, then move it down 3 px per frame",
                                 "(thread spacing 12 px, so frame 5 would be frame 1 again: a seamless loop)."],
                                marks=[("vline", (0, BLUE))], labels=["1", "2 (+3 px)", "3 (+6 px)", "4 (+9 px)"]),
         template(14, 84, 4))
    # ---- 84 x 84 slots: saw blade in four sizes (336 x 84 sheet)
    saw = img("power_saw.png")
    saws = []
    for s in (48, 60, 72, 84):
        slot = Image.new("RGBA", (84, 84), (0, 0, 0, 0))
        b = saw.resize((s, s), Image.NEAREST)
        slot.alpha_composite(b, ((84 - s) // 2, (84 - s) // 2))
        saws.append(slot)
    save("D_saw_336x84", guide([ref_saw(sz) for sz in (48, 60, 72, 84)], 84, 84, 3, "Saw blade: 336 x 84 sheet (four 84 x 84 slots)",
                               ["One blade per SAW SIZE perk level: 48, 60, 72, 84 px across, each CENTRED in its slot.",
                                "The game spins it, so make it round and keep the hub exactly in the middle (blue dot).",
                                "Teeth point clockwise (it rolls to the right)."],
                               marks=[("dot", (42, 42, BLUE))], labels=["48", "60", "72", "84"]),
         template(84, 84, 4, marks=[("dot", (42, 42, BLUE))]))
    # ---- 512 x 512: magnet pulse ring
    pulse = img("power_pulse.png").resize((512, 512), Image.NEAREST)
    save("E_pulse_512", guide([ref_ring()], 512, 512, 1, "Magnet pulse ring: 512 x 512",
                              ["A ring touching the canvas edges, 4-8 px thick, see-through inside.",
                               "It flashes for 0.4 s: the game grows it from the tower to the magnet's reach and fades it."]),
         template(512, 512, 1))
    # ---- gas cloud: 300 x 480, three frames (shown at 2x = 600 x 960)
    clouds = [img("cloud_%d.png" % i).resize((300, 480), Image.NEAREST) for i in range(3)]
    save("F_cloud_300x480", guide([ref_cloud(f) for f in range(3)], 300, 480, 1, "Gas cloud: three 300 x 480 canvases (cloud_0, cloud_1, cloud_2)",
                                  ["Shown at 2x (600 x 960, the whole screen height). The RIGHT edge is the deadly front:",
                                   "puffy, bulging gas. Everything left of it can be solid gas (it covers the screen behind).",
                                   "Animation: the front puffs boil between the 3 frames (move/swell a few puffs each frame)."],
                                  marks=[("vline", (299, RED))], labels=["cloud_0", "cloud_1", "cloud_2"]),
         template(300, 480, 1))
    # ---- UI: 9-slice panel and button (48 x 48), power-button frame (150 x 60), XP bar, warning edge
    nine = [("box", (12, 12, 36, 36, RED))]
    owner_panel = os.path.join(ROOT, "art", "ui", "panel_9slice.png")
    save("G_panel_48", guide([Image.open(owner_panel).convert("RGBA") if os.path.exists(owner_panel) else nine_ref("panel_solid.png")], 48, 48, 10,
                             "Panel (9-slice): 48 x 48",
                             ["The 12 px border (outside the red box) is never stretched; the 24 x 24 middle is.",
                              "Used for the game-over, level-up and credits panels and the perk cards, at any size.",
                              "Keep the middle plain (it repeats); put rivets, rust and dents in the border."], marks=nine),
         template(48, 48, 1, marks=nine))
    save("G_button_48", guide([ref_button()], 48, 48, 10,
                              "Button (9-slice): 48 x 48",
                              ["Same rule: 12 px border, plain stretchy middle.", "Used for RESTART, AIM, SOUND, SKIP and CREDITS.",
                               "Put the button's shadow/edge in the bottom 4 px. The game writes the label on top."], marks=nine),
         template(48, 48, 1, marks=nine))
    pf = img("power_button_ram.png")
    save("G_power_frame_150x60", guide([ref_power_frame()], 150, 60, 4, "Power button frame: 150 x 60",
                                       ["Draw only the frame, in white / light grey: the game tints it each power's colour.",
                                        "Leave the inside dark and plain: the icon goes in the left box, the name on the right."],
                                       marks=[("box", (7, 8, 51, 52, BLUE)), ("box", (54, 14, 146, 46, GREEN))]),
         template(150, 60, 1, marks=[("box", (7, 8, 51, 52, BLUE)), ("box", (54, 14, 146, 46, GREEN))]))
    xb = Image.new("RGBA", (24, 12), (20, 24, 30, 220)); xf = Image.new("RGBA", (8, 8), (150, 240, 110, 255))
    save("G_xp_bar", guide([ref_xp()], 24, 12, 16, "XP bar: xp_back 24 x 12 (9-slice, 4 px border) + xp_fill 8 x 8",
                           ["xp_back: the empty bar's frame (4 px border, plain middle).",
                            "xp_fill: an 8 x 8 tile of the filling, repeated sideways (top-to-bottom shading only)."],
                           marks=[("box", (4, 4, 20, 8, RED))]),
         template(24, 12, 1, marks=[("box", (4, 4, 20, 8, RED))]))
    save("G_warning_96x16", guide([ref_warning()], 96, 16, 6,
                                  "Gas warning edge: 96 x 16 tile",
                                  ["Repeated down the left edge of the screen when the gas is close.",
                                   "Strong on the LEFT, fading to clear on the right. Hazard stripes work well;",
                                   "the top and bottom rows must match so the repeats join."]),
         template(96, 16, 1))
    make_refs()
    print("redraw guides written to", os.path.relpath(OUT, ROOT))


if __name__ == "__main__":
    main()
