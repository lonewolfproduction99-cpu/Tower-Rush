"""
Procedural buildings from the owner's material tiles (option 3: code-built structures, no AI-made art).

Writes data/generated_formations.json: text-grid formations (one character per 12 x 12 piece, the
material's tile is drawn there), grouped by zone. Each zone uses stronger materials and wider
buildings than the one before, and every building is adjusted until the shots needed to clear the
tower's lane (the bottom 7 rows) fit the zone's budget. tools/build_project.py turns them into
per-zone decks (RegionDecks) together with the owner's hand-drawn art formations.

The rules (materials, widths, heights, budgets, building types) are in ZONES below; the output is
deterministic (fixed seed), so a rebuild gives the same buildings.

Run: python3 tools/generate_buildings.py
"""

import json
import os
import random

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
DATA = json.load(open(os.path.join(ROOT, "data", "game_data.json"), encoding="utf-8"))
HP = {m["Char"]: m["HP"] for m in DATA["Materials"].values()}
LANE = 7  # rows the tower needs clear

# Material characters: G glass, W wood, # stone, L plaster, T plastic (1 shot); C concrete, B brick,
# U rubber, S sandbag (2); M metal, I girder (3); R reinforced, O core (6); X explosive, F fracture,
# V growth (1, special).
ZONES = [
    {"name": "Rocky Wasteland", "walls": "#WL", "weak": "GWLT", "roof": "W#", "frame": "", "count": 26,
     "width": (4, 7), "height": (6, 13), "budget": (12, 32),
     "types": {"house": 3, "shack": 3, "barricade": 2, "rubble": 3}},
    {"name": "Scrap Fields", "walls": "WLC#", "weak": "GWLT", "roof": "WMC", "frame": "M", "count": 26,
     "width": (5, 8), "height": (7, 15), "budget": (20, 42),
     "types": {"house": 3, "shack": 2, "barricade": 2, "rubble": 3}},
    {"name": "Crystal Badlands", "walls": "CBL", "weak": "GWL", "roof": "CMB", "frame": "IM", "count": 26,
     "width": (6, 10), "height": (9, 19), "budget": (30, 55),
     "types": {"house": 3, "tower": 3, "barricade": 1, "car": 2, "bunker": 2}},
    {"name": "Toxic Expanse", "walls": "BCS", "weak": "GWL", "roof": "CMB", "frame": "IM", "count": 26,
     "width": (7, 11), "height": (10, 22), "budget": (40, 68),
     "types": {"house": 2, "tower": 3, "car": 2, "bunker": 2, "vines": 3}},
    {"name": "Fracture Zone", "walls": "CBM", "weak": "GWL", "roof": "MCI", "frame": "IR", "count": 26,
     "width": (8, 13), "height": (12, 26), "budget": (50, 85),
     "types": {"house": 2, "tower": 4, "car": 1, "bunker": 2, "vines": 2}},
]


def lane_cost(rows):
    return sum(HP.get(ch, 0) for row in rows[-LANE:] for ch in row if ch != ".")


def blank(w, h, ch="."):
    return [[ch] * w for _ in range(h)]


def pick(rnd, s):
    return rnd.choice(s)


# ---------------------------------------------------------------- building types
def house(rnd, z, w, h):
    wall, roof = pick(rnd, z["walls"]), pick(rnd, z["roof"])
    g = blank(w, h, wall)
    roof_rows = rnd.randint(2, 3) if rnd.random() < 0.6 else 1
    for r in range(roof_rows):  # pitched (stepped) or flat roof
        inset = r if roof_rows > 1 else 0
        for c in range(w):
            g[r][c] = roof if inset <= c < w - inset else "."
        for c in range(w):
            if g[r][c] == "." and r == roof_rows - 1:
                g[r][c] = roof
    for r in range(roof_rows):  # trim the pitch from the top
        cut = roof_rows - 1 - r
        for c in range(w):
            if c < cut or c >= w - cut:
                g[r][c] = "."
    floor_h = 4
    for top in range(roof_rows, h - 1, floor_h):  # windows per storey
        for c in range(1, w - 1, 3):
            for rr in (top + 1, top + 2):
                for cc in (c, c + 1):
                    if rr < h and cc < w - 1:
                        g[rr][cc] = "G"
    door = rnd.randint(1, max(1, w - 3))  # door on the ground floor
    for rr in range(h - 3, h):
        for cc in (door, door + 1):
            if cc < w:
                g[rr][cc] = pick(rnd, "WT" if "T" in z["weak"] else "W")
    return g


def shack(rnd, z, w, h):
    h = min(h, 9)
    wall = pick(rnd, z["weak"].replace("G", "") or "W")
    g = blank(w, h, wall)
    for c in range(w):
        g[0][c] = pick(rnd, z["roof"])
    if w > 3:
        g[2][1] = g[2][2] = "G"
    if rnd.random() < 0.5:  # a broken corner
        g[0][w - 1] = "."
    return g


def tower(rnd, z, w, h):
    h = max(h, 14)
    g = house(rnd, z, w, h)
    if z["frame"]:  # frame columns on both sides, above the lane only for the toughest frame
        fr = pick(rnd, z["frame"])
        for r in range(1, h):
            for c in (0, w - 1):
                if fr != "R" or r < h - LANE:
                    g[r][c] = fr
    if "F" in z["weak"] or rnd.random() < 0.35:  # a fracture support at the front foot
        g[h - 1][0] = "F"
        g[h - 2][0] = "G"
    if "X" in z["weak"] and rnd.random() < 0.5:  # a gas bottle on an upper floor
        g[rnd.randint(2, max(2, h - LANE - 1))][rnd.randint(1, w - 2)] = "X"
    return g


def barricade(rnd, z, w, h):
    h = rnd.randint(3, 6)
    w = max(3, min(w, 6))
    mat = pick(rnd, "SWT" if "S" in z["walls"] or rnd.random() < 0.4 else "WT")
    g = blank(w, h, mat)
    for c in range(w):
        if rnd.random() < 0.4:
            g[0][c] = "."
    if rnd.random() < 0.5:
        g[h - 1][rnd.randrange(w)] = "U"
    return g


def bunker(rnd, z, w, h):
    h = rnd.randint(6, 9)
    g = blank(w, h, "S")
    for c in range(w):
        g[0][c] = pick(rnd, "CM")
        g[1][c] = "C" if c % 3 else "S"
    slit = h // 2
    for c in range(1, w - 1):
        g[slit][c] = "G" if c % 2 else "S"
    return g


def car(rnd, z, w, h):
    body = "M"
    g = [list("..MMMMM.."), list(".MGGMGGM."), list("MMMMMMMMM"), list(".UU...UU.")]
    g[2][8] = "X"  # the fuel tank: shoot it and the car goes up
    if rnd.random() < 0.5:
        g = [row[::-1] for row in g]
    return g


def rubble(rnd, z, w, h):
    h = rnd.randint(3, 6)
    g = blank(w, h, ".")
    for r in range(h):
        inset = min(max(0, (h - 1 - r) - rnd.randint(0, 1)), (w - 1) // 2)
        for c in range(inset, w - inset):
            g[r][c] = pick(rnd, z["walls"])
    for _ in range(max(1, w // 3)):
        r, c = rnd.randrange(h), rnd.randrange(w)
        if g[r][c] != ".":
            g[r][c] = pick(rnd, "TUM" if "M" in z["roof"] else "TW")
    return g


def vines(rnd, z, w, h):
    h = max(h, LANE + 3)
    g = blank(w, h, "V")
    for c in range(w):  # a brick crown with the core(s) on top, out of the lane
        g[0][c] = "B"
    for c in range(1, w - 1, 4):
        g[1][c] = "O"
    for r in range(2, h):
        if rnd.random() < 0.25:
            g[r][0] = "B"
    return g


BUILDERS = {"house": house, "shack": shack, "tower": tower, "barricade": barricade, "bunker": bunker, "car": car,
            "rubble": rubble, "vines": vines}


# ---------------------------------------------------------------- fitting a building to its zone's budget
def fit(rnd, z, g):
    """Keep the design; if its lane cost is outside the zone budget, try giving the whole ground floor (the lane
    rows) another wall material, as a real building would have. Designs that can't fit are rejected."""
    lo, hi = z["budget"]
    h, w = len(g), len(g[0])
    rows = ["".join(r) for r in g]
    if lo <= lane_cost(rows) <= hi:
        return rows
    lane_rows = range(max(0, h - LANE), h)
    counts = {}
    for r in lane_rows:
        for ch in g[r]:
            if ch not in ".GXFOV":
                counts[ch] = counts.get(ch, 0) + 1
    if not counts:
        return None
    main_wall = max(counts, key=counts.get)
    options = list(dict.fromkeys(z["walls"] + z["weak"].replace("G", "")))
    rnd.shuffle(options)
    for mat in options:
        trial = [row[:] for row in g]
        for r in lane_rows:
            trial[r] = [mat if ch == main_wall else ch for ch in trial[r]]
        rows = ["".join(r) for r in trial]
        if lo <= lane_cost(rows) <= hi:
            return rows
    return None


def main():
    rnd = random.Random(20261130)
    out = []
    for zi, z in enumerate(ZONES):
        made, tries = 0, 0
        types = [t for t, n in z["types"].items() for _ in range(n)]
        while made < z["count"] and tries < 20000:
            tries += 1
            kind = rnd.choice(types)
            w = rnd.randint(*z["width"])
            h = rnd.randint(*z["height"])
            g = BUILDERS[kind](rnd, z, w, h)
            if len({len(r) for r in g}) != 1:
                continue
            rows = fit(rnd, z, [list(r) for r in g])
            if not rows:
                continue
            out.append({"Name": "gen_z%d_%s_%02d" % (zi + 1, kind, made), "Rows": rows, "Region": zi, "Weight": 1,
                        "LaneShots": lane_cost(rows)})
            made += 1
        costs = [f["LaneShots"] for f in out if f["Region"] == zi]
        widths = [len(f["Rows"][0]) for f in out if f["Region"] == zi]
        print("zone %d %-17s %2d buildings, lane %d-%d shots, widths %d-%d" % (
            zi + 1, z["name"], len(costs), min(costs), max(costs), min(widths), max(widths)))
    with open(os.path.join(ROOT, "data", "generated_formations.json"), "w") as f:
        json.dump({"_about": "Written by tools/generate_buildings.py: do not edit by hand, edit the rules there.",
                   "Zones": [{"Name": z["name"], "Budget": z["budget"]} for z in ZONES], "Formations": out}, f, indent=1)


if __name__ == "__main__":
    main()
