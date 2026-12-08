"""
Turns the human-made third-party originals in art/third_party/<pack>/ into the game's image files.

The outputs go to art/third_party/game/ under the same names as the placeholders they replace; build_project.py
copies them into game/assets (after the placeholders, before the owner's own art, which always wins), and
make_placeholders.py skips those names. Also writes CREDITS.md and data/credits.json (shown in the game).

The packs, their authors, licences and links are listed in art/third_party/sources.json.
Run: python3 tools/import_third_party.py
"""

import io
import json
import os

from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
TP = os.path.join(ROOT, "art", "third_party")
OUT = os.path.join(TP, "game")
SRC = json.load(open(os.path.join(TP, "sources.json"), encoding="utf-8"))
AUDIO = os.path.join(ROOT, "art", "third_party_audio", "sources.json")


def src(pack, name):
    return os.path.join(TP, pack, name)


def save(im, name):
    os.makedirs(OUT, exist_ok=True)
    im.save(os.path.join(OUT, name))


def rgba(w, h):
    return Image.new("RGBA", (w, h), (0, 0, 0, 0))


def key_black(im, thresh=12):
    """Packs drawn on a black background: make that background transparent."""
    im = im.convert("RGBA")
    px = im.load()
    for y in range(im.height):
        for x in range(im.width):
            r, g, b, a = px[x, y]
            if r <= thresh and g <= thresh and b <= thresh:
                px[x, y] = (0, 0, 0, 0)
    return im


def frames(sheet, fw, fh, n):
    return [sheet.crop((i * fw, 0, i * fw + fw, fh)) for i in range(n)]


# ------------------------------------------------------------------ power button icons (game-icons.net, CC BY 3.0)
BUTTONS = [("ram", "RAM", "delapouite_plow", (150, 150, 140)), ("salvo", "ROCKETS", "lorc_missile-swarm", (220, 110, 50)),
           ("laser", "LASER", "lorc_laser-blast", (230, 60, 80)), ("overdrive", "OVERDRIVE", "delapouite_speedometer", (240, 200, 60)),
           ("blower", "BLOWER", "lorc_wind-slap", (120, 220, 120)), ("shock", "SHOCK", "lorc_sonic-boom", (110, 170, 255)),
           ("mortar", "MORTAR", "delapouite_mortar", (190, 170, 100)), ("saw", "SAW", "lorc_circular-sawblade", (190, 195, 200)),
           ("drill", "DRILL", "delapouite_drill", (210, 185, 90)), ("magnet", "MAGNET", "lorc_magnet", (90, 210, 255)),
           ("slow", "SLOW", "lorc_hourglass", (130, 150, 255)), ("drone", "DRONE", "delapouite_delivery-drone", (230, 140, 70))]


def icon(svg_name, size, colour):
    """Render a game-icons.net SVG (a white picture on a black square) and keep only the picture, in colour."""
    import cairosvg
    png = cairosvg.svg2png(url=src("game-icons", svg_name + ".svg"), output_width=size, output_height=size)
    im = Image.open(io.BytesIO(png)).convert("RGBA")
    out = rgba(size, size)
    px, po = im.load(), out.load()
    for y in range(size):
        for x in range(size):
            r, g, b, a = px[x, y]
            lum = (r + g + b) / 3 * a / 255  # white picture, black backdrop
            if lum > 40:
                po[x, y] = colour + (int(min(255, lum * 1.2)),)
    return out


def buttons():
    try:
        font, small = ImageFont.load_default(size=18), ImageFont.load_default(size=15)
    except TypeError:
        font = small = ImageFont.load_default()
    for key, label, svg, col in BUTTONS:
        frame_art = os.path.join(ROOT, "art", "ui", "power_frame.png")
        if os.path.exists(frame_art):  # the owner's frame (white), coloured for this power
            b = Image.open(frame_art).convert("RGBA").resize((150, 60), Image.NEAREST)
            px = b.load()
            for y in range(60):
                for x in range(150):
                    r, g, bb, a = px[x, y]
                    px[x, y] = (r * col[0] // 255, g * col[1] // 255, bb * col[2] // 255, a)
            d = ImageDraw.Draw(b)
        else:
            b = rgba(150, 60)
            d = ImageDraw.Draw(b)
            d.rectangle([0, 0, 149, 59], fill=(30, 32, 36, 235), outline=col, width=3)
        b.alpha_composite(icon(svg, 44, col), (7, 8))
        f = font if d.textlength(label, font=font) <= 92 else small
        w = d.textlength(label, font=f)
        d.text((52 + (94 - w) / 2, 19 if f is font else 21), label, font=f, fill=(240, 240, 230))
        save(b, "power_button_%s.png" % key)


def markers():
    """The best-distance flag planted on the ground and the trophy on the missions panel."""
    save(icon("lorc_flying-flag", 48, (255, 200, 60)), "best_flag.png")
    save(icon("lorc_trophy", 36, (255, 200, 60)), "mission_trophy.png")


def hazards():
    """Hazard blocks: the owner's 12 x 12 tiles (art/tiles, read only) recoloured by brightness (metal -> the gas's
    crimson for the GAS CAN, rubber -> black tar, metal -> electric blue for the JAM block), and a blinking warning mark from game-icons drawn over the block."""
    def recolour(tile, lo, hi):
        im = Image.open(os.path.join(ROOT, "art", "tiles", tile)).convert("RGBA")
        px = im.load()
        lums = [sum(px[x, y][:3]) / 3 for x in range(12) for y in range(12)]
        a, b = min(lums), max(lums) or 1
        for y in range(12):
            for x in range(12):
                t = (sum(px[x, y][:3]) / 3 - a) / max(1, b - a)
                px[x, y] = tuple(int(lo[i] + (hi[i] - lo[i]) * t) for i in range(3)) + (255,)
        return im
    save(recolour("tile_metal.png", (70, 8, 16), (205, 45, 55)), "tile_gascan.png")
    save(recolour("tile_rubber.png", (14, 10, 6), (78, 56, 28)), "tile_tar.png")
    save(icon("lorc_skull-crossed-bones", 10, (255, 236, 150)), "hazard_gas.png")
    save(icon("lorc_drop", 10, (255, 160, 40)), "hazard_tar.png")
    save(recolour("tile_metal.png", (22, 30, 80), (80, 150, 255)), "tile_jam.png")
    save(icon("lorc_focused-lightning", 10, (255, 255, 120)), "hazard_jam.png")


def skins():
    """Tower skins: the owner's tower frames (art/tower/tower_<n>.png, read only) with the brown body re-surfaced by a
    16 x 16 texture of a third-party pack (data Skins[].Texture = [pack, file, x, y]); the outline is a dark shade of
    that texture, the tracks stay as drawn. Writes tower_skin_<key>_<n>.png."""
    import glob
    data = json.load(open(os.path.join(ROOT, "data", "game_data.json"), encoding="utf-8"))
    frames_src = sorted(glob.glob(os.path.join(ROOT, "art", "tower", "tower_[0-9]*.png")))
    body = lambda c: c[0] > c[1] + 15 and c[0] > c[2] + 25  # the brown shades; tracks and rivets are grey or black
    for sk in data.get("Skins", []):
        if not sk.get("Texture"):
            continue
        pack, name, tx, ty = sk["Texture"]
        tex = Image.open(src(pack, name)).convert("RGBA").crop((tx, ty, tx + 16, ty + 16))
        t = tex.load()
        cols = [t[x, y][:3] for x in range(16) for y in range(16)]
        dark = tuple(int(sum(c[i] for c in cols) / len(cols) * 0.45) for i in range(3))
        for f in frames_src:
            tower = Image.open(f).convert("RGBA")
            w, h = tower.size
            s, im = tower.load(), tower.copy()
            px = im.load()
            for y in range(h):
                for x in range(w):
                    r, g, b, a = s[x, y]
                    if not (a and body((r, g, b))):
                        continue
                    edge = any(not (0 <= x + dx < w and 0 <= y + dy < h) or s[x + dx, y + dy][3] == 0
                               for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)))
                    px[x, y] = (dark if edge else t[(x - 8) % 16, (y - 9) % 16][:3]) + (255,)
            n = os.path.basename(f)[len("tower_"):-4]
            save(im, "tower_skin_%s_%s.png" % (sk["Key"].lower(), n))


# ------------------------------------------------------------------ effects
def explosions():
    big = Image.open(src("ansimuz-explosions", "explosion-2.png")).convert("RGBA")
    for i, f in enumerate(frames(big, 64, 64, 8)):
        save(f, "power_blast_%d.png" % i)
    small = Image.open(src("ansimuz-explosions", "explosion-1.png")).convert("RGBA")
    for i, f in enumerate(frames(small, 32, 32, 8)[:4]):  # a short hit puff, at half size
        save(f.resize((16, 16), Image.NEAREST), "spark_%d.png" % i)


def rocket():
    sheet = key_black(Image.open(src("master484-bullets", "M484BulletCollection1.png")))
    save(sheet.crop((345, 215, 358, 225)), "power_rocket.png")  # the grey missile pointing right, 13 x 10


def turret():
    """mishonis's 24 x 7 side-view cannon, lengthened to the game's 34 px barrel by repeating its plain middle columns."""
    gun = Image.open(src("mishonis-tanks", "gun.gif")).convert("RGBA")
    length = 36
    w, h = gun.size
    cap_l, cap_r = 8, 7  # the breech and the muzzle ring stay as drawn
    mid = gun.crop((cap_l, 0, w - cap_r, h))
    out = rgba(length, h)
    out.alpha_composite(gun.crop((0, 0, cap_l, h)), (0, 0))
    x = cap_l
    while x < length - cap_r:
        out.alpha_composite(mid.crop((0, 0, min(mid.width, length - cap_r - x), h)), (x, 0))
        x += mid.width
    out.alpha_composite(gun.crop((w - cap_r, 0, w, h)), (length - cap_r, 0))
    save(out, "turret.png")


def gems():
    sheet = key_black(Image.open(src("software-atelier-gems", "gem-software_atelier.png")))
    for kind, x in (("common", 4), ("rare", 36), ("legendary", 68)):
        g = sheet.crop((x, 4, x + 24, 28))
        save(g.resize((12, 12), Image.NEAREST), "gem_%s.png" % kind)
        save(g.resize((8, 8), Image.BOX), "gem_mark_%s.png" % kind)


def crosshair():
    c = Image.open(src("kenney-crosshairs", "crosshair-007.png")).convert("RGBA").resize((32, 32), Image.LANCZOS)
    px = c.load()
    for y in range(32):
        for x in range(32):
            r, g, b, a = px[x, y]
            if a:
                v = (r + g + b) / 765  # white lines red, the dark outline stays dark
                px[x, y] = (int(40 + 215 * v), int(30 + 40 * v), int(30 + 30 * v), a)
    save(c, "crosshair.png")


def muzzle():
    m = Image.open(src("zisongbr-muzzle-flash", "m_3.png")).convert("RGBA")
    m = m.crop(m.getbbox()).resize((24, 12), Image.LANCZOS)
    save(m, "muzzle_flash.png")


def drone():
    sheet = Image.open(src("knik1985-drone", "Drone-sheet.png")).convert("RGBA")
    for i, f in enumerate(frames(sheet, 52, 66, 5)):
        save(f, "power_drone_%d.png" % i)


def laser():
    beams = Image.open(src("rawdanitsu-beams", "beams.png")).convert("RGBA")
    red = beams.crop((215, 300, 255, 390))
    box = red.getbbox()
    red = red.crop(box)
    mid = red.crop((0, red.height // 2 - 4, red.width, red.height // 2 + 4))  # a slice of the beam's even middle
    save(mid.rotate(90, expand=True).resize((32, 8), Image.NEAREST), "power_laser.png")


def credits():
    lines = ["# Credits", "", "Game art by the owner (tower, tiles, sky, ground). Code-drawn placeholders are marked "
             "`placeholder_*` or listed in README.md. No generative AI is used in the game's art or sound.", "",
             "## Third-party art (human-made)", ""]
    short = []
    for key, p in SRC["packs"].items():
        lines.append("- **%s** by %s, %s (%s). Used for %s.%s" % (
            p["title"], p["authors"], p["licence"], p["url"], p["used_for"],
            " Attribution required." if p.get("attribution_required") else ""))
        short.append(p["credit"])
    if os.path.exists(AUDIO):
        audio = json.load(open(AUDIO, encoding="utf-8"))
        lines += ["", "## Sound and music (human-made)", ""]
        for key, p in audio["packs"].items():
            lines.append("- **%s** by %s, %s (%s). Used for %s.%s" % (
                p["title"], p["authors"], p["licence"], p["url"], p["used_for"],
                " Attribution required." if p.get("attribution_required") else ""))
            short.append(p["credit"])
    open(os.path.join(ROOT, "CREDITS.md"), "w").write("\n".join(lines) + "\n")
    json.dump({"Lines": short}, open(os.path.join(ROOT, "data", "credits.json"), "w"), indent=1)


def main():
    buttons()
    markers()
    hazards()
    skins()
    explosions()
    rocket()
    turret()
    gems()
    crosshair()
    muzzle()
    drone()
    laser()
    credits()
    print("third-party art written to", os.path.relpath(OUT, ROOT))


if __name__ == "__main__":
    main()
