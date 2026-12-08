"""
Writes game/TowerRush.json, the GDevelop 5 project, from data/game_data.json and game/assets/.

All game logic is native GDevelop events (no JavaScript blocks). They are split into external
events, one per system, linked from the "Game" scene in this order:

  RunManager -> ObstacleGenerator -> TowerController -> TurretController -> ProjectileSystem
  -> ObstacleGrid -> CloudController -> CameraAndHUD

Each system owns its own scene variables (listed in its first comment); other systems only read them.

The project file is the source of truth once you edit it in GDevelop. This script refuses to
overwrite a project changed in the editor since the last build (see game/.build_stamp.json);
use --force to throw such edits away.

Run: python3 tools/build_project.py [--force]
"""

import glob
import hashlib
import json
import os
import re
import sys
import uuid

from PIL import Image

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
GAME = os.path.join(ROOT, "game")
OUT = os.path.join(GAME, "TowerRush.json")
STAMP = os.path.join(GAME, ".build_stamp.json")
DATA = json.load(open(os.path.join(ROOT, "data", "game_data.json"), encoding="utf-8"))
_ART = os.path.join(ROOT, "data", "art_formations.json")
# Whole-object pixel art turned into formations by tools/import_formations.py.
ART_FORMATIONS = json.load(open(_ART, encoding="utf-8")) if os.path.exists(_ART) else []
_GEN = os.path.join(ROOT, "data", "generated_formations.json")
# Code-built buildings from the owner's material tiles (tools/generate_buildings.py), grouped by zone.
GEN = json.load(open(_GEN, encoding="utf-8")) if os.path.exists(_GEN) else {"Zones": [], "Formations": []}
GEN_FORMATIONS = [dict(f, Texture="") for f in GEN["Formations"]]
# Order in the game: test-only text grids, generated buildings, then the owner's hand-drawn art formations.
ALL_FORMATIONS = [dict(f, Texture="") for f in DATA["Formations"]] + GEN_FORMATIONS + ART_FORMATIONS
META = json.load(open(os.path.join(ROOT, "tools", "gd", "instructions.json")))
T = DATA["Tuning"]
MOUNT = DATA.get("TowerArt", {}).get("TurretMount", [30, 10])


def _tower_front():
    """Local x just past the frontmost drawn pixel of the tower (tracks included): the collision box ends there,
    so the tower stops before its tracks can cover the piece it is stuck on."""
    path = os.path.join(ROOT, "art", "tower", "tower_0.png")
    if not os.path.exists(path):
        return 52
    im = Image.open(path).convert("RGBA")
    xs = [x for y in range(16, im.height) for x in range(im.width) if im.getpixel((x, y))[3] > 0]
    return max(xs) + 1 if xs else 52


TOWER_FRONT_LOCAL = _tower_front()
FRONT = TOWER_FRONT_LOCAL - 30  # front edge of the collision box, relative to Tower.X() (the bottom-centre origin)
_ns = uuid.UUID("6c1d7b8e-2f0a-4e55-9a3b-1f4d2c7e9b10")


def uid(key):
    return str(uuid.uuid5(_ns, key))


# ======================================================================= EVENT HELPERS
def _instr(kind, name, params, inverted=False):
    """One condition/action. `params` are the visible parameters only; code-only ones are filled in
    from GDevelop's own metadata (tools/gd/instructions.json), which also catches typos."""
    meta = META.get(kind + ":" + name)
    if meta is None:
        raise KeyError("Unknown GDevelop %s: %s" % ("condition" if kind == "C" else "action", name))
    visible = [p for p in meta if not p["codeOnly"]]
    # Trailing optional code-only/visible params may be omitted; too many is always an error.
    if len(params) > len(visible):
        raise ValueError("%s %s takes %d parameters, got %d: %r" % (kind, name, len(visible), len(params), params))
    it = iter(params)
    full = []
    for p in meta:
        if p["codeOnly"]:
            full.append("")
        else:
            full.append(str(next(it, "")))
    return {"type": {"inverted": inverted, "value": name}, "parameters": full}


# ---- Playgama Bridge (tools/vendor/playgama-bridge, MIT): its functions are registered like GDevelop's own,
# so names and parameter counts are checked. Extension instructions take the scene first (code-only).
VENDOR_BRIDGE = os.path.join(ROOT, "tools", "vendor", "playgama-bridge", "PlaygamaBridge.json")
BRIDGE_EXT = json.load(open(VENDOR_BRIDGE, encoding="utf-8")) if os.path.exists(VENDOR_BRIDGE) else None
if BRIDGE_EXT:
    for _f in BRIDGE_EXT["eventsFunctions"]:
        _k = {"Action": "A", "Condition": "C"}.get(_f["functionType"])
        if _k:
            META[_k + ":PlaygamaBridge::" + _f["name"]] = [{"type": "currentScene", "codeOnly": True, "extra": ""}] + [
                {"type": _p["type"], "codeOnly": False, "extra": ""} for _p in _f.get("parameters", [])]


def BC(name, *params, inv=False):
    return _instr("C", "PlaygamaBridge::" + name, params, inv)


def BA(name, *params):
    return _instr("A", "PlaygamaBridge::" + name, params)


def C(name, *params, inv=False):
    return _instr("C", name, params, inv)


def A(name, *params):
    return _instr("A", name, params)


def ev(conds=(), acts=(), subs=()):
    return {"type": "BuiltinCommonInstructions::Standard", "conditions": list(conds), "actions": list(acts),
            "events": list(subs)}


def repeat(times, acts=(), subs=(), conds=()):
    return {"type": "BuiltinCommonInstructions::Repeat", "repeatExpression": times, "conditions": list(conds),
            "actions": list(acts), "events": list(subs)}


def foreach(obj, conds=(), acts=(), subs=()):
    return {"type": "BuiltinCommonInstructions::ForEach", "object": obj, "conditions": list(conds),
            "actions": list(acts), "events": list(subs)}


def group(name, events, color=(74, 112, 150)):
    return {"type": "BuiltinCommonInstructions::Group", "name": name, "source": "", "folded": False,
            "colorR": color[0], "colorG": color[1], "colorB": color[2], "creationTime": 0, "events": list(events)}


def comment(text):
    return {"type": "BuiltinCommonInstructions::Comment",
            "color": {"b": 109, "g": 230, "r": 255, "textB": 0, "textG": 0, "textR": 0}, "comment": text}


def link(target):
    return {"type": "BuiltinCommonInstructions::Link", "include": {"includeConfig": 0}, "target": target}


def q(s):
    """A string literal inside an expression."""
    return '"' + s + '"'


# Shorthands for common instructions -------------------------------------------------------------
def setv(name, op, value):            # scene/global variable (number)
    return A("SetNumberVariable", name, op, value)


def sets(name, value):                # scene variable (text)
    return A("SetStringVariable", name, "=", value)


def isv(name, op, value):
    return C("NumberVariable", name, op, value)


def iss(name, value):
    return C("StringVariable", name, "=", value)


def setov(obj, name, op, value):      # object variable (number)
    return A("SetNumberObjectVariable", obj, name, op, value)


def isov(obj, name, op, value):
    return C("NumberObjectVariable", obj, name, op, value)


def cmp(a, op, b):
    return C("BuiltinCommonInstructions::CompareNumbers", a, op, b)


def set_xy(obj, x, y):
    return A("SetXY", obj, "=", x, "=", y)


def set_text(obj, value):
    return A("TextContainerCapability::TextContainerBehavior::SetValue", obj, "Text", "=", value)


def set_opacity(obj, value):
    return A("OpacityCapability::OpacityBehavior::SetValue", obj, "Opacity", "=", value)


def set_anim(obj, name_expr):
    return A("AnimatableCapability::AnimatableBehavior::SetName", obj, "Animation", "=", name_expr)


def tune(key):
    return "GlobalVariable(Tuning.%s)" % key


V = "Variable(%s)".__mod__


# The owner's backgrounds (art/backgrounds/sky.png, ground.png) replace the placeholders.
# The owner's tower (art/tower/tower_0.png, tower_1.png, ... and turret.png) likewise.
# ... and the owner's material tiles (art/tiles/tile_<material>.png, 12 x 12).
for _f in glob.glob(os.path.join(ROOT, "art", "third_party_audio", "game", "*.mp3")):
    import shutil
    shutil.copyfile(_f, os.path.join(GAME, "assets", os.path.basename(_f)))


def _credits_text():
    path = os.path.join(ROOT, "data", "credits.json")
    lines = json.load(open(path))["Lines"] if os.path.exists(path) else []
    out = ["CREDITS", "", "Art: the owner (tower, tiles, sky, ground)."]
    for ln in lines:  # wrap to the panel width
        words, cur = ln.split(), ""
        for w in words:
            if len(cur) + len(w) + 1 > 54:
                out.append(cur); cur = "  " + w
            else:
                cur = (cur + " " + w).strip() if cur else w
        out.append(cur)
    out += ["", "Full list with links: CREDITS.md", "", "Tap anywhere to close"]
    return "\n".join(out)


CREDITS_TEXT = _credits_text()

# Human-made third-party art (art/third_party/game/, made by tools/import_third_party.py) replaces placeholders;
# the owner's own art below is copied last, so it always wins.
for _f in (glob.glob(os.path.join(ROOT, "art", "third_party", "game", "*.png"))
           + glob.glob(os.path.join(ROOT, "art", "backgrounds", "*.png")) + glob.glob(os.path.join(ROOT, "art", "ui", "*.png")) + glob.glob(os.path.join(ROOT, "art", "tower", "*.png"))
           + glob.glob(os.path.join(ROOT, "art", "tiles", "tile_*.png"))):
    import shutil
    shutil.copyfile(_f, os.path.join(GAME, "assets", os.path.basename(_f)))


# The owner's effect art (art/effects/): single pictures are copied as they are; sheets are cut into frames
# <base>_0.png, <base>_1.png ... (frame width below; the height is the sheet's).
OWNER_SHEETS = {"ram_sheet.png": ("power_ram", 16), "drill_sheet.png": ("power_drill", 14),
                "bullet_sheet.png": ("bullet", 16), "debris_sheet.png": ("debris", 6),
                "saw_sheet.png": ("power_saw", 84), "cloud_sheet.png": ("cloud", 300)}
for _f in glob.glob(os.path.join(ROOT, "art", "effects", "*.png")):
    _n = os.path.basename(_f)
    if _n in OWNER_SHEETS:
        _base, _w = OWNER_SHEETS[_n]
        _im = Image.open(_f).convert("RGBA")
        for _old in glob.glob(os.path.join(GAME, "assets", _base + "_*.png")):
            os.remove(_old)  # older frames (placeholders) must not mix with the owner's
        for _i in range(_im.width // _w):
            _im.crop((_i * _w, 0, _i * _w + _w, _im.height)).save(os.path.join(GAME, "assets", "%s_%d.png" % (_base, _i)))
        for _single in (_base + ".png",):  # the placeholder single picture is no longer used
            if os.path.exists(os.path.join(GAME, "assets", _single)):
                os.remove(os.path.join(GAME, "assets", _single))
    else:
        import shutil
        shutil.copyfile(_f, os.path.join(GAME, "assets", _n))


def _tile_colours():
    """Each material's debris colour = the main colour of its tile picture (the owner's tiles), so broken
    chips match what broke. Debris art is light grey/white, and the game multiplies it by this colour."""
    for m in DATA["Materials"].values():
        path = os.path.join(GAME, "assets", m.get("Tile", ""))
        if not m.get("Tile") or not os.path.exists(path):
            continue
        im = Image.open(path).convert("RGBA")
        groups = {}  # similar shades grouped (so a brick's several reds count together against its mortar)
        for y in range(im.height):
            for x in range(im.width):
                p = im.getpixel((x, y))
                if p[3] > 0:
                    groups.setdefault(tuple(c // 48 for c in p[:3]), []).append(p[:3])
        import colorsys
        hues = {}  # coloured pixels grouped by hue: a brick's light and dark reds count together
        for pixels in groups.values():
            for p in pixels:
                h, sat, v = colorsys.rgb_to_hsv(*(c / 255 for c in p))
                if sat > 0.25 and v > 0.15:
                    hues.setdefault(int(h * 12) % 12, []).append(p)
        n_px = sum(len(g) for g in groups.values())
        if hues and max(len(g) for g in hues.values()) >= 0.3 * n_px:
            g = max(hues.values(), key=len)  # a coloured material: its main hue
            m["DebrisColor"] = ";".join(str(sum(p[i] for p in g) // len(g)) for i in range(3))
        elif groups:  # a grey/plain material: the average of its biggest group of shades
            g = max(groups.values(), key=len)
            m["DebrisColor"] = ";".join(str(sum(p[i] for p in g) // len(g)) for i in range(3))


_tile_colours()
DEBRIS_SCALE = 0.5  # the owner's chips drawn 6 x 8, shown at half size


# Owner UI pieces that the build prepares: the warning strip is stacked down the screen height (so the sprite can
# still fade), the XP bar frame is shown at 2x (its slot is 2 px tall at 1x).
_ui = os.path.join(ROOT, "art", "ui")
if os.path.exists(os.path.join(_ui, "warning_strip.png")):
    _t = Image.open(os.path.join(_ui, "warning_strip.png")).convert("RGBA")
    _w = Image.new("RGBA", (_t.width, 960))
    for _y in range(0, 960, _t.height):
        _w.alpha_composite(_t, (0, _y))
    _w.save(os.path.join(GAME, "assets", "warning_edge.png"))
    os.remove(os.path.join(GAME, "assets", "warning_strip.png"))
XP_OWNER = os.path.exists(os.path.join(_ui, "xp_back.png"))
if XP_OWNER:
    _t = Image.open(os.path.join(_ui, "xp_back.png")).convert("RGBA")
    _t.resize((_t.width * 2, _t.height * 2), Image.NEAREST).save(os.path.join(GAME, "assets", "xp_back_2x.png"))
    os.remove(os.path.join(GAME, "assets", "xp_back.png"))
for _f in ("power_frame.png",):  # used by tools/import_third_party.py to build the power buttons, not by the game
    if os.path.exists(os.path.join(GAME, "assets", _f)):
        os.remove(os.path.join(GAME, "assets", _f))
# The XP bar: the frame and where the fill sits inside its slot (2x of the owner's 24 x 12: slot at 5..18, 5..6).
XP_X, XP_Y, XP_W, XP_H = 18, 136, 504, (24 if XP_OWNER else 10)
XP_FILL = (XP_X + 10, XP_Y + 10, XP_W - 20, 4) if XP_OWNER else (XP_X, XP_Y, XP_W, 10)


def img_size(name):
    """Size of an image in game/assets (backgrounds adapt to whatever size the owner draws)."""
    return Image.open(os.path.join(GAME, "assets", name)).size


def anim(base, ext="png"):
    """The frames base_0.png, base_1.png ... if the art has them (third-party animations), else [base.png]."""
    fs = []
    while os.path.exists(os.path.join(GAME, "assets", "%s_%d.%s" % (base, len(fs), ext))):
        fs.append("%s_%d.%s" % (base, len(fs), ext))
    return fs or ["%s.%s" % (base, ext)]


def centre(name):
    w, h = img_size(name)
    return (w // 2, h // 2)


BLAST_LIFE = 0.48   # seconds an explosion shows (its animation is spread over this)
SPARK_LIFE = 0.12   # a bullet's hit puff
# The turret rotates around its pivot; the placeholder (44 x 16) has a round mount at (8, 8), the human-made
# barrel (mishonis, 36 x 7) pivots at its breech. Either way the muzzle is 34 px from the pivot.
TURRET_PIVOT = (8, 8) if img_size("turret.png") == (44, 16) else (1, img_size("turret.png")[1] // 2)
DRONE_W, DRONE_H = img_size(anim("power_drone")[0])


def _bullet_tip():
    """The bullet's origin is its tip: the right-most drawn pixel, at the middle of the drawn rows."""
    im = Image.open(os.path.join(GAME, "assets", anim("bullet")[0])).convert("RGBA")
    x0, y0, x1, y1 = im.getbbox()
    return (x1 - 1, (y0 + y1) // 2)


BULLET_TIP = _bullet_tip()

def _cloud_front():
    """The gas front (the deadly right edge) = the right-most drawn pixel over all cloud frames; the owner's cloud
    is drawn at half size (300 x 480) and shown at 2x."""
    xs = [Image.open(os.path.join(GAME, "assets", f)).convert("RGBA").getbbox()[2] for f in anim("cloud")]
    return (max(xs), 0)


CLOUD_ORIGIN = _cloud_front()


def _fills():
    """Images made from the owner's art so any screen shape is filled: the sky with mirrored copies on each side
    (seamless when repeated), its top rows (above it), the ground's bottom rows (below it) and the gas cloud's
    left-most column (the endless gas behind its front)."""
    a = os.path.join(GAME, "assets")
    sky = Image.open(os.path.join(a, "sky.png")).convert("RGBA")
    if sky.size != (540, 960):
        sky = sky.resize((540, 960), Image.NEAREST)
    wide = Image.new("RGBA", (1080, 960))
    wide.paste(sky, (0, 0))
    wide.paste(sky.transpose(Image.FLIP_LEFT_RIGHT), (540, 0))
    wide.save(os.path.join(a, "sky_wide.png"))
    wide.crop((0, 0, 1080, 4)).save(os.path.join(a, "sky_top.png"))
    os.remove(os.path.join(a, "sky.png"))  # only the wide version is used
    ground = Image.open(os.path.join(a, "ground.png")).convert("RGBA")
    ground.crop((0, ground.height - 4, ground.width, ground.height)).save(os.path.join(a, "ground_fill.png"))
    cloud = Image.open(os.path.join(a, anim("cloud")[0])).convert("RGBA")
    col = cloud.crop((0, 0, 1, cloud.height)).resize((4, cloud.height * CLOUD_SCALE), Image.NEAREST)
    col.save(os.path.join(a, "gas_fill.png"))

CLOUD_SCALE = 2 if img_size(anim("cloud")[0])[1] <= 480 else 1
_fills()

GROUND_W, GROUND_H = img_size("ground.png")
DT = V("Dt")
CAM_X = 'CameraX("", 0)'
# The game keeps its 540 x 960 design fully visible and fills any screen (resolution mode scaleOuter): a wider
# window shows more world to the sides, a taller one more above and below. These are the real half sizes.
# Half the VISIBLE width / height in world pixels. Zoom (CameraAndHUD) is 1 on portrait screens and
# Tuning.LandscapeZoom on wide ones (desktop), where every layer is zoomed in so the game is bigger.
HALF_W = "(SceneWindowWidth() / 2 / Variable(Zoom))"
HALF_H = "(SceneWindowHeight() / 2 / Variable(Zoom))"
# The world and sky camera's centre Y: 480 at zoom 1; zoomed in, it moves down so the ground stays at the bottom.
WORLD_CY = "(480 + SceneWindowHeight() / 2 - %s)" % HALF_H
GROUND = tune("GroundY")


# Saved values: key in the platform storage -> the variable that holds it in a run (owned by that system).
SHOP = DATA.get("Shop", {}).get("Boosters", [])
SAVE_KEYS = [("best", "BestDistance"), ("gems", "TotalGems"), ("aim", "AimOffset"), ("muted", "Muted"), ("tutorial", "TutorialDone"), ("boosted", "BoostTaught"), ("hazards", "HazardTaught"),
             ("m1", "M1"), ("m2", "M2"), ("m3", "M3"), ("mt1", "MT1"), ("mt2", "MT2"), ("mt3", "MT3"),
             ("skin", "Skin")] + [("sk_" + sk["Key"].lower(), "SkinOwned_" + sk["Key"]) for sk in DATA["Skins"][1:]] + [
    ("b_" + b["Key"].lower(), "Boost_" + b["Key"]) for b in SHOP]


def streq(expr, text):
    return C("BuiltinCommonInstructions::CompareStrings", expr, "=", q(text))


def saved(key):
    return "GlobalVariable(Save.%s)" % key


def restore(key, var, default=None):
    """Copy a loaded value into the system's own variable, once per scene, as soon as the save is loaded."""
    acts = [setv(var, "=", saved(key)), setv("Restored_" + var, "=", "1")]
    return ev([isv("SaveLoaded", "=", "1"), isv("Restored_" + var, "=", "0")], acts)


def platform_bridge():
    keys_get = [BA("AppendStorageDataGetRequest", q(k)) for k, _ in SAVE_KEYS]
    keys_set = [BA("AppendStorageDataSetRequest", q(k), "ToString(%s)" % V(v)) for k, v in SAVE_KEYS]
    changed = [ev([cmp(V(v), "!=", saved(k))], [setv("SaveDirty", "=", "1")]) for k, v in SAVE_KEYS]
    loaded = [ev([BC("HasStorageData", q(k))], [setv("Save.%s" % k, "=", 'ToNumber(PlaygamaBridge::StorageData("%s"))' % k)])
              for k, _ in SAVE_KEYS]
    return [
        comment("PLATFORM BRIDGE - owns: the global variables SaveLoaded, SaveAsked, BridgeOff, GameReadySent and Save "
                "(the loaded/last saved values), and the scene variables BootTime, SaveSync, SaveDirty, PlatformMuted, "
                "PlatformPaused, TouchDevice, LevelStartSent, LevelFailSent, RewardedOK, InterstitialOK, LeaderType, "
                "ReviveAsked, DoubleAsked, RevivesGranted, DoublesGranted, RewardEnds, RewardedClosed, LateReward, InterAsked, InterTimer, RestartGo, "
                "ScoreSent, LeaderOpen, LeaderLines, LeaderRow, LeaderName and the LeaderUI objects.\n"
                "Ads: rewarded ads only when the player asks (ReviveWanted by RunManager, DoubleWanted by GemSystem) "
                "and the reward only on 'rewarded'; an interstitial when the player restarts (RestartWanted), then "
                "RestartGo. Leaderboard: the run's distance at game over; TOP RUNS where the platform allows.\n"
                "Everything the platform (Playgama Bridge: Playgama, CrazyGames, ...) needs: the save is read once "
                "per session through the Bridge storage, before the run starts (RunManager waits in State Boot); "
                "each system copies its own value from Save when SaveLoaded is 1. Afterwards the save is written in "
                "one request whenever one of those values changes (never every frame). Platform mute and pause "
                "are followed (PlatformMuted, PlatformPaused). game_ready is sent once, when the first run "
                "starts. With Tuning.SaveProgress = 0 (playtest) nothing is read or written."),
        ev([], [setv("BootTime", "+", "TimeDelta()")]),
        group("Load the save once per session", [
            ev([isv("SaveLoaded", "=", "0"), isv("SaveAsked", "=", "0"), BC("IsInitialized")],
               [setv("SaveAsked", "=", "1")], [
                ev([cmp(tune("SaveProgress"), "=", "1")], keys_get + [BA("SendStorageDataGetRequest")]),
                ev([cmp(tune("SaveProgress"), "=", "0")], [setv("SaveLoaded", "=", "1")]),
            ]),
            ev([BC("OnStorageDataGetRequestCompleted"), isv("SaveLoaded", "=", "0")], [setv("SaveLoaded", "=", "1")], loaded),
            comment("If the Bridge never answers (no platform, a blocked script), play on without saving."),
            ev([isv("SaveLoaded", "=", "0"), isv("BootTime", ">", "5")], [setv("SaveLoaded", "=", "1"), setv("BridgeOff", "=", "1")]),
        ]),
        group("Save when a saved value changes", [
            comment("Systems copy their value on the frame SaveLoaded is seen; comparing starts the frame after."),
            ev([isv("SaveLoaded", "=", "1")], [setv("SaveSync", "+", "1")]),
            ev([isv("SaveSync", ">=", "3"), isv("BridgeOff", "=", "0"), cmp(tune("SaveProgress"), "=", "1"),
                BC("IsInitialized")], [setv("SaveDirty", "=", "0")], changed + [
                ev([isv("SaveDirty", "=", "1")], [setv("Save.%s" % k, "=", V(v)) for k, v in SAVE_KEYS] + keys_set
                   + [BA("SendStorageDataSetRequest"), setv("SaveWrites", "+", "1")]),
            ]),
        ]),
        group("Platform sound and pause (ads, hidden tabs, the platform's mute)", [
            ev([BC("IsInitialized"), isv("AudioStateRead", "=", "0")], [setv("AudioStateRead", "=", "1"), setv("PlatformMuted", "=", "0")], [
                ev([BC("PlatformIsAudioEnabled", inv=True)], [setv("PlatformMuted", "=", "1")]),
                ev([BC("PlatformIsPaused")], [setv("PlatformPaused", "=", "1")]),
            ]),
            ev([BC("PlatformOnAudioStateChanged")], [setv("PlatformMuted", "=", "0")], [
                ev([BC("PlatformIsAudioEnabled", inv=True)], [setv("PlatformMuted", "=", "1")]),
            ]),
            ev([BC("PlatformOnPauseStateChanged")], [setv("PlatformPaused", "=", "0")], [
                ev([BC("PlatformIsPaused")], [setv("PlatformPaused", "=", "1")]),
            ]),
        ]),
        group("Touch or desktop device (hints, the AIM button)", [
            ev([C("SystemInfo::IsMobile")], [setv("TouchDevice", "=", "1")]),
            ev([BC("IsInitialized")], [setv("TouchDevice", "=", "0")], [
                ev([BC("IsMobile")], [setv("TouchDevice", "=", "1")]),
                ev([BC("IsTablet")], [setv("TouchDevice", "=", "1")]),
            ]),
        ]),
        group("What the platform offers (ads, leaderboard)", [
            ev([], [setv("RewardedOK", "=", "0"), setv("InterstitialOK", "=", "0")]),
            ev([BC("IsInitialized"), isv("BridgeOff", "=", "0"), cmp(tune("AdsEnabled"), "=", "1")], [], [
                ev([BC("IsRewardedSupported")], [setv("RewardedOK", "=", "1")]),
                ev([BC("IsInterstitialSupported")], [setv("InterstitialOK", "=", "1")]),
            ]),
            ev([BC("IsInitialized")], [sets("LeaderType", "PlaygamaBridge::LeaderboardsType()")]),
        ]),
        group("Rewarded ads (the player asks: revive, x2 gems); the reward only when watched to the end", [
            ev([cmp(V("ReviveWanted"), ">", V("ReviveAsked")), isv("RewardedOK", "=", "1")],
               [setv("ReviveAsked", "=", V("ReviveWanted")), BA("ShowRewarded", q("revive"))]),
            ev([cmp(V("DoubleWanted"), ">", V("DoubleAsked")), isv("RewardedOK", "=", "1")],
               [setv("DoubleAsked", "=", V("DoubleWanted")), BA("ShowRewarded", q("double_gems"))]),
            ev([BC("OnRewardedRewarded")], [], [
                ev([streq("PlaygamaBridge::RewardedPlacement()", "revive")], [setv("RevivesGranted", "+", "1")]),
                ev([streq("PlaygamaBridge::RewardedPlacement()", "double_gems")], [setv("DoublesGranted", "+", "1")]),
            ]),
            ev([BC("OnRewardedClosed")], [setv("RewardEnds", "+", "1"), setv("RewardedClosed", "=", "1")]),
            ev([BC("OnRewardedFailed")], [setv("RewardEnds", "+", "1"), setv("RewardedClosed", "=", "1")]),
            ev([BC("OnRewardedOpened")], [setv("RewardedClosed", "=", "0"), setv("LateReward", "=", "0")]),
            comment("Some ad networks send 'rewarded' after 'closed'. The Bridge pauses and mutes the game while the "
                    "rewarded state is 'opened' or 'rewarded', so such a late reward would leave the game paused for good "
                    "(a frozen tower after a revive). After a late reward, that pause and mute are ignored until the next ad."),
            ev([BC("OnRewardedRewarded"), isv("RewardedClosed", "=", "1")], [setv("LateReward", "=", "1")]),
            ev([BC("OnInterstitialStateChanged"), streq("PlaygamaBridge::InterstitialState()", "opened")], [setv("LateReward", "=", "0")]),
            ev([isv("LateReward", "=", "1")], [setv("PlatformPaused", "=", "0"), setv("PlatformMuted", "=", "0")]),
        ]),
        group("Interstitial on restart (the Bridge decides how often; a skipped call fails at once)", [
            ev([isv("RestartWanted", "=", "1"), isv("InterAsked", "=", "0")], [setv("InterAsked", "=", "1"), setv("InterTimer", "=", "0")], [
                ev([isv("InterstitialOK", "=", "1")], [BA("ShowInterstitial", q("game_over"))]),
                ev([isv("InterstitialOK", "=", "0")], [setv("RestartGo", "=", "1")]),
            ]),
            ev([isv("InterAsked", "=", "1")], [setv("InterTimer", "+", "TimeDelta()")]),
            ev([isv("InterAsked", "=", "1"), BC("OnInterstitialStateChanged")], [], [
                ev([streq("PlaygamaBridge::InterstitialState()", "closed")], [setv("RestartGo", "=", "1")]),
                ev([streq("PlaygamaBridge::InterstitialState()", "failed")], [setv("RestartGo", "=", "1")]),
            ]),
            comment("No answer at all (nothing opened within 1.5 s), or an ad that never closes: restart anyway."),
            ev([isv("InterAsked", "=", "1"), isv("InterTimer", ">", "1.5"), C("BuiltinCommonInstructions::CompareStrings", "PlaygamaBridge::InterstitialState()", "!=", q("opened"))], [setv("RestartGo", "=", "1")]),
            ev([isv("InterAsked", "=", "1"), isv("InterTimer", ">", "60")], [setv("RestartGo", "=", "1")]),
        ]),
        group("Leaderboard (best distance): score at game over; TOP RUNS shows it where the platform allows", [
            ev([iss("State", q("Over")), isv("ScoreSent", "=", "0"), BC("IsInitialized"), BC("LeaderboardsTypeNotAvailable", inv=True),
                cmp("floor(%s)" % V("Distance"), ">=", "1")],
               [setv("ScoreSent", "=", "1"), BA("LeaderboardsSetScore", q(DATA.get("Platform", {}).get("Leaderboard", "best_distance")),
                                              "floor(%s)" % V("Distance"))]),
            ev([iss("State", q("Over"))], [A("Hide", "LeaderButton"), A("Hide", "LeaderTitle")], [
                ev([streq("PlaygamaBridge::LeaderboardsType()", "in_game")], [A("Show", "LeaderButton"), A("Show", "LeaderTitle")]),
                ev([streq("PlaygamaBridge::LeaderboardsType()", "native_popup")], [A("Show", "LeaderButton"), A("Show", "LeaderTitle")]),
            ]),
            ev([iss("State", q("Over")), isv("LeaderOpen", "=", "0"), isv("GarageOpen", "=", "0"), isv("MenuOpen", "=", "0"), isv("CreditsOpen", "=", "0"), isv("OverTime", ">", "0.5"),
                C("MouseButtonFromTextReleased", q("Left")), C("IsCursorOnObject", "LeaderButton"), C("Visible", "LeaderButton")], [], [
                ev([streq("PlaygamaBridge::LeaderboardsType()", "native_popup")],
                   [BA("LeaderboardsShowNativePopup", q(DATA.get("Platform", {}).get("Leaderboard", "best_distance")))]),
                ev([streq("PlaygamaBridge::LeaderboardsType()", "in_game")],
                   [setv("LeaderOpen", "=", "2"), A("Show", "LeaderUI"), set_text("LeaderText", q("TOP RUNS\n\nLoading...")),
                    BA("LeaderboardsGetEntries", q(DATA.get("Platform", {}).get("Leaderboard", "best_distance")))]),
            ]),
            ev([BC("OnLeaderboardsGetEntriesCompleted")], [sets("LeaderLines", q("TOP RUNS\n")), setv("LeaderRow", "=", "0")], [
                ev([BC("IsLastActionCompletedSuccessfully")], [], [
                    comment("Guests on the Playgama-hosted leaderboard may have no name: shown as Guest."),
                    repeat("min(10, PlaygamaBridge::LeaderboardEntriesCount())", [
                        sets("LeaderName", "PlaygamaBridge::LeaderboardEntryName(Variable(LeaderRow))")], [
                        ev([streq("VariableString(LeaderName)", "")], [sets("LeaderName", q("Guest"))]),
                        ev([], [
                            A("SetStringVariable", "LeaderLines", "+", '"\n" + PlaygamaBridge::LeaderboardEntryRank(Variable(LeaderRow)) + ".  " + '
                              'VariableString(LeaderName) + "   " + PlaygamaBridge::LeaderboardEntryScore(Variable(LeaderRow)) + " m"'),
                            setv("LeaderRow", "+", "1")]),
                    ]),
                    ev([isv("LeaderRow", "=", "0")], [A("SetStringVariable", "LeaderLines", "+", q("\nNo runs yet: be the first!"))]),
                ]),
                ev([BC("IsLastActionCompletedSuccessfully", inv=True)], [A("SetStringVariable", "LeaderLines", "+", q("\nThe leaderboard is not available right now."))]),
                ev([], [A("SetStringVariable", "LeaderLines", "+", q("\n\nTap anywhere to close")), set_text("LeaderText", "VariableString(LeaderLines)")]),
            ]),
            ev([isv("LeaderOpen", "=", "1"), C("MouseButtonFromTextReleased", q("Left"))], [setv("LeaderOpen", "=", "3"), A("Hide", "LeaderUI")]),
            ev([isv("LeaderOpen", "=", "2")], [setv("LeaderOpen", "=", "1")]),
            ev([isv("LeaderOpen", "=", "3")], [setv("LeaderOpen", "=", "0")]),
        ]),
        group("Messages to the platform", [
            ev([iss("State", q("Ready")), isv("GameReadySent", "=", "0"), BC("IsInitialized")],
               [BA("SendMessage", q("GAME_READY")), setv("GameReadySent", "=", "1")]),
            ev([iss("State", q("Run")), isv("LevelStartSent", "=", "0"), BC("IsInitialized")],
               [BA("SendMessage", q("LEVEL_STARTED")), setv("LevelStartSent", "=", "1")]),
            ev([iss("State", q("Over")), isv("LevelFailSent", "=", "0"), BC("IsInitialized")],
               [BA("SendMessage", q("LEVEL_FAILED")), setv("LevelFailSent", "=", "1")]),
        ]),
    ]


# ======================================================================= THE SYSTEMS
def run_manager():
    return [
        comment("RUN MANAGER - owns: State (\"Run\" / \"Over\"), Dt, StartX, Distance, BestDistance, NewBest, "
                "OverTime, DownTime, ReviveTry, ReviveWait, ReviveEndWait, Revived, RevivePush, ReviveBlast.\nStarts the run, ends it (GameOver is requested by CloudController through State), "
                "saves the best distance (storage \"TowerRush\") and restarts the scene."),
        group("Start of the run", [
            comment("The run waits in State Boot until the save is loaded (PlatformBridge), then starts."),
            ev([C("SceneJustBegins")], [
                sets("State", q("Boot")),
                setv("StartX", "=", "Tower.X()"),
                setv("Distance", "=", "0"),
                A("Hide", "GameOverUI"),
                A("Hide", "DownUI"), A("Hide", "ShopUI"), A("Hide", "LeaderUI"), A("Hide", "LeaderButton"), A("Hide", "LeaderTitle"),
                A("Hide", "DoubleButton"), A("Hide", "DoubleText"), A("Hide", "RerollButton"), A("Hide", "RerollText"),
                A("Hide", "MuzzleFlash"),
            ]),
            restore("best", "BestDistance"),
            comment("Then it waits on screen (State Ready, nothing moves) until the first press in the play area: "
                    "the player sees the road, the Bridge's loading screen has gone, and that press starts firing."),
            ev([iss("State", q("Boot")), isv("SaveLoaded", "=", "1")], [sets("State", q("Ready"))]),
            ev([iss("State", q("Ready")), isv("InfoOpen", "=", "0"), C("HasAnyTouchOrMouseStarted"), cmp('CursorY("UI", 0)', ">", "96 + Variable(UiTop)"),
                cmp('CursorY("UI", 0)', "<", tune("ButtonStripY") + " + Variable(UiBottom)")], [sets("State", q("Run"))]),
        ]),
        group("Frame time", [
            comment("Dt is the frame time, capped so a slow frame can never make the tower or a bullet skip "
                    "through a cell. Every system moves things with Dt, never with a fixed step per frame."),
            ev([], [setv("Dt", "=", "min(TimeDelta(), %s)" % tune("MaxFrameTime"))]),
            comment("A level-up choice pauses the run: nothing moves while Paused (LevelSystem) is 1."),
            ev([isv("Paused", "=", "1")], [setv("Dt", "=", "0")]),
            comment("The INFO panel (InfoSystem) pauses the run too."),
            ev([isv("InfoOpen", ">", "0")], [setv("Dt", "=", "0")]),
            comment("A short hit-stop on big blasts (ComboSystem's HitStop)."),
            ev([isv("HitStop", ">", "0")], [setv("Dt", "=", "0")]),
            comment("Nothing moves while booting or while the platform pauses the game (an ad, a hidden tab)."),
            ev([iss("State", q("Boot"))], [setv("Dt", "=", "0")]),
            ev([iss("State", q("Down"))], [setv("Dt", "=", "0")]),
            ev([iss("State", q("Ready"))], [setv("Dt", "=", "0")]),
            ev([isv("PlatformPaused", "=", "1")], [setv("Dt", "=", "0")]),
        ]),
        group("Distance (only forward progress counts)", [
            ev([iss("State", q("Run")),
                cmp("(Tower.X() - Variable(StartX)) / %s" % tune("PixelsPerMeter"), ">", V("Distance"))],
               [setv("Distance", "=", "(Tower.X() - Variable(StartX)) / %s" % tune("PixelsPerMeter"))]),
        ]),
        group("Caught by the gas: offer a revive (a rewarded ad, once per run) where the platform has them", [
            ev([iss("State", q("Dying")), isv("RewardedOK", "=", "1"), isv("Revived", "=", "0")],
               [sets("State", q("Down")), setv("DownTime", "=", "0"), setv("ReviveTry", "=", "0"), A("Show", "DownUI")]),
            ev([iss("State", q("Dying"))], [sets("State", q("Lost"))]),
            ev([iss("State", q("Down"))], [setv("DownTime", "+", "TimeDelta()")]),
            comment("ReviveWait: the time waited for the ad's answer, but never while an ad is on screen or the platform "
                    "pauses the game (a 30 s ad with its loading must not end the run under the ad)."),
            ev([iss("State", q("Down")), isv("ReviveTry", "=", "1"), isv("PlatformPaused", "=", "0"),
                C("BuiltinCommonInstructions::CompareStrings", "PlaygamaBridge::RewardedState()", "!=", q("opened"))],
               [setv("ReviveWait", "+", "TimeDelta()")]),
            ev([iss("State", q("Down")), isv("DownTime", ">", "0.5"), isv("ReviveTry", "=", "0"),
                C("MouseButtonFromTextReleased", q("Left")), C("IsCursorOnObject", "ReviveButton")],
               [setv("ReviveTry", "=", "1"), setv("ReviveWanted", "+", "1"), setv("RewardEndsAtAsk", "=", V("RewardEnds")),
                set_text("ReviveText", q("LOADING AD..."))]),
            ev([iss("State", q("Down")), isv("DownTime", ">", "0.5"), isv("ReviveTry", "=", "0"),
                C("MouseButtonFromTextReleased", q("Left")), C("IsCursorOnObject", "GiveUpButton")],
               [sets("State", q("Lost")), A("Hide", "DownUI")]),
            comment("Watched to the end: the gas is blown back, the pieces around the tower are cleared (ReviveBlast, "
                    "done by PowerUps) so it can drive on, and the run goes on. Only from the revive screen: a reward "
                    "can never bring a finished run back under the game-over menu."),
            ev([cmp(V("RevivesGranted"), ">", V("RevivesApplied"))], [setv("RevivesApplied", "=", V("RevivesGranted"))], [
                ev([iss("State", q("Down"))],
                   [setv("Revived", "=", "1"),
                    setv("RevivePush", "+", "%s * %s" % (tune("RevivePushM"), tune("PixelsPerMeter"))),
                    setv("ReviveBlast", "+", "1"),
                    sets("State", q("Run")), A("Hide", "DownUI")]),
            ]),
            comment("The ad closed or failed without a reward: the run ends, after Tuning.ReviveLateWait s for a late reward "
                    "(some ad networks send it after 'closed'); paused time does not count."),
            ev([iss("State", q("Down")), isv("ReviveTry", "=", "1"), cmp(V("RewardEnds"), ">", V("RewardEndsAtAsk")),
                isv("PlatformPaused", "=", "0")],
               [setv("ReviveEndWait", "+", "TimeDelta()")], [
                ev([cmp(V("ReviveEndWait"), ">", tune("ReviveLateWait"))], [sets("State", q("Lost")), A("Hide", "DownUI")]),
            ]),
            comment("No answer at all from the platform (no ad opened, nothing closed): give up after 15 s of waiting."),
            ev([iss("State", q("Down")), isv("ReviveTry", "=", "1"), isv("ReviveWait", ">", "15")],
               [sets("State", q("Lost")), A("Hide", "DownUI")]),
        ]),
        group("Game over", [
            ev([iss("State", q("Lost"))], [
                sets("State", q("Over")),
                setv("OverTime", "=", "0"),
                A("Show", "GameOverUI"),
                A("Hide", "MuzzleFlash"),
                A("Hide", "Crosshair"),
                A("AnimatableCapability::AnimatableBehavior::PauseAnimation", "Tower", "Animation"),
                set_text("ResultText", '"DISTANCE  " + ToString(floor(Variable(Distance))) + " m"'),
            ], [
                ev([cmp("floor(%s)" % V("Distance"), ">", V("BestDistance"))], [
                    setv("BestDistance", "=", "floor(Variable(Distance))"),
                    set_text("BestResultText", '"NEW BEST!"'),
                ]),
                ev([cmp("floor(%s)" % V("Distance"), "<=", V("BestDistance"))], [
                    set_text("BestResultText", '"BEST  " + ToString(Variable(BestDistance)) + " m"'),
                ]),
            ]),
            ev([iss("State", q("Over"))], [setv("OverTime", "+", DT)]),
        ]),
        group("Restart", [
            comment("Restart reloads the scene, which resets every run variable and object. The short delay "
                    "stops the finger that was firing when the cloud hit from pressing Restart by accident."),
            comment("Restart asks PlatformBridge for an interstitial first (RestartWanted); it answers with RestartGo."),
            ev([iss("State", q("Over")), isv("OverTime", ">", "0.5"), isv("CreditsOpen", "=", "0"), isv("MenuOpen", "=", "0"),
                isv("LeaderOpen", "=", "0"), isv("GarageOpen", "=", "0"), C("MouseButtonFromTextReleased", q("Left")), C("IsCursorOnObject", "RestartButton")],
               [setv("RestartWanted", "=", "1")]),
            ev([iss("State", q("Over")), isv("OverTime", ">", "0.5"), isv("MenuOpen", "=", "0"), C("KeyFromTextJustPressed", q("r"))],
               [setv("RestartWanted", "=", "1")]),
            ev([iss("State", q("Over")), isv("OverTime", ">", "0.5"), isv("MenuOpen", "=", "0"), C("KeyFromTextJustPressed", q("Space"))],
               [setv("RestartWanted", "=", "1")]),
            ev([isv("RestartWanted", "=", "1")], [set_text("RestartText", q("..."))]),
            ev([isv("RestartGo", "=", "1")], [A("Scene", q("Game"), "no")]),
        ]),
    ]


GEM_TYPES = list(DATA["Gems"].items())  # [(name, {Value, Weight})], type number = position + 1


def lane_cost(f):
    """Shots to clear the tower's lane (bottom 7 rows) of a formation."""
    hp = {info["Char"]: info["HP"] for info in DATA["Materials"].values()}
    hp.update({c.lower(): T.get("PartialHP", 1) for c in list(hp) if c.isalpha()})
    return sum(hp.get(ch, 0) for row in f["Rows"][-7:] for ch in row if ch != ".")


REGION_PICK = ("GlobalVariable(RegionDecks[Variable(Region)][RandomInRange(0, "
               "GlobalVariableChildCount(RegionDecks[Variable(Region)]) - 1)])")


def deck_pick(deck):
    return "GlobalVariable(%s[RandomInRange(0, GlobalVariableChildCount(%s) - 1)])" % (deck, deck)


def obstacle_generator():
    cs = tune("CellSize")
    cell_events = []
    variants = []
    for mat, info in DATA["Materials"].items():
        variants.append((mat, info, info["Char"], "GlobalVariable(Materials.%s.HP)" % mat))
        if info["Char"].isalpha():  # partly drawn square: lower-case letter, PartialHP whatever the material
            variants.append((mat, info, info["Char"].lower(), tune("PartialHP")))
    for mat, info, char, hp in variants:
        cell_events.append(ev([iss("Ch", q(char))], [
            A("Create", "Cell", "Variable(SpawnX) + Variable(Col) * %s" % cs,
              "%s - (Variable(ShapeRows) - Variable(Row)) * %s" % (GROUND, cs), q("")),
            A("SetStringObjectVariable", "Cell", "Material", "=", q(mat)) if "A:SetStringObjectVariable" in META
            else A("ModVarObjetTxt", "Cell", "Material", "=", q(mat)),
            setov("Cell", "MaxHP", "=", hp),
            setov("Cell", "HP", "=", hp),
            setov("Cell", "Batch", "=", V("FormationCount")),
            setov("Cell", "FormIdx", "=", V("FormationIndex")),
            A("SetZOrder", "Cell", "=", "10"),
            setv("CellsSpawned", "+", "1"),
        ], [
            ev([isv("FormationArt", "=", "0")], [A("TiledSpriteObject::SetImageFromResource", "Cell", info["Tile"])]),
            ev([isv("FormationArt", "=", "1")], [
                setov("Cell", "SliceX", "=", "Variable(Col) * %s" % cs),
                setov("Cell", "SliceY", "=", "Variable(Row) * %s" % cs),
            ]),
        ]))
    art_events = [
        ev([isv("FormationIndex", "=", str(i)), isov("Cell", "Batch", "=", V("FormationCount"))],
           [A("TiledSpriteObject::SetImageFromResource", "Cell", f["Texture"]),
            # The offset must be set after the picture: GDevelop wraps it by the current image's size.
            A("TiledSpriteObject::XOffset", "Cell", "=", "Cell.Variable(SliceX)"),
            A("TiledSpriteObject::YOffset", "Cell", "=", "Cell.Variable(SliceY)")])
        for i, f in enumerate(ALL_FORMATIONS) if f["Texture"]]
    return [
        comment("OBSTACLE GENERATOR - owns: NextFormationX, FormationCount, FormationIndex, Shape, ShapeW, "
                "ShapeRows, SpawnX, Idx, Col, Row, Ch, CellsSpawned.\n"
                "Formations are text grids in the global variable Formations (one string per formation, rows "
                "separated by |, top row first, the bottom row sits on the ground). Each character is a cell: "
                "a material's Char (# Stone, C Concrete, M Metal, G Glass, W Wood, ...), . empty. A lower-case "
                "letter is a partly drawn square of that material: Tuning.PartialHP (1) shot whatever the material.\n"
                "Cell is a 12 x 12 tiled sprite. Text-grid formations show their material's tile; art formations "
                "(Texture set, made by tools/import_formations.py from whole pixel-art pictures) show their own "
                "12 x 12 slice of the picture: the cell's X/Y offset is its column/row times 12."),
        group("Spawn the next formation ahead of the camera", [
            ev([cmp(V("NextFormationX"), "<", "%s + %s + %s" % (CAM_X, HALF_W, tune("SpawnAhead")))], [
                setv("FormationIndex", "=", REGION_PICK),
            ], [
                comment("FormationDeck lists every formation as many times as its Weight (art/formations/<name>.json "
                        "{\"weight\": 2}). The first Tuning.EasyStart formations of a run come from EasyDeck (lane "
                        "cost up to Tuning.EasyLaneShots shots). The same formation never comes twice in a row."),
                ev([cmp(V("FormationCount"), "<", tune("EasyStart")), cmp("GlobalVariableChildCount(EasyDeck)", ">", "0")],
                   [setv("FormationIndex", "=", deck_pick("EasyDeck"))]),
                repeat("6", [], [
                    ev([cmp(V("FormationIndex"), "=", V("LastFormation")), cmp(V("FormationCount"), ">=", tune("EasyStart")),
                        cmp("GlobalVariableChildCount(Formations)", ">", "1")],
                       [setv("FormationIndex", "=", REGION_PICK)]),
                    ev([cmp(V("FormationIndex"), "=", V("LastFormation")), cmp(V("FormationCount"), "<", tune("EasyStart")),
                        cmp("GlobalVariableChildCount(EasyDeck)", ">", "1")],
                       [setv("FormationIndex", "=", deck_pick("EasyDeck"))]),
                ]),
                comment("Preview one formation (e.g. your new art): set Tuning.TestFormation to its index in "
                        "Formations. -1 = normal game."),
                ev([cmp(tune("TestFormation"), ">=", "0")], [setv("FormationIndex", "=", tune("TestFormation"))]),
                ev([], [
                    sets("Shape", "GlobalVariableString(Formations[Variable(FormationIndex)].Shape)"),
                    setv("FormationArt", "=", "GlobalVariable(Formations[Variable(FormationIndex)].Art)"),
                    setv("ShapeW", "=", 'StrFind(VariableString(Shape), "|")'),
                ], [
                    ev([isv("ShapeW", "<", "0")], [setv("ShapeW", "=", "StrLength(VariableString(Shape))")]),
                ]),
                ev([], [
                    setv("ShapeRows", "=", "(StrLength(VariableString(Shape)) + 1) / (Variable(ShapeW) + 1)"),
                    setv("SpawnX", "=", "max(Variable(NextFormationX), Tower.X() + %s)"
                                                % tune("MinSpawnAheadOfTower")),
                    setv("Col", "=", "0"), setv("Row", "=", "0"), setv("Idx", "=", "0"),
                ]),
                repeat("StrLength(VariableString(Shape))",
                       [sets("Ch", "SubStr(VariableString(Shape), Variable(Idx), 1)")],
                       [ev([iss("Ch", q("|"))], [setv("Row", "+", "1"), setv("Col", "=", "-1")])]
                       + cell_events
                       + [ev([], [setv("Col", "+", "1"), setv("Idx", "+", "1")])]),
                group("Art formations: give the new cells their picture", art_events),
                group("Embed gems in some of the new cells", embed_gems()),
                group("Turn a few plain cells into hazard blocks", embed_hazards()),
                ev([], [
                    setv("NextFormationX", "=", "Variable(SpawnX) + Variable(ShapeW) * %s + RandomInRange(%s, %s)"
                         % (cs, tune("GapMin"), tune("GapMax"))),
                    setv("LastFormation", "=", V("FormationIndex")),
                    setv("FormationCount", "+", "1"),
                ], [
                    comment("Sometimes the next formation follows right behind (a cluster)."),
                    ev([cmp("RandomFloat(1)", "<", tune("ClusterChance"))], [
                        setv("NextFormationX", "=", "Variable(SpawnX) + Variable(ShapeW) * %s + RandomInRange(%s, %s)"
                             % (cs, tune("ClusterGapMin"), tune("ClusterGapMax"))),
                    ]),
                ]),
            ]),
        ]),
        group("Remove what is far behind", [
            comment("Everything behind the left edge of the screen is gone for good (the cloud is there)."),
            ev([C("PosX", "Cell", "<", "%s - %s - 60" % (CAM_X, HALF_W))], [A("Delete", "Cell")]),
            ev([C("PosX", "Crack", "<", "%s - %s - 60" % (CAM_X, HALF_W))], [A("Delete", "Crack")]),
            ev([C("PosX", "GemMark", "<", "%s - %s - 60" % (CAM_X, HALF_W))], [A("Delete", "GemMark")]),
            ev([C("PosX", "HazardMark", "<", "%s - %s - 60" % (CAM_X, HALF_W))], [A("Delete", "HazardMark")]),
        ]),
    ]




def embed_gems():
    """Events placing gems in the cells just spawned (Batch = FormationCount)."""
    total = sum(g["Weight"] for _, g in GEM_TYPES)
    roll, type_events = 0, []
    for i, (name, g) in enumerate(GEM_TYPES):
        lo, roll = roll, roll + g["Weight"]
        conds = [isv("GemRoll", ">=", str(lo * 100.0 / total))]
        if i < len(GEM_TYPES) - 1:
            conds.append(isv("GemRoll", "<", str(roll * 100.0 / total)))
        type_events.append(ev(conds, [setv("GemType", "=", str(i + 1))]))
    embed = [
        setov("Cell", "Gem", "=", V("GemType")),
        A("Create", "GemMark", "Cell.X() + 2", "Cell.Y() + 2", q("")),
        A("SetZOrder", "GemMark", "=", "12"),
        A("AnimatableCapability::AnimatableBehavior::SetIndex", "GemMark", "Animation", "=", "Variable(GemType) - 1"),
        A("LinkedObjects::LinkObjects", "Cell", "GemMark"),
        setv("GemPlaced", "=", "1"),
    ]
    mine = [isov("Cell", "Batch", "=", V("FormationCount")), isov("Cell", "Gem", "=", "0")]
    return [
        comment("GEMS (Phase 2): with chance Tuning.GemChance a new formation hides GemsMin..GemsMax gems. A gem "
                "goes in a cell above the tower's lane with chance GemAboveLaneChance (more time to dig it out), "
                "else anywhere in the formation. The type is drawn by the Weight of each entry in the global Gems."),
        ev([cmp("RandomFloat(1)", "<", V("RegionGemChance"))],
           [setv("GemsToPlace", "=", "RandomInRange(%s, %s)" % (tune("GemsMin"), tune("GemsMax")))], [
            repeat(V("GemsToPlace"), [setv("GemPlaced", "=", "0"), setv("GemRoll", "=", "RandomFloat(100)")],
                   type_events + [
                       ev([cmp("RandomFloat(1)", "<", tune("GemAboveLaneChance"))] + mine +
                          [C("PosY", "Cell", "<=", "%s - 96" % GROUND)],
                          [A("PickRandomInstance", "Cell")] + embed),
                       ev([isv("GemPlaced", "=", "0")] + mine, [A("PickRandomInstance", "Cell")] + embed),
                   ]),
        ]),
    ]


HAZARDS = [(k, m) for k, m in DATA["Materials"].items() if m.get("Hazard")]  # [(material, info)], the HazardMark animation order


def embed_hazards():
    """HAZARD blocks: with chance RegionHazardChance a new formation (after the easy start) gets 1..RegionHazardMax
    of its plain cells turned into hazards: a GAS CAN (pulls the gas closer when it breaks) or TAR (slows the tower).
    A hazard goes above the tower's lane with chance HazardAboveLaneChance (avoidable with careful aim), else
    anywhere. Cells holding a gem and special materials are never turned."""
    if not HAZARDS:
        return []
    set_mat = lambda e: (A("SetStringObjectVariable", "Cell", "Material", "=", e) if "A:SetStringObjectVariable" in META
                         else A("ModVarObjetTxt", "Cell", "Material", "=", e))
    plain = [isov("Cell", "Batch", "=", V("FormationCount")), isov("Cell", "Gem", "=", "0")] + [
        C("StringObjectVariable", "Cell", "Material", "=", q(m), inv=True)
        for m, info in DATA["Materials"].items() if info.get("Special") or info.get("Hazard") or info["HP"] > 3]
    make = [
        set_mat("VariableString(HazKind)"),
        setov("Cell", "MaxHP", "=", "GlobalVariable(Materials[VariableString(HazKind)].HP)"),
        setov("Cell", "HP", "=", "GlobalVariable(Materials[VariableString(HazKind)].HP)"),
        A("Create", "HazardMark", "Cell.X() + 1", "Cell.Y() + 1", q("")),
        A("SetZOrder", "HazardMark", "=", "12"),
        A("LinkedObjects::LinkObjects", "Cell", "HazardMark"),
        setv("HazPlaced", "=", "1"), setv("HazardsPlaced", "+", "1"),
    ]
    kinds = [ev([iss("HazKind", q(m))], [A("TiledSpriteObject::SetImageFromResource", "Cell", info["Tile"]),
                                          A("AnimatableCapability::AnimatableBehavior::SetIndex", "HazardMark", "Animation", "=", str(i))])
             for i, (m, info) in enumerate(HAZARDS)]
    tar = [m for m, info in HAZARDS if info.get("Special") == "Tar"]
    jam = [m for m, info in HAZARDS if info.get("Special") == "Jam"]
    gas = [m for m, info in HAZARDS if info.get("Special") not in ("Tar", "Jam")]
    return [
        ev([isv("FormationArt", "=", "0"), cmp(V("FormationCount"), ">=", tune("EasyStart")),
            cmp("RandomFloat(1)", "<", V("RegionHazardChance"))],
           [setv("HazardsToPlace", "=", "RandomInRange(1, Variable(RegionHazardMax))")], [
            repeat(V("HazardsToPlace"), [setv("HazPlaced", "=", "0"), sets("HazKind", q(gas[0])), setv("HazRoll", "=", "RandomFloat(1)")], ([
                ev([isv("HazRoll", "<", tune("TarShare"))], [sets("HazKind", q(tar[0]))])] if tar else []) + ([
                ev([cmp(V("HazRoll"), ">=", tune("TarShare")), cmp(V("HazRoll"), "<", "%s + %s" % (tune("TarShare"), tune("JamShare")))],
                   [sets("HazKind", q(jam[0]))])] if jam else []) + [
                ev([cmp("RandomFloat(1)", "<", tune("HazardAboveLaneChance"))] + plain +
                   [C("PosY", "Cell", "<=", "%s - 96" % GROUND)], [A("PickRandomInstance", "Cell")] + make, kinds),
                ev([isv("HazPlaced", "=", "0")] + plain, [A("PickRandomInstance", "Cell")] + make, kinds),
            ]),
        ]),
    ]


def hazard_system():
    pull = "%s * %s" % (tune("HazardPullM"), tune("PixelsPerMeter"))
    return [
        comment("HAZARD SYSTEM - owns: StormPullTotal, GasCansSeen, TarSeen, TarLeft, TarTinted, JamSeen, JamLeft.\n"
                "A JAM block stops the active powers from starting for Tuning.JamTime s (PowerUps reads JamLeft).\n"
                "ObstacleGrid counts broken hazard blocks (GasCansBroken, TarHits, at HazX/HazY). A GAS CAN pulls the "
                "gas Tuning.HazardPullM m closer (CloudController applies StormPullTotal); TAR slows the tower to "
                "Tuning.TarSpeedMult for Tuning.TarTime s (UpgradeManager reads TarLeft) and darkens it. The warning "
                "marks blink."),
        ev([cmp(V("GasCansBroken"), ">", V("GasCansSeen"))], [
            setv("StormPullTotal", "+", "(Variable(GasCansBroken) - Variable(GasCansSeen)) * %s" % pull),
            A("Create", "GemPopup", "Variable(HazX) - 40", "Variable(HazY) - 30", q("")),
            set_text("GemPopup", '"GAS +" + ToString(%s * (Variable(GasCansBroken) - Variable(GasCansSeen))) + " m!"' % tune("HazardPullM")),
            A("TextObject::ChangeColor", "GemPopup", q("255;90;90")),
            A("SetZOrder", "GemPopup", "=", "60"),
            setv("GasCansSeen", "=", V("GasCansBroken")),
        ]),
        ev([cmp(V("TarHits"), ">", V("TarSeen"))], [
            setv("TarLeft", "=", tune("TarTime")),
            A("Create", "GemPopup", "Variable(HazX) - 40", "Variable(HazY) - 30", q("")),
            set_text("GemPopup", q("TAR! SLOWED")),
            A("TextObject::ChangeColor", "GemPopup", q("255;170;60")),
            A("SetZOrder", "GemPopup", "=", "60"),
            setv("TarSeen", "=", V("TarHits")),
        ]),
        ev([cmp(V("JamHits"), ">", V("JamSeen"))], [
            setv("JamLeft", "=", tune("JamTime")),
            A("Create", "GemPopup", "Variable(HazX) - 60", "Variable(HazY) - 30", q("")),
            set_text("GemPopup", q("POWERS JAMMED!")),
            A("TextObject::ChangeColor", "GemPopup", q("120;180;255")),
            A("SetZOrder", "GemPopup", "=", "60"),
            setv("JamSeen", "=", V("JamHits")),
        ]),
        ev([isv("JamLeft", ">", "0")], [setv("JamLeft", "=", "max(0, Variable(JamLeft) - %s)" % DT)]),
        ev([isv("TarLeft", ">", "0")], [setv("TarLeft", "=", "max(0, Variable(TarLeft) - %s)" % DT),
                                        A("ChangeColor", "Tower", q("120;95;70")), setv("TarTinted", "=", "1")]),
        ev([isv("TarLeft", "<=", "0"), isv("TarTinted", "=", "1")], [setv("TarTinted", "=", "0")], [
            ev([isv("BoostOn", "=", "0")], [A("ChangeColor", "Tower", q("255;255;255"))]),
        ]),
        ev([], [set_opacity("HazardMark", "150 + 105 * sin(TimeFromStart() * 9)")]),
    ]


UPGRADES = list(DATA["Upgrades"].items())  # [(key, {Label, Stat, Unit, Values, Costs})], shop order


def upgrade_manager():
    """Game scene: the stats every other system reads, from this run's passive perk levels."""
    return [
        comment("UPGRADE MANAGER - owns: the stats Damage, FireRate, Spread, TowerSpeed, PickupRadius.\n"
                "Each stat is Upgrades.<Upgrade>.Values[Lv_<Upgrade>]; the levels Lv_<Upgrade> are this run's passive "
                "perks, chosen on level-up (LevelSystem) and reset every run."),
        comment("Playtest mode: with Tuning.SaveProgress = 0 nothing is kept between sessions (the first scene of a "
                "session wipes the storage TowerRush). Set it to 1 to keep the best distance and gems."),
        ev([], [setv(u["Stat"], "=", "GlobalVariable(Upgrades.%s.Values[Variable(Lv_%s)])" % (k, k)) for k, u in UPGRADES]),
        comment("Overdrive (an active power) boosts the gun while it runs."),
        ev([isv("Overdrive_Time", ">", "0")], [
            setv("FireRate", "*", "GlobalVariable(PowerUps.Overdrive.FireMult)"),
            setv("Damage", "+", "GlobalVariable(PowerUps.Overdrive.DamageBonus)")]),
        comment("The drill (an active power) slows the tower while it bores."),
        ev([isv("Drill_Time", ">", "0")], [setv("TowerSpeed", "*", "GlobalVariable(PowerUps.Drill.SpeedMult)")]),
        comment("BOOST (BoostSystem's BoostOn, last frame) drives the tower faster."),
        ev([isv("BoostOn", "=", "1")], [setv("TowerSpeed", "*", tune("BoostSpeedMult"))]),
        comment("TAR (HazardSystem's TarLeft) slows the tower."),
        ev([isv("TarLeft", ">", "0")], [setv("TowerSpeed", "*", tune("TarSpeedMult"))]),
    ]


PERKS = DATA["Perks"]
POWER_ORDER = list(DATA["PowerUps"])  # power number = position + 1 (slot values, button animations)


def perk_level_var(pk):
    return {"passive": "Lv_", "active": "PowerLv_", "mod": "ModLv_"}[pk["Kind"]] + pk["Key"]


def active_card_desc(k, desc):
    """A new active's card: what it does, then how long it lasts and how often it recharges."""
    has_dur = k + "Duration" in MODS or float(DATA["PowerUps"][k].get("Duration", 0)) > 0
    tail = ('"lasts " + ToString(%s) + " s, recharges in " + ToString(%s) + " s"' % (duration(k), eff_cooldown(k)) if has_dur
            else '"recharges in " + ToString(%s) + " s"' % eff_cooldown(k))
    return '"%s\n" + %s' % (desc, tail)


def level_system():
    n = len(PERKS)
    slots = int(T.get("ActiveSlots", 3))
    roll = [setv("PickR", "=", "Random(%d)" % (n - 1)), setv("PickOk", "=", "0"), setv("PickDone", "=", "0")]
    # A perk can be offered below its Max; an active's own perks only once that active is owned.
    elig = [ev([isv("PickR", "=", str(i)), isv(perk_level_var(pk), "<", str(pk["Max"]))]
               + ([isv("PowerLv_" + pk["For"], ">=", "1")] if pk["Kind"] == "mod" else []),
               [setv("PickOk", "=", "1")])
            for i, pk in enumerate(PERKS)]
    assign = []
    for c in range(3):
        conds = [isv("PickOk", "=", "1"), isv("PickDone", "=", "0"), isv("Card%d" % c, "=", "-1")]
        conds += [cmp(V("Card%d" % o), "!=", V("PickR")) for o in range(c)]
        assign.append(ev(conds, [setv("Card%d" % c, "=", V("PickR")), setv("PickDone", "=", "1")]))
    texts = []
    for c in range(3):
        texts.append(ev([isov("PerkCard", "Row", "=", str(c)), isv("Card%d" % c, "<", "0")], [A("Hide", "PerkCard")]))
        texts.append(ev([isov("PerkName", "Row", "=", str(c)), isv("Card%d" % c, "<", "0")], [A("Hide", "PerkName")]))
        texts.append(ev([isov("PerkDesc", "Row", "=", str(c)), isv("Card%d" % c, "<", "0")], [A("Hide", "PerkDesc")]))
        for i, pk in enumerate(PERKS):
            lv = V(perk_level_var(pk))
            if pk["Kind"] in ("passive", "mod"):
                table = "Upgrades" if pk["Kind"] == "passive" else "Mods"
                u = DATA[table][pk["Key"]]
                val = lambda idx, table=table: "ToString(GlobalVariable(%s.%s.Values[%s]))" % (table, pk["Key"], idx)
                desc = '"%s\n" + %s + "%s > " + %s + "%s"' % (pk["Desc"], val(lv), u["Unit"], val(lv + " + 1"), u["Unit"])
                name = '"%s   LV " + ToString(%s + 1)' % (pk["Name"], lv)
            else:
                desc = q(pk["Desc"])
                name = '"%s   " + "NEW ACTIVE"' % pk["Name"]
            owned_name = [ev([isv(perk_level_var(pk), ">=", "1")],
                             [set_text("PerkName", '"%s   LV " + ToString(%s + 1)' % (pk["Name"], lv))])] \
                if pk["Kind"] == "active" else []
            texts.append(ev([isv("Card%d" % c, "=", str(i)), isov("PerkName", "Row", "=", str(c))],
                            [A("Show", "PerkName"), set_text("PerkName", name)], owned_name))
            adesc = desc if pk["Kind"] in ("passive", "mod") else active_card_desc(pk["Key"], pk["Desc"])
            owned_desc = [ev([isv(perk_level_var(pk), ">=", "1")], [set_text("PerkDesc", q("recharges faster"))])] \
                if pk["Kind"] == "active" else []
            if pk["Key"] == "PickupRadius":  # the level that starts ripping gems out of buildings says so
                owned_desc = [ev([cmp(lv + " + 1", "=", tune("MagnetRipLevel"))], [set_text("PerkDesc",
                    '"NOW RIPS GEMS OUT OF BUILDINGS!\n" + ToString(GlobalVariable(Upgrades.PickupRadius.Values[%s])) + " px > " + '
                    'ToString(GlobalVariable(Upgrades.PickupRadius.Values[%s + 1])) + " px"' % (lv, lv))])]
            texts.append(ev([isv("Card%d" % c, "=", str(i)), isov("PerkDesc", "Row", "=", str(c))],
                            [A("Show", "PerkDesc"), set_text("PerkDesc", adesc)], owned_desc))
            texts.append(ev([isv("Card%d" % c, "=", str(i)), isov("PerkCard", "Row", "=", str(c))], [A("Show", "PerkCard")]))
    # applying a choice
    apply_ev = []
    for i, pk in enumerate(PERKS):
        if pk["Kind"] in ("passive", "mod"):
            apply_ev.append(ev([isv("Chosen", "=", str(i))],
                               [setv(perk_level_var(pk), "+", "1"), setv("Applied", "=", "1")]))
        else:
            k = pk["Key"]; num = str(POWER_ORDER.index(k) + 1); plv = "PowerLv_" + k
            sub = [ev([isv(plv, ">=", "1")], [setv(plv, "+", "1"), setv("Applied", "=", "1")])]
            for j in range(1, slots + 1):
                conds = [isv("Applied", "=", "0"), isv(plv, "=", "0"), isv("Slot%d" % j, "=", "0")]
                sub.append(ev(conds, [setv("Slot%d" % j, "=", num), setv(plv, "=", "1"), setv("Applied", "=", "1")]))
            sub.append(ev([isv("Applied", "=", "0")], [setv("SwapPending", "=", num), setv("Applied", "=", "1")]))
            apply_ev.append(ev([isv("Chosen", "=", str(i))], [], sub))
    choose = []
    for c in range(3):
        start = [setv("Chosen", "=", V("Card%d" % c)), setv("Applied", "=", "0"), setv("FreshPress", "=", "0"), setv("LevelTime", "=", "0")]
        choose.append(ev([isv("FreshPress", "=", "1"), C("MouseButtonFromTextReleased", q("Left")), C("IsCursorOnObject", "PerkCard"),
                          isov("PerkCard", "Row", "=", str(c))], start))
        choose.append(ev([C("KeyFromTextJustPressed", q("Num%d" % (c + 1)))], start))
    swap = []
    for j in range(1, slots + 1):
        old = [ev([isv("Slot%d" % j, "=", str(POWER_ORDER.index(k) + 1))], [setv("PowerLv_" + k, "=", "0")]) for k in POWER_ORDER]
        new = [ev([isv("SwapPending", "=", str(POWER_ORDER.index(k) + 1))], [setv("PowerLv_" + k, "=", "1")]) for k in POWER_ORDER]
        swap.append(ev([isv("FreshPress", "=", "1"), C("MouseButtonFromTextReleased", q("Left")), C("IsCursorOnObject", "PowerButton"),
                        isov("PowerButton", "Row", "=", str(j - 1)), isv("Slot%d" % j, ">", "0")], [], old + [
            ev([], [setv("Slot%d" % j, "=", V("SwapPending"))], new + [
                ev([], [setv("SwapPending", "=", "0"), setv("Paused", "=", "0"), setv("Swaps", "+", "1")])]),
        ]))
    starts = [setv("Slot%d" % j, "=", "0") for j in range(1, 4)]
    start_actives = []
    for j, k in enumerate(POWER_ORDER[:slots]):
        start_actives += [setv("Slot%d" % (j + 1), "=", str(j + 1)), setv("PowerLv_" + k, "=", "1")]
    return [
        comment("LEVEL SYSTEM - owns: XP, Level, XPNext, ModLv_<Perk> (each active's own perks), Paused, LevelTime, FreshPress, LevelUps, Card0..2, Chosen, Applied, "
                "SwapPending, Swaps, the per-run perk levels Lv_<Upgrade> (passives) and PowerLv_<Power> (actives), and "
                "the active slots Slot1..3 (0 = empty, else the power's number in PowerUps).\n"
                "Every broken piece gives XP = its strength (ObstacleGrid counts BrokenHP). A full bar pauses the run "
                "(Paused; RunManager sets Dt to 0) and offers 3 random perks from the global Perks: passives raise an "
                "upgrade level, actives fill a free slot (a button at the bottom) or level up (faster recharge). With "
                "every slot full, a new active asks which button to replace (or SKIP). Everything resets each run."),
        ev([C("SceneJustBegins")], [setv("Level", "=", "1"), setv("XP", "=", "0"), setv("XPNext", "=", tune("XPBase")),
                                    setv("Paused", "=", "0")] + starts, [
            ev([cmp(tune("StartActives"), "=", "1")], start_actives),
        ]),
        ev([], [setv("XP", "+", "(Variable(BrokenHP) - Variable(LastBrokenHP)) * %s" % tune("XPPerHP")),
                setv("LastBrokenHP", "=", V("BrokenHP"))]),
        group("Shop boosters for this run (ShopSystem's Use_<Key>)", [
            ev([iss("State", q("Run")), isv("BoostersDone", "=", "0"), isv("BoostsApplied", "=", "1")], [setv("BoostersDone", "=", "1")], [
                ev([isv("Use_Level", "=", "1")], [setv("XP", "=", V("XPNext"))]),
                ev([isv("Use_Reroll", "=", "1")], [setv("RerollsLeft", "+", "1")]),
                ev([isv("Use_Active", "=", "1"), isv("Slot1", "=", "0")], [setv("BoostPick", "=", "RandomInRange(1, %d)" % len(POWER_ORDER))],
                   [ev([isv("BoostPick", "=", str(i + 1))], [setv("Slot1", "=", str(i + 1)), setv("PowerLv_" + k, "=", "1")])
                    for i, k in enumerate(POWER_ORDER)]),
            ]),
        ]),
        group("Level up: pause and offer three perks", [
            ev([iss("State", q("Run")), isv("Paused", "=", "0"), cmp(V("XP"), ">=", V("XPNext")),
                cmp(V("Level"), "<", tune("LevelCap"))], [
                setv("Level", "+", "1"), setv("XP", "-", V("XPNext")),
                setv("XPNext", "=", "round(%s * pow(%s, Variable(Level) - 1))" % (tune("XPBase"), tune("XPGrowth"))),
                setv("Paused", "=", "1"), setv("LevelTime", "=", "0"), setv("LevelUps", "+", "1"), setv("FreshPress", "=", "0"),
                setv("Card0", "=", "-1"), setv("Card1", "=", "-1"), setv("Card2", "=", "-1"), setv("SwapPending", "=", "0"),
                set_text("LevelTitle", '"LEVEL " + ToString(Variable(Level)) + "!   CHOOSE ONE"'), setv("RollCards", "=", "1"),
            ]),
            ev([isv("RollCards", "=", "1")], [setv("RollCards", "=", "0")], [
                repeat("80", roll, elig + assign),
                comment("Nothing left to offer: carry on."),
                ev([isv("Card0", "<", "0")], [setv("Paused", "=", "0")]),
            ]),
            comment("REROLL (a shop booster): new cards, once per booster."),
            ev([isv("Paused", "=", "1"), isv("SwapPending", "=", "0"), isv("RerollsLeft", ">", "0")],
               [A("Show", "RerollButton"), A("Show", "RerollText"), set_text("RerollText", '"REROLL (" + ToString(Variable(RerollsLeft)) + ")"')]),
            ev([isv("RerollsLeft", "<=", "0")], [A("Hide", "RerollButton"), A("Hide", "RerollText")]),
            ev([isv("Paused", "=", "0")], [A("Hide", "RerollButton"), A("Hide", "RerollText")]),
            ev([isv("Paused", "=", "1"), isv("SwapPending", "=", "0"), isv("RerollsLeft", ">", "0"), isv("LevelTime", ">", "0.4"), isv("InfoOpen", "=", "0"),
                isv("FreshPress", "=", "1"), C("MouseButtonFromTextReleased", q("Left")), C("IsCursorOnObject", "RerollButton")],
               [setv("FreshPress", "=", "0"), setv("RerollsLeft", "-", "1"), setv("Rerolls", "+", "1"), setv("Card0", "=", "-1"), setv("Card1", "=", "-1"),
                setv("Card2", "=", "-1"), setv("RollCards", "=", "1"), setv("LevelTime", "=", "0")]),
            ev([isv("Paused", "=", "1")], [setv("LevelTime", "+", "TimeDelta()")]),
            comment("FreshPress: a click or tap that STARTED while the cards are up (0.25 s after they appear). Only such a "
                    "press picks a card, rerolls or swaps, so a player still holding fire never picks the card that pops "
                    "up under the crosshair by letting go."),
            ev([isv("Paused", "=", "1"), isv("LevelTime", ">", "0.25"), C("HasAnyTouchOrMouseStarted")], [setv("FreshPress", "=", "1")]),
            ev([isv("Paused", "=", "0")], [setv("FreshPress", "=", "0")]),
        ]),
        group("The cards", [
            ev([isv("Paused", "=", "1"), isv("SwapPending", "=", "0")], [A("Show", "LevelUI")], texts),
            ev([isv("Paused", "=", "0")], [A("Hide", "LevelUI"), A("Hide", "SwapUI")]),
            ev([isv("Paused", "=", "1"), isv("SwapPending", ">", "0")], [A("Hide", "LevelUI"), A("Show", "SwapUI")]),
        ]),
        group("Choosing a card (tap, or keys 1-3)", [
            ev([isv("Paused", "=", "1"), isv("SwapPending", "=", "0"), isv("LevelTime", ">", "0.4"), isv("InfoOpen", "=", "0")], [], choose),
            ev([isv("Applied", "=", "0"), isv("Chosen", ">=", "0")], [], apply_ev + [
                ev([isv("Applied", "=", "1"), isv("SwapPending", "=", "0")], [setv("Paused", "=", "0")]),
                ev([], [setv("Chosen", "=", "-1")]),
            ]),
        ]),
        group("Swapping an active (all slots full)", [
            ev([isv("Paused", "=", "1"), isv("SwapPending", ">", "0"), isv("LevelTime", ">", "0.4"), isv("InfoOpen", "=", "0")], [], swap + [
                ev([isv("FreshPress", "=", "1"), C("MouseButtonFromTextReleased", q("Left")), C("IsCursorOnObject", "SkipButton")],
                   [setv("SwapPending", "=", "0"), setv("Paused", "=", "0")]),
            ]),
        ]),
        group("XP bar", [
            ev([], [A("ResizableCapability::ResizableBehavior::SetWidth", "XPFill", "Resizable", "=",
                      "max(1, %d * min(1, Variable(XP) / Variable(XPNext)))" % XP_FILL[2]),
                    set_text("LevelText", '"LV " + ToString(Variable(Level))')]),
            comment("Level cap (Tuning.LevelCap): no more choices; the run is about how far this build gets."),
            ev([cmp(V("Level"), ">=", tune("LevelCap"))], [
                A("ResizableCapability::ResizableBehavior::SetWidth", "XPFill", "Resizable", "=", str(XP_FILL[2])),
                set_text("LevelText", q("LV MAX"))]),
        ]),
    ]


POWERS = [(k, v) for k, v in DATA["PowerUps"].items() if v.get("Unlocked", 1)]
POWER_KEYS = [k for k, _ in POWERS]


def pu(k, f):
    return "GlobalVariable(PowerUps.%s.%s)" % (k, f)


MODS = DATA.get("Mods", {})


def mod(name):
    """The value of a per-active perk at its current level this run (Mods.<name>.Values[ModLv_<name>])."""
    return "GlobalVariable(Mods.%s.Values[Variable(ModLv_%s)])" % (name, name)


def eff_cooldown(k):
    """A power's recharge time: its <Power>Recharge perk if it has one, else PowerUps.<Power>.Cooldown."""
    return mod(k + "Recharge") if k + "Recharge" in MODS else pu(k, "Cooldown")


def duration(k):
    """How long a power stays active: its <Power>Duration perk if it has one, else PowerUps.<Power>.Duration."""
    return mod(k + "Duration") if k + "Duration" in MODS else pu(k, "Duration")


def power_ups():
    strip = tune("ButtonStripY")
    out = [
        comment("POWER-UPS - owns: <Power>_Time (seconds left active), <Power>_Cool (seconds until ready), "
                "Salvo_Left, Salvo_Timer, PowerUsed, RocketsFired, Blasts, ReviveBlastApplied, and the Ram, Rocket, Blast, LaserBeam "
                "objects and the power buttons.\n"
                "Tap a button in the bottom strip (or press 1/2/3) when it is ready: it fires, then recharges for "
                "PowerUps.<Power>.Cooldown seconds (the dark shade drains). Settings: the global variable PowerUps "
                "(Unlocked = 1 shows the button). Power-ups only lower Cell.HP; ObstacleGrid breaks the cells."),
        ev([C("SceneJustBegins")],
           [setv(k + "_Cool", "=", "%s * (1 - %s)" % (pu(k, "Cooldown"), tune("PowerStartCharged"))) for k in POWER_KEYS],
           []),
        ev([], [setv(k + "_Cool", "=", "max(0, Variable(%s_Cool) - %s)" % (k, DT)) for k in POWER_KEYS]
               + [setv(k + "_Time", "=", "max(0, Variable(%s_Time) - %s)" % (k, DT)) for k in POWER_KEYS]),
    ]
    slots = int(T.get("ActiveSlots", 3))
    for k, v in POWERS:
        num = str(POWER_ORDER.index(k) + 1)
        start = [setv(k + "_Cool", "=", eff_cooldown(k)), setv(k + "_Time", "=", duration(k)),
                 setv("PowerUsed", "+", "1"), setv("Used_" + k, "+", "1")]
        if k == "Salvo":
            start += [setv("Salvo_Left", "=", mod("SalvoRockets")), setv("Salvo_Timer", "=", "0")]
        if k == "Blower":
            start += [setv("GasPushTotal", "+", "%s * %s" % (mod("BlowerPush"), tune("PixelsPerMeter"))),
                      setv("BlowerUses", "+", "1")]
        if k == "Shock":
            start += [setv("Shock_Fire", "=", "1")]
        if k == "Mortar":
            start += [setv("Mortar_Left", "=", mod("MortarShells")), setv("Mortar_Timer", "=", "0"),
                      setv("MortarTX", "=", V("AimX")), setv("MortarTY", "=", "min(%s, Variable(AimY))" % GROUND)]
        if k == "Saw":
            start += [setv("Saw_Fire", "=", "1")]
        if k == "Magnet":
            start += [setv("MagnetPulses", "+", "1"), setv("Magnet_Fire", "=", "1")]
        if k == "Drone":
            start += [setv("Drone_Timer", "=", "0")]
        ready = [iss("State", q("Run")), isv("Paused", "=", "0"), isv("InfoOpen", "=", "0"), isv(k + "_Cool", "<=", "0"),
                 isv("JamLeft", "<=", "0")]
        acts = []
        for j in range(1, slots + 1):
            acts += [
                ev([C("MouseButtonFromTextReleased", q("Left")), C("IsCursorOnObject", "PowerButton"),
                    isov("PowerButton", "Row", "=", str(j - 1)), isv("Slot%d" % j, "=", num),
                    cmp('CursorY("UI", 0)', ">=", strip + " + Variable(UiBottom)")] + ready, start),
                ev([C("KeyFromTextJustPressed", q("Num%d" % j)), isv("Slot%d" % j, "=", num)] + ready, start),
            ]
        out.append(group("Activate " + v["Label"] + " (from whichever slot holds it)", acts))
    if "Ram" in POWER_KEYS:
        out.append(group("Ram: a plough on the tower front crushes the low cells it touches", [
            ev([isv("Ram_Time", ">", "0"), iss("State", q("Run"))], [
                A("Show", "Ram"),
            ] + ([
                set_xy("Ram", "Tower.X() + %d" % FRONT, "%s - %d" % (GROUND, img_size(anim("power_ram")[0])[1])),
                A("AnimatableCapability::AnimatableBehavior::SetIndex", "Ram", "Animation", "=",
                  "min(%d, Variable(ModLv_RamSize))" % (len(anim("power_ram")) - 1)),
            ] if len(anim("power_ram")) > 1 else [
                set_xy("Ram", "Tower.X() + %d" % FRONT, "%s - %s" % (GROUND, mod("RamSize"))),
                A("ResizableCapability::ResizableBehavior::SetSize", "Ram", "Resizable", pu("Ram", "Reach"), mod("RamSize")),
            ]) + [
            ], [
                ev([C("CollisionNP", "Ram", "Cell", "")], [setov("Cell", "HP", "-", "%s * %s" % (mod("RamDamage"), DT))]),
            ]),
            ev([isv("Ram_Time", "<=", "0")], [A("Hide", "Ram")]),
        ]))
    if "Salvo" in POWER_KEYS:
        out.append(group("Rocket salvo: rockets toward the aim, each exploding on the first cell it meets", [
            ev([isv("Salvo_Left", ">", "0"), iss("State", q("Run"))], [setv("Salvo_Timer", "-", DT)], [
                ev([isv("Salvo_Timer", "<=", "0")], [
                    A("Create", "Rocket", V("PivotX"), V("PivotY"), q("")),
                    A("SetAngle", "Rocket", "=", "Variable(TurretAngle) + RandomFloatInRange(-%s, %s)"
                      % (pu("Salvo", "Spread"), pu("Salvo", "Spread"))),
                    setov("Rocket", "Extra", "=", tune("BarrelLength")),
                    A("SetZOrder", "Rocket", "=", "23"),
                    setv("Salvo_Left", "-", "1"),
                    setv("Salvo_Timer", "+", pu("Salvo", "Interval")),
                    setv("RocketsFired", "+", "1"),
                ]),
            ]),
            ev([], [setv("RocketStep", "=", "%s * %s" % (pu("Salvo", "Speed"), DT))]),
            foreach("Rocket", [], [setv("RocketHit", "=", "0")], [
                ev([C("Raycast", "Cell", "Rocket.X()", "Rocket.Y()", "Rocket.Angle()",
                      "Variable(RocketStep) + Rocket.Variable(Extra)", "HitX", "HitY")],
                   [setv("RocketHit", "=", "1")]),
                ev([isv("RocketHit", "=", "0"),
                    cmp("Rocket.Y() + sin(ToRad(Rocket.Angle())) * Variable(RocketStep)", ">", GROUND)],
                   [setv("RocketHit", "=", "1"), setv("HitX", "=", "Rocket.X()"), setv("HitY", "=", GROUND)]),
                ev([isv("RocketHit", "=", "1")], [
                    A("Create", "Blast", V("HitX"), V("HitY"), q("")),
                    A("SetZOrder", "Blast", "=", "28"),
                    A("ResizableCapability::ResizableBehavior::SetSize", "Blast", "Resizable",
                      "%s * 2" % mod("SalvoBlast"), "%s * 2" % mod("SalvoBlast")),
                    A("Delete", "Rocket"),
                    setv("Blasts", "+", "1"),
                ], [
                    ev([C("PickAllInstances", "Cell"), C("Distance", "Cell", "Blast", mod("SalvoBlast"))],
                       [setov("Cell", "HP", "-", pu("Salvo", "Damage"))]),
                ]),
                ev([isv("RocketHit", "=", "0")], [
                    set_xy("Rocket", "Rocket.X() + cos(ToRad(Rocket.Angle())) * (Variable(RocketStep) + Rocket.Variable(Extra))",
                           "Rocket.Y() + sin(ToRad(Rocket.Angle())) * (Variable(RocketStep) + Rocket.Variable(Extra))"),
                    setov("Rocket", "Extra", "=", "0"),
                ]),
            ]),
            ev([C("PosX", "Rocket", ">", "%s + %s + 50" % (CAM_X, HALF_W))], [A("Delete", "Rocket")]),
            ev([C("PosY", "Rocket", "<", "-60")], [A("Delete", "Rocket")]),
            ev([], [setov("Blast", "Life", "+", DT),
                    A("OpacityCapability::OpacityBehavior::SetValue", "Blast", "Opacity", "=",
                      "255 * min(1, (%s - Blast.Variable(Life)) / 0.15)" % BLAST_LIFE)]),
            ev([isov("Blast", "Life", ">", str(BLAST_LIFE))], [A("Delete", "Blast")]),
        ]))
    if "Laser" in POWER_KEYS:
        out.append(group("Laser: a beam along the aim that cuts every cell it touches, any material", [
            ev([isv("Laser_Time", ">", "0"), iss("State", q("Run"))], [
                A("Show", "LaserBeam"),
                set_xy("LaserBeam", "Variable(PivotX) + cos(ToRad(Variable(TurretAngle))) * %s" % tune("BarrelLength"),
                       "Variable(PivotY) + sin(ToRad(Variable(TurretAngle))) * %s" % tune("BarrelLength")),
                A("SetAngle", "LaserBeam", "=", V("TurretAngle")),
                A("ResizableCapability::ResizableBehavior::SetSize", "LaserBeam", "Resizable", pu("Laser", "Range"),
                  "%s - 2 + RandomFloat(4)" % mod("LaserWidth")),
            ], [
                ev([C("CollisionNP", "LaserBeam", "Cell", "")],
                   [setov("Cell", "HP", "-", "%s * %s" % (pu("Laser", "Dps"), DT))]),
            ]),
            ev([isv("Laser_Time", "<=", "0")], [A("Hide", "LaserBeam")]),
        ]))
    if "Shock" in POWER_KEYS:
        out.append(group("Shockwave: one blast just ahead of the tower", [
            ev([isv("Shock_Fire", "=", "1")], [
                setv("Shock_Fire", "=", "0"), setv("Shocks", "+", "1"),
                A("Create", "Blast", "Tower.X() + 40", "Tower.Y() - 42", q("")),
                A("SetZOrder", "Blast", "=", "28"),
                A("ResizableCapability::ResizableBehavior::SetSize", "Blast", "Resizable",
                  "%s * 2" % mod("ShockRadius"), "%s * 2" % mod("ShockRadius")),
            ], [
                ev([C("PickAllInstances", "Cell"), C("Distance", "Cell", "Blast", mod("ShockRadius"))],
                   [setov("Cell", "HP", "-", pu("Shock", "Damage"))]),
            ]),
        ]))
    out.append(group("Revive blast: a revive (RunManager's ReviveBlast) clears the pieces around the tower", [
        ev([cmp(V("ReviveBlast"), ">", V("ReviveBlastApplied"))], [
            setv("ReviveBlastApplied", "=", V("ReviveBlast")),
            A("Create", "Blast", "Tower.X() + 20", "Tower.Y() - 42", q("")),
            A("SetZOrder", "Blast", "=", "28"),
            A("ResizableCapability::ResizableBehavior::SetSize", "Blast", "Resizable",
              "%s * 2" % tune("ReviveBlastRadius"), "%s * 2" % tune("ReviveBlastRadius")),
        ], [
            ev([C("PickAllInstances", "Cell"), C("Distance", "Cell", "Blast", tune("ReviveBlastRadius"))],
               [setov("Cell", "HP", "=", "0")]),
        ]),
    ]))
    if "Blower" in POWER_KEYS:
        out.append(group("Gas blower: CloudController pushes the gas back by GasPushTotal (shown as a popup)", [
            ev([isv("Blower_Time", "<=", "0"), cmp(V("GasPushTotal"), ">", V("GasPushShown"))], [
                A("Create", "GemPopup", "Tower.X() - 60", "Tower.Y() - 140", q("")),
                set_text("GemPopup", '"GAS -" + ToString(round((Variable(GasPushTotal) - Variable(GasPushShown)) / %s)) + " m"'
                         % tune("PixelsPerMeter")),
                A("TextObject::ChangeColor", "GemPopup", q("190;255;140")),
                A("SetZOrder", "GemPopup", "=", "60"),
                setv("GasPushShown", "=", V("GasPushTotal")),
            ]),
        ]))
    if "Mortar" in POWER_KEYS:
        out.append(group("Mortar: shells arc over the buildings and burst on the crosshair (where it was when fired)", [
            ev([isv("Mortar_Left", ">", "0"), iss("State", q("Run"))], [setv("Mortar_Timer", "-", DT)], [
                ev([isv("Mortar_Timer", "<=", "0")], [
                    A("Create", "Shell", V("PivotX"), V("PivotY"), q("")),
                    setov("Shell", "SX", "=", V("PivotX")), setov("Shell", "SY", "=", V("PivotY")),
                    setov("Shell", "TX", "=", "Variable(MortarTX) + RandomFloatInRange(-%s, %s)"
                          % (pu("Mortar", "Scatter"), pu("Mortar", "Scatter"))),
                    setov("Shell", "TY", "=", "min(%s, Variable(MortarTY) + RandomFloatInRange(-%s, %s))"
                          % (GROUND, pu("Mortar", "Scatter"), pu("Mortar", "Scatter"))),
                    A("SetZOrder", "Shell", "=", "23"),
                    setv("Mortar_Left", "-", "1"), setv("Mortar_Timer", "+", pu("Mortar", "Interval")),
                    setv("ShellsFired", "+", "1"),
                ]),
            ]),
            foreach("Shell", [], [
                setov("Shell", "T", "+", "%s / %s" % (DT, pu("Mortar", "Flight"))),
                set_xy("Shell", "Shell.Variable(SX) + (Shell.Variable(TX) - Shell.Variable(SX)) * min(1, Shell.Variable(T))",
                       "Shell.Variable(SY) + (Shell.Variable(TY) - Shell.Variable(SY)) * min(1, Shell.Variable(T)) - "
                       "%s * 4 * min(1, Shell.Variable(T)) * (1 - min(1, Shell.Variable(T)))" % pu("Mortar", "Arc")),
                A("SetAngle", "Shell", "+", "720 * %s" % DT),
            ], [
                ev([isov("Shell", "T", ">=", "1")], [
                    A("Create", "Blast", "Shell.Variable(TX)", "Shell.Variable(TY)", q("")),
                    A("SetZOrder", "Blast", "=", "28"),
                    A("ResizableCapability::ResizableBehavior::SetSize", "Blast", "Resizable",
                      "%s * 2" % mod("MortarBlast"), "%s * 2" % mod("MortarBlast")),
                    setv("MortarBlasts", "+", "1"), setv("Booms", "+", "1"),
                    A("Delete", "Shell"),
                ], [
                    ev([C("PickAllInstances", "Cell"), C("Distance", "Cell", "Blast", mod("MortarBlast"))],
                       [setov("Cell", "HP", "-", pu("Mortar", "Damage"))]),
                ]),
            ]),
        ]))
    if "Saw" in POWER_KEYS:
        out.append(group("Saw blade: a blade rolls along the ground from the tower front, cutting a low tunnel", [
            ev([isv("Saw_Fire", "=", "1")], [
                setv("Saw_Fire", "=", "0"), setv("SawsThrown", "+", "1"),
            ] + ([
                comment("One blade picture per SAW SIZE level, each centred in an 84 x 84 frame: put its bottom on the ground."),
                A("Create", "SawBlade", "Tower.X() + %d - 42 + %s / 2" % (FRONT, mod("SawSize")),
                  "%s - 42 - %s / 2" % (GROUND, mod("SawSize")), q("")),
                A("AnimatableCapability::AnimatableBehavior::SetIndex", "SawBlade", "Animation", "=",
                  "min(%d, Variable(ModLv_SawSize))" % (len(anim("power_saw")) - 1)),
            ] if len(anim("power_saw")) > 1 else [
                A("Create", "SawBlade", "Tower.X() + %d" % FRONT, "%s - %s" % (GROUND, mod("SawSize")), q("")),
                A("ResizableCapability::ResizableBehavior::SetSize", "SawBlade", "Resizable", mod("SawSize"), mod("SawSize")),
            ]) + [
                A("SetZOrder", "SawBlade", "=", "24"),
            ]),
            foreach("SawBlade", [], [setv("SawSpeed", "=", pu("Saw", "Speed"))], [
                ev([C("CollisionNP", "SawBlade", "Cell", "")], [
                    setov("Cell", "HP", "-", "%s * %s" % (pu("Saw", "Dps"), DT)),
                    setv("SawSpeed", "=", pu("Saw", "GrindSpeed"))]),
                ev([], [
                    A("MettreX", "SawBlade", "+", "Variable(SawSpeed) * %s" % DT),
                    setov("SawBlade", "Dist", "+", "Variable(SawSpeed) * %s" % DT),
                    A("SetAngle", "SawBlade", "+", "900 * %s" % DT)]),
                ev([isov("SawBlade", "Dist", ">", "%s * %s" % (mod("SawRange"), tune("PixelsPerMeter")))],
                   [A("Delete", "SawBlade")]),
            ]),
            ev([C("PosX", "SawBlade", ">", "%s + %s + 60" % (CAM_X, HALF_W))], [A("Delete", "SawBlade")]),
        ]))
    if "Drill" in POWER_KEYS:
        out.append(group("Drill: bores through the tower's whole height at its front (the tower slows, UpgradeManager)", [
            ev([isv("Drill_Time", ">", "0"), iss("State", q("Run"))], [
                A("Show", "Drill"),
                set_xy("Drill", "Tower.X() + %d" % FRONT, "Tower.Y() - 84"),
                A("ResizableCapability::ResizableBehavior::SetSize", "Drill", "Resizable", pu("Drill", "Reach"), "84"),
            ], [
                ev([C("CollisionNP", "Drill", "Cell", "")], [setov("Cell", "HP", "-", "%s * %s" % (mod("DrillPower"), DT))]),
            ]),
            ev([isv("Drill_Time", "<=", "0")], [A("Hide", "Drill")]),
        ]))
    if "Magnet" in POWER_KEYS:
        out.append(group("Magnet pulse: GemSystem pulls in the loose gems in reach (MagnetPulses); a ring shows it", [
            ev([isv("Magnet_Fire", "=", "1")], [
                setv("Magnet_Fire", "=", "0"),
                A("Create", "Pulse", "Tower.X()", "Tower.Y() - 48", q("")),
                A("SetZOrder", "Pulse", "=", "27"),
            ]),
            ev([], [setov("Pulse", "Life", "+", DT),
                    A("ResizableCapability::ResizableBehavior::SetSize", "Pulse", "Resizable",
                      "Pulse.Variable(Life) / 0.4 * %s * %s * 2" % (mod("MagnetRadius"), tune("PixelsPerMeter")),
                      "Pulse.Variable(Life) / 0.4 * %s * %s * 2" % (mod("MagnetRadius"), tune("PixelsPerMeter"))),
                    set_xy("Pulse", "Tower.X() - Pulse.Width() / 2", "Tower.Y() - 48 - Pulse.Height() / 2"),
                    A("OpacityCapability::OpacityBehavior::SetValue", "Pulse", "Opacity", "=",
                      "220 * (1 - Pulse.Variable(Life) / 0.4)")]),
            ev([isov("Pulse", "Life", ">", "0.4")], [A("Delete", "Pulse")]),
        ]))
    if "Slow" in POWER_KEYS:
        out.append(group("Time slow: CloudController slows the gas while Slow_Time runs; a blue tint shows it", [
            ev([isv("Slow_Time", ">", "0"), iss("State", q("Run"))], [
                A("Show", "SlowTint"),
                A("OpacityCapability::OpacityBehavior::SetValue", "SlowTint", "Opacity", "=",
                  "90 * min(1, Variable(Slow_Time) * 2)")]),
            ev([isv("Slow_Time", "<=", "0")], [A("Hide", "SlowTint")]),
        ]))
    if "Drone" in POWER_KEYS:
        out.append(group("Turret drone: hovers over the tower and shoots the nearest piece ahead (main-gun bullets)", [
            ev([isv("Drone_Time", ">", "0"), iss("State", q("Run"))], [
                A("Show", "Drone"),
                set_xy("Drone", "Tower.X() - %d" % (DRONE_W // 2 + 4), "Tower.Y() - %d + sin(TimeFromStart() * 4) * 5" % (100 + DRONE_H)),
                setv("Drone_Timer", "-", DT),
            ], [
                ev([isv("Drone_Timer", "<=", "0"),
                    C("PosX", "Cell", ">", "Tower.X()"), C("PosX", "Cell", "<", "Tower.X() + %s" % pu("Drone", "Range")),
                    C("PickNearest", "Cell", "Tower.X() + %d" % FRONT, "%s - 40" % GROUND)], [
                    setv("Drone_Timer", "=", "1 / %s" % mod("DroneRate")),
                    A("Create", "Bullet", "Drone.X() + %d" % (DRONE_W // 2), "Drone.Y() + %d" % (DRONE_H - 6), q("")),
                    A("SetAngle", "Bullet", "=", "ToDeg(atan2(Cell.Y() + 6 - Drone.Y() - %d, Cell.X() + 6 - Drone.X() - %d))"
                      % (DRONE_H - 6, DRONE_W // 2)),
                    setov("Bullet", "Extra", "=", "0"),
                    A("SetZOrder", "Bullet", "=", "22"),
                    setv("DroneShots", "+", "1"),
                ]),
            ]),
            ev([isv("Drone_Time", "<=", "0")], [A("Hide", "Drone")]),
        ]))
    out.append(ev([iss("State", q("Over"))], [A("Hide", "LaserBeam"), A("Hide", "Ram"), A("Hide", "Drill"),
                                              A("Hide", "Drone"), A("Hide", "SlowTint")]))
    btn = []
    for j in range(1, slots + 1):
        row = str(j - 1)
        btn += [
            ev([isov("PowerButton", "Row", "=", row), isv("Slot%d" % j, "=", "0")], [A("Hide", "PowerButton")]),
            ev([isov("PowerShade", "Row", "=", row), isv("Slot%d" % j, "=", "0")], [A("Hide", "PowerShade")]),
            ev([isov("PowerButton", "Row", "=", row), isv("Slot%d" % j, ">", "0")], [
                A("Show", "PowerButton"),
                A("AnimatableCapability::AnimatableBehavior::SetIndex", "PowerButton", "Animation", "=",
                  "Variable(Slot%d) - 1" % j)]),
            ev([isov("PowerShade", "Row", "=", row), isv("Slot%d" % j, ">", "0")], [A("Show", "PowerShade")]),
        ]
        for k, v in POWERS:
            num = str(POWER_ORDER.index(k) + 1)
            btn += [
                ev([isov("PowerShade", "Row", "=", row), isv("Slot%d" % j, "=", num)], [
                    A("ResizableCapability::ResizableBehavior::SetHeight", "PowerShade", "Resizable", "=",
                      "60 * Variable(%s_Cool) / max(0.1, %s)" % (k, eff_cooldown(k)))]),
                ev([isov("PowerButton", "Row", "=", row), isv("Slot%d" % j, "=", num), isv(k + "_Time", ">", "0")],
                   [A("ChangeColor", "PowerButton", q("255;240;120"))]),
                ev([isov("PowerButton", "Row", "=", row), isv("Slot%d" % j, "=", num), isv(k + "_Time", "<=", "0"),
                    isv(k + "_Cool", "<=", "0")], [A("ChangeColor", "PowerButton", q("255;255;255"))]),
                ev([isov("PowerButton", "Row", "=", row), isv("Slot%d" % j, "=", num), isv(k + "_Time", "<=", "0"),
                    isv(k + "_Cool", ">", "0")], [A("ChangeColor", "PowerButton", q("150;150;150"))]),
            ]
    btn += [comment("Jammed by a JAM block (HazardSystem's JamLeft): every button blue and fully shaded."),
            ev([isv("JamLeft", ">", "0")], [A("ChangeColor", "PowerButton", q("90;130;255")),
                A("ResizableCapability::ResizableBehavior::SetHeight", "PowerShade", "Resizable", "=", "60")])]
    out.append(group("Buttons: shade = recharge left, yellow = active", btn))
    return out


def tower_controller():
    return [
        comment("TOWER CONTROLLER - owns: TowerStep, Blocked.\n"
                "The tower drives right at Tuning.TowerSpeed. Each frame it moves, and if its collision mask "
                "(the chassis, 44 x 80 px) now overlaps any surviving Cell it moves back and counts as blocked. "
                "A step is at most TowerSpeed x MaxFrameTime (about 4 px), smaller than a cell, so it can never "
                "skip through one. The tower fits through an opening at least 7 cells (84 px) high."),
        comment("The look chosen in the GARAGE (GarageSystem's Skin): one animation per skin."),
        ev([cmp(V("Skin"), "!=", V("TowerSkinShown"))], [setv("TowerSkinShown", "=", V("Skin")),
                A("AnimatableCapability::AnimatableBehavior::SetIndex", "Tower", "Animation", "=", V("Skin"))]),
        ev([iss("State", q("Run"))], [
            setv("TowerStep", "=", "%s * %s" % (V("TowerSpeed"), DT)),
            setv("Blocked", "=", "0"),
            A("MettreX", "Tower", "+", V("TowerStep")),
        ], [
            ev([C("CollisionNP", "Tower", "Cell", "")], [
                A("MettreX", "Tower", "-", V("TowerStep")),
                setv("Blocked", "=", "1"),
            ], [
                comment("The pieces holding the tower up blink red, so a single leftover piece is easy to spot "
                        "(ObstacleGrid's hit-flash timer turns them back)."),
                ev([cmp("sin(TimeFromStart() * 10)", ">", "0")], [
                    A("TiledSpriteObject::SetColor", "Cell", q("255;110;90")),
                    A("ResetObjectTimer", "Cell", q("flash")),
                    setov("Cell", "Flash", "=", "1"),
                    setv("BlockBlinks", "+", "1"),
                ]),
            ]),
            ev([isv("Blocked", "=", "0")],
               [A("AnimatableCapability::AnimatableBehavior::PlayAnimation", "Tower", "Animation")]),
            ev([isv("Blocked", "=", "1")],
               [A("AnimatableCapability::AnimatableBehavior::PauseAnimation", "Tower", "Animation")]),
        ]),
    ]


def turret_controller():
    pivot_x = 'Tower.PointX("TurretMount")'
    pivot_y = 'Tower.PointY("TurretMount")'
    maxdown = tune("TurretMaxDown")
    return [
        comment("TURRET CONTROLLER - owns: PivotX/Y, AimX/Y, TargetAngle, TurretAngle, InputTouch, "
                "LastTouchTime, HasAimed, AimHeld, AimFollow, AimTouch, TouchIdx, TouchIdx2, Firing, FireCooldown, AimOffset, ShotsFired.\n"
                "Mouse: the cursor is the aim point, hold the left button to fire.\n"
                "Touch: press anywhere below the top bar and drag; the aim point is AimOffset px above the finger "
                "so the target stays visible (change it with the AIM button, saved in storage).\n"
                "The turret pivots on the Tower sprite's point TurretMount (move it in the sprite editor to match "
                "the art). The turret and bullets never collide with the tower: bullets only ray-cast against "
                "Cells and are drawn above the tower. The angle is kept between straight left (-180), up, and "
                "TurretMaxDown (88 = almost straight down, in front), turning through the top only."),
        group("Settings", [
            ev([C("SceneJustBegins")], [setv("AimOffset", "=", tune("AimOffsetDefault"))]),
            comment("A saved offset (PlatformBridge loads it; 0 = never saved, keep the default)."),
            ev([isv("SaveLoaded", "=", "1"), isv("Restored_AimOffset", "=", "0")], [setv("Restored_AimOffset", "=", "1")], [
                ev([cmp(saved("aim"), ">", "0")], [setv("AimOffset", "=", saved("aim"))]),
            ]),
            ev([C("MouseButtonFromTextReleased", q("Left")), C("IsCursorOnObject", "OffsetButton"),
                iss("State", q("Run"))], [
                setv("AimOffset", "+", tune("AimOffsetStep")),
            ], [
                ev([isv("AimOffset", ">", tune("AimOffsetMax"))], [setv("AimOffset", "=", "0")]),
            ]),
            ev([], [set_text("OffsetText", '"AIM +" + ToString(Variable(AimOffset))')]),
        ]),
        group("Touch or mouse?", [
            comment("A real touch switches to touch aiming. A mouse press switches back, unless a finger was "
                    "down in the last second (phones also send an imitation mouse click after a tap)."),
            ev([C("HasAnyTouchStarted")], [setv("InputTouch", "=", "1"), setv("HasAimed", "=", "1")]),
            ev([isv("InputTouch", "=", "1"), C("MouseButtonFromTextPressed", q("Left"))],
               [setv("LastTouchTime", "=", "TimeFromStart()")]),
            ev([C("HasAnyTouchOrMouseStarted"), C("HasAnyTouchStarted", inv=True),
                cmp("TimeFromStart() - Variable(LastTouchTime)", ">", "1")],
               [setv("InputTouch", "=", "0"), setv("HasAimed", "=", "1")]),
            ev([isv("HasAimed", "=", "0"), cmp('CursorX("UI", 0) + CursorY("UI", 0)', ">", "0")],
               [setv("HasAimed", "=", "1")]),
        ]),
        group("Aim", [
            comment("CursorX/CursorY of the base layer are world coordinates: they already include the "
                    "camera scroll, so the aim stays exact while the world moves."),
            ev([], [setv("PivotX", "=", pivot_x), setv("PivotY", "=", pivot_y)]),
            comment("AimHeld: a press that STARTED in the play area keeps aiming and firing wherever the finger "
                    "goes (into the button strip or the top bar) until it is lifted, so low shots work."),
            comment("Mouse: the cursor aims; the left button held (pressed in the play area) fires."),
            ev([isv("InputTouch", "=", "0"), C("HasAnyTouchOrMouseStarted"), isv("InfoOpen", "=", "0"), cmp('CursorY("UI", 0)', ">", "96 + Variable(UiTop)"),
                cmp('CursorY("UI", 0)', "<", tune("ButtonStripY") + " + Variable(UiBottom)"),
                C("IsCursorOnObject", "BoostButton", inv=True)], [setv("AimHeld", "=", "1")]),
            ev([isv("InputTouch", "=", "0"), C("MouseButtonFromTextPressed", q("Left"), inv=True)], [setv("AimHeld", "=", "0")]),
            comment("Otherwise clicks in the button strip at the bottom (Tuning.ButtonStripY) don't move the aim."),
            ev([isv("InputTouch", "=", "0"), cmp('CursorY("UI", 0)', "<", tune("ButtonStripY") + " + Variable(UiBottom)")], [setv("AimFollow", "=", "1")]),
            ev([isv("InputTouch", "=", "0"), isv("AimHeld", "=", "1")], [setv("AimFollow", "=", "1")]),
            ev([isv("AimFollow", "=", "1")], [setv("AimFollow", "=", "0"),
                setv("AimX", "=", 'CursorX("", 0)'),
                setv("AimY", "=", 'CursorY("", 0)'),
            ]),
            comment("Touch: like a virtual joystick, the finger that STARTED in the play area is the aim finger "
                    "(AimTouch, its touch id). Only that finger moves the aim and fires, wherever it goes, until it is "
                    "lifted. Other fingers (tapping a power button) never move the aim or stop the firing. GDevelop "
                    "moves its one 'cursor' to the latest finger and releases the simulated mouse button when ANY finger "
                    "lifts, so touch aiming never reads the cursor or the mouse button."),
            ev([isv("InputTouch", "=", "1"), isv("AimTouch", ">", "0"), C("HasTouchEnded", "Variable(AimTouch)")],
               [setv("AimTouch", "=", "0"), setv("AimHeld", "=", "0")]),
            ev([isv("InputTouch", "=", "1"), isv("InfoOpen", "=", "0")], [setv("TouchIdx", "=", "0")], [
                repeat("StartedTouchOrMouseCount()", [setv("TouchIdx2", "=", "StartedTouchOrMouseId(Variable(TouchIdx))")], [
                    ev([isv("TouchIdx2", ">", "1"),
                        cmp('TouchY(Variable(TouchIdx2), "UI", 0)', ">", "96 + Variable(UiTop)"),
                        cmp('TouchY(Variable(TouchIdx2), "UI", 0)', "<", tune("ButtonStripY") + " + Variable(UiBottom)"),
                        isv("BoostTouch", "!=", "Variable(TouchIdx2)")],
                       [setv("AimTouch", "=", "Variable(TouchIdx2)"), setv("AimHeld", "=", "1")]),
                    ev([], [setv("TouchIdx", "+", "1")]),
                ]),
            ]),
            ev([isv("InputTouch", "=", "1"), isv("AimHeld", "=", "1"), isv("AimTouch", ">", "0")], [
                setv("AimX", "=", 'TouchX(Variable(AimTouch), "", 0)'),
                setv("AimY", "=", 'TouchY(Variable(AimTouch), "", 0) - Variable(AimOffset)'),
            ]),
            comment("Switching from mouse to touch (or back) drops the aim finger."),
            ev([isv("InputTouch", "=", "0")], [setv("AimTouch", "=", "0")]),
            ev([isv("HasAimed", "=", "0")], [
                setv("AimX", "=", "Variable(PivotX) + 200"),
                setv("AimY", "=", "Variable(PivotY)"),
            ]),
            ev([], [setv("TargetAngle", "=",
                         "ToDeg(atan2(Variable(AimY) - Variable(PivotY), Variable(AimX) - Variable(PivotX)))")]),
            comment("Down-and-back angles (aiming under or behind the tower) snap to the nearest allowed one."),
            ev([isv("TargetAngle", ">", maxdown), isv("TargetAngle", "<", "134")],
               [setv("TargetAngle", "=", maxdown)]),
            ev([isv("TargetAngle", ">=", "134")], [setv("TargetAngle", "=", "-180")]),
            ev([], [
                setv("TurretAngle", "+",
                     "clamp(Variable(TargetAngle) - Variable(TurretAngle), -%s * %s, %s * %s)"
                     % (tune("TurretTurnSpeed"), DT, tune("TurretTurnSpeed"), DT)),
                set_xy("Turret", V("PivotX"), V("PivotY")),
                A("SetAngle", "Turret", "=", V("TurretAngle")),
                set_xy("Crosshair", V("AimX"), V("AimY")),
            ]),
        ]),
        group("Fire", [
            ev([], [setv("Firing", "=", "0"), setv("FireCooldown", "-", DT)]),
            ev([iss("State", q("Run")), isv("HasAimed", "=", "1"), isv("AimHeld", "=", "1"),
                isv("Laser_Time", "<=", "0"), isv("Paused", "=", "0"), isv("InfoOpen", "=", "0")], [setv("Firing", "=", "1")]),
            ev([isv("Firing", "=", "0"), isv("FireCooldown", "<", "0")], [setv("FireCooldown", "=", "0")]),
            ev([isv("Firing", "=", "1"), isv("FireCooldown", "<=", "0")], [
                setv("FireCooldown", "+", "1 / %s" % V("FireRate")),
                setv("ShotsFired", "+", "1"),
                A("Create", "Bullet", V("PivotX"), V("PivotY"), q("")),
                A("SetAngle", "Bullet", "=", "Variable(TurretAngle) + RandomFloatInRange(-Variable(Spread), Variable(Spread))"),
                setov("Bullet", "Extra", "=", tune("BarrelLength")),
                A("SetZOrder", "Bullet", "=", "22"),
                A("Show", "MuzzleFlash"),
                A("ResetObjectTimer", "MuzzleFlash", q("shown")),
            ]),
            ev([], [
                set_xy("MuzzleFlash", "Variable(PivotX) + cos(ToRad(Variable(TurretAngle))) * %s" % tune("BarrelLength"),
                       "Variable(PivotY) + sin(ToRad(Variable(TurretAngle))) * %s" % tune("BarrelLength")),
                A("SetAngle", "MuzzleFlash", "=", V("TurretAngle")),
            ]),
            ev([C("CompareObjectTimer", "MuzzleFlash", q("shown"), ">", "0.05")], [A("Hide", "MuzzleFlash")]),
        ]),
    ]


def special_break_events():
    """Phase 4 materials: what extra happens when such a cell breaks."""
    out = []
    mat = lambda m: C("StringObjectVariable", "Cell", "Material", "=", q(m))
    if "Explosive" in DATA["Materials"]:
        out.append(ev([mat("Explosive")], [
            A("Create", "Blast", "Cell.CenterX()", "Cell.CenterY()", q("")),
            A("SetZOrder", "Blast", "=", "28"),
            A("ResizableCapability::ResizableBehavior::SetSize", "Blast", "Resizable",
              "%s * 2" % tune("ExplosionRadius"), "%s * 2" % tune("ExplosionRadius")),
            setv("Explosions", "+", "1"),
        ], [
            comment("Everything within ExplosionRadius takes ExplosionDamage; explosives it breaks go off next "
                    "frame (a chain reaction)."),
            ev([C("PickAllInstances", "Cell"), C("Distance", "Cell", "Blast", tune("ExplosionRadius"))],
               [setov("Cell", "HP", "-", tune("ExplosionDamage"))]),
        ]))
    if "Fracture" in DATA["Materials"]:
        out.append(ev([mat("Fracture")], [
            setv("FX", "=", "Cell.X()"), setv("FY", "=", "Cell.Y()"), setv("FB", "=", "Cell.Variable(Batch)"),
            setv("Fractures", "+", "1"),
        ], [
            comment("A fracture point holds up its section: every cell of the same formation above it, within "
                    "FractureReach px to either side, collapses (breaks next frame)."),
            ev([C("PickAllInstances", "Cell"), isov("Cell", "Batch", "=", V("FB")), C("PosY", "Cell", "<", V("FY")),
                C("PosX", "Cell", ">=", "Variable(FX) - %s" % tune("FractureReach")),
                C("PosX", "Cell", "<=", "Variable(FX) + %s" % tune("FractureReach"))],
               [setov("Cell", "HP", "=", "0")]),
        ]))
    for m, info in HAZARDS:
        counter = {"Tar": "TarHits", "Jam": "JamHits"}.get(info.get("Special"), "GasCansBroken")
        out.append(ev([mat(m)], [setv(counter, "+", "1"), setv("HazX", "=", "Cell.CenterX()"), setv("HazY", "=", "Cell.CenterY()")]))
    if "Growth" in DATA["Materials"]:
        out.append(ev([mat("Growth")], [
            A("Create", "Regrowth", "Cell.X()", "Cell.Y()", q("")),
            setov("Regrowth", "Batch", "=", "Cell.Variable(Batch)"),
            setov("Regrowth", "FormIdx", "=", "Cell.Variable(FormIdx)"),
            setov("Regrowth", "SliceX", "=", "Cell.Variable(SliceX)"),
            setov("Regrowth", "SliceY", "=", "Cell.Variable(SliceY)"),
            A("SetZOrder", "Regrowth", "=", "9"),
        ]))
    return out


def regrowth_events():
    """Growth cells come back RegrowTime s after breaking, while a Core of their formation survives."""
    if "Growth" not in DATA["Materials"]:
        return []
    pictures = [ev([isov("Cell", "FormIdx", "=", str(i))],
                   [A("TiledSpriteObject::SetImageFromResource", "Cell", f["Texture"]),
                    A("TiledSpriteObject::XOffset", "Cell", "=", "Cell.Variable(SliceX)"),
                    A("TiledSpriteObject::YOffset", "Cell", "=", "Cell.Variable(SliceY)")])
                for i, f in enumerate(ALL_FORMATIONS) if f["Texture"]]
    return [group("Regrowing growth (while its Core lives)", [
        foreach("Regrowth", [], [setov("Regrowth", "Life", "+", DT), setv("CoreAlive", "=", "0"),
                                 setv("RegrowBlocked", "=", "0")], [
            ev([C("StringObjectVariable", "Cell", "Material", "=", q("Core")),
                isov("Cell", "Batch", "=", "Regrowth.Variable(Batch)")], [setv("CoreAlive", "=", "1")]),
            ev([cmp("Regrowth.X() + 12", ">", "Tower.X() - 22"), cmp("Regrowth.X()", "<", "Tower.X() + %s" % (FRONT - 0.5)),
                cmp("Regrowth.Y() + 12", ">", "Tower.Y() - 80")], [setv("RegrowBlocked", "=", "1")]),
            ev([isov("Regrowth", "Life", ">", tune("RegrowTime")), isv("CoreAlive", "=", "0")],
               [A("Delete", "Regrowth")]),
            comment("Wait while the tower is in the way (a cell growing into the tower would trap it)."),
            ev([isov("Regrowth", "Life", ">", tune("RegrowTime")), isv("CoreAlive", "=", "1"),
                isv("RegrowBlocked", "=", "0")], [
                A("Create", "Cell", "Regrowth.X()", "Regrowth.Y()", q("")),
                A("SetStringObjectVariable", "Cell", "Material", "=", q("Growth")),
                setov("Cell", "MaxHP", "=", "GlobalVariable(Materials.Growth.HP)"),
                setov("Cell", "HP", "=", "GlobalVariable(Materials.Growth.HP)"),
                setov("Cell", "Batch", "=", "Regrowth.Variable(Batch)"),
                setov("Cell", "FormIdx", "=", "Regrowth.Variable(FormIdx)"),
                setov("Cell", "SliceX", "=", "Regrowth.Variable(SliceX)"),
                setov("Cell", "SliceY", "=", "Regrowth.Variable(SliceY)"),
                setov("Cell", "Regrown", "=", "1"),
                A("SetZOrder", "Cell", "=", "10"),
                A("TiledSpriteObject::SetImageFromResource", "Cell", DATA["Materials"]["Growth"]["Tile"]),
                setv("Regrowths", "+", "1"),
                A("Delete", "Regrowth"),
            ], [ev([cmp("GlobalVariable(Formations[Cell.Variable(FormIdx)].Art)", "=", "1")], [], pictures)]),
        ]),
        ev([C("PosX", "Regrowth", "<", "%s - %s - 60" % (CAM_X, HALF_W))], [A("Delete", "Regrowth")]),
    ])]


def break_children():
    """What happens when a cell breaks (ObstacleGrid runs this for every cell whose HP reached 0)."""
    return special_break_events() + [
                    ev([C("LinkedObjects::PickObjectsLinkedTo", "Crack", "Cell")], [A("Delete", "Crack")]),
                    ev([C("LinkedObjects::PickObjectsLinkedTo", "HazardMark", "Cell")], [A("Delete", "HazardMark")]),
                    comment("A gem is released only when the cell holding it breaks; GemSystem takes it from here."),
                    ev([isov("Cell", "Gem", ">", "0")], [
                        A("Create", "Gem", "Cell.CenterX()", "Cell.CenterY()", q("")),
                        setov("Gem", "Type", "=", "Cell.Variable(Gem)"),
                        setov("Gem", "VX", "=", "RandomFloatInRange(-40, 90)"),
                        setov("Gem", "VY", "=", "RandomFloatInRange(-280, -170)"),
                        A("SetZOrder", "Gem", "=", "27"),
                        A("AnimatableCapability::AnimatableBehavior::SetIndex", "Gem", "Animation", "=",
                          "Gem.Variable(Type) - 1"),
                        setv("GemsReleased", "+", "1"),
                    ], [ev([C("LinkedObjects::PickObjectsLinkedTo", "GemMark", "Cell")], [A("Delete", "GemMark")])]
                       + [ev([isov("Gem", "Type", "=", str(i + 1))], [setov("Gem", "Value", "=", "GlobalVariable(Gems.%s.Value)" % n)])
                          for i, (n, _) in enumerate(GEM_TYPES)]),
                    repeat("3", [
                        A("Create", "Debris", "Cell.CenterX()", "Cell.CenterY()", q("")),
                        A("ChangeColor", "Debris",
                          "GlobalVariableString(Materials[Cell.VariableString(Material)].DebrisColor)"),
                        setov("Debris", "VX", "=", "RandomFloatInRange(-60, 160)"),
                        setov("Debris", "VY", "=", "RandomFloatInRange(-260, -60)"),
                        A("SetZOrder", "Debris", "=", "25"),
                        A("AnimatableCapability::AnimatableBehavior::SetIndex", "Debris", "Animation", "=",
                          "RandomInRange(0, %d)" % (len(anim("debris")) - 1)),
                        A("ChangeScale", "Debris", "=", str(DEBRIS_SCALE)),
                    ]),
                    ev([], [A("Delete", "Cell")]),
                    ]


def projectile_system():
    return [
        comment("PROJECTILE SYSTEM - owns: BulletStep, BulletHit, HitX, HitY.\n"
                "Bullets are moved by a ray, not by forces: each frame a ray is cast from the bullet along its "
                "path for the distance it travels this frame (BulletSpeed x Dt). The first Cell the ray meets is "
                "hit - only that one - so a fast bullet can never pass through a thin cell. A new bullet starts "
                "at the turret pivot and its first ray also covers the barrel (Extra), so it leaves at the muzzle "
                "and still hits a cell touching the barrel."),
        ev([], [setv("BulletStep", "=", "%s * %s" % (tune("BulletSpeed"), DT))]),
        foreach("Bullet", [], [setv("BulletHit", "=", "0")], [
            ev([C("Raycast", "Cell", "Bullet.X()", "Bullet.Y()", "Bullet.Angle()",
                  "Variable(BulletStep) + Bullet.Variable(Extra)", "HitX", "HitY")], [
                setv("BulletHit", "=", "1"),
                setv("ShotsHit", "+", "1"),
                setov("Cell", "HP", "-", V("Damage")),
                A("Create", "Spark", V("HitX"), V("HitY"), q("")),
                A("SetZOrder", "Spark", "=", "26"),
                A("Delete", "Bullet"),
            ], [
                ev([isov("Cell", "HP", ">", "0")], [
                    A("TiledSpriteObject::SetColor", "Cell", q("255;170;140")),
                    A("ResetObjectTimer", "Cell", q("flash")),
                    setov("Cell", "Flash", "=", "1"),
                    setov("Cell", "Stage", "=",
                          "min(2, floor((1 - Cell.Variable(HP) / Cell.Variable(MaxHP)) * 3))"),
                ], [
                    comment("Damage shows as a crack overlay (one shared image for every material and picture), "
                            "linked to its cell so it goes when the cell goes."),
                    ev([isov("Cell", "Stage", ">=", "1"), isov("Cell", "HasCrack", "=", "0")], [
                        A("Create", "Crack", "Cell.X()", "Cell.Y()", q("")),
                        A("SetZOrder", "Crack", "=", "11"),
                        A("LinkedObjects::LinkObjects", "Cell", "Crack"),
                        setov("Cell", "HasCrack", "=", "1"),
                    ]),
                    ev([C("LinkedObjects::PickObjectsLinkedTo", "Crack", "Cell")],
                       [set_anim("Crack", '"Crack" + ToString(Cell.Variable(Stage))')]),
                ]),
            ]),
            ev([isv("BulletHit", "=", "0")], [
                set_xy("Bullet",
                       "Bullet.X() + cos(ToRad(Bullet.Angle())) * (Variable(BulletStep) + Bullet.Variable(Extra))",
                       "Bullet.Y() + sin(ToRad(Bullet.Angle())) * (Variable(BulletStep) + Bullet.Variable(Extra))"),
                setov("Bullet", "Extra", "=", "0"),
            ]),
        ]),
        group("Bullets that leave the play area", [
            ev([C("PosY", "Bullet", ">", GROUND)], [
                A("Create", "Spark", "Bullet.X()", GROUND, q("")),
                A("SetZOrder", "Spark", "=", "26"),
                A("Delete", "Bullet"),
            ]),
            ev([C("PosX", "Bullet", ">", "%s + %s + 50" % (CAM_X, HALF_W))], [A("Delete", "Bullet")]),
            ev([C("PosX", "Bullet", "<", "%s - %s - 50" % (CAM_X, HALF_W))], [A("Delete", "Bullet")]),
            ev([C("PosY", "Bullet", "<", "-60")], [A("Delete", "Bullet")]),
        ]),
    ]


def obstacle_grid():
    return [
        comment("OBSTACLE GRID - owns: CellsDestroyed, CellsSpawned, the Cell object variables (HP, MaxHP, "
                "Material, Flash) and the hit effects.\n"
                "Every Cell is its own 12 x 12 object with its own collision box, so a destroyed cell stops "
                "blocking at once and the tower can drive through any tunnel big enough for its chassis. "
                "Damage is shown by a Crack overlay (animations Crack1, Crack2) linked to the cell."),
        group("Break cells with no HP left (bullets, rockets, ram, laser)", [
            comment("Every damage source only lowers Cell.HP; this one place breaks the cells: crack and gem mark "
                    "removed, the gem released, debris thrown, the cell deleted."),
            ev([isov("Cell", "HP", "<=", "0")], [], [
                foreach("Cell", [], [setv("CellsDestroyed", "+", "1"), setv("BrokenHP", "+", "Cell.Variable(MaxHP)")],
                        break_children()),
            ]),
        ]),
        *regrowth_events(),
        group("Hit flash", [
            ev([isov("Cell", "Flash", "=", "1"), C("CompareObjectTimer", "Cell", q("flash"), ">", "0.06")],
               [A("TiledSpriteObject::SetColor", "Cell", q("255;255;255")), setov("Cell", "Flash", "=", "0")]),
        ]),
        group("Debris and sparks", [
            ev([], [
                setov("Debris", "VY", "+", "900 * %s" % DT),
                set_xy("Debris", "Debris.X() + Debris.Variable(VX) * %s" % DT,
                       "Debris.Y() + Debris.Variable(VY) * %s" % DT),
                setov("Debris", "Life", "+", DT),
                setov("Spark", "Life", "+", DT),
            ]),
            ev([isov("Debris", "Life", ">", "0.7")], [A("Delete", "Debris")]),
            ev([C("PosY", "Debris", ">", GROUND)], [A("Delete", "Debris")]),
            ev([isov("Spark", "Life", ">", str(SPARK_LIFE))], [A("Delete", "Spark")]),
        ]),
    ]


def gem_system():
    tcx, tcy = "Tower.X()", "Tower.Y() - 48"
    return [
        comment("GEM SYSTEM - owns: RunGems, TotalGems, GemsCollected, GemsLost, GemsSaved, GemDX/DY/Dist/Step and the "
                "Gem / GemPopup objects once a gem is released (ProjectileSystem creates it when its cell breaks).\n"
                "A released gem pops out, falls and bounces on the ground. Once within Tuning.PickupRadius of the "
                "tower's centre it flies to the tower and its value is added to the run (no tapping). Gems left "
                "behind the screen are lost. At game over the run's gems are added to TotalGems (storage)."),
        restore("gems", "TotalGems"),
        foreach("Gem", [], [], [
            ev([isov("Gem", "Magnet", "=", "0")], [
                setov("Gem", "VY", "+", "%s * %s" % (tune("GemGravity"), DT)),
                set_xy("Gem", "Gem.X() + Gem.Variable(VX) * %s" % DT, "Gem.Y() + Gem.Variable(VY) * %s" % DT),
            ], [
                ev([C("PosY", "Gem", ">", "%s - 6" % GROUND)], [
                    set_xy("Gem", "Gem.X()", "%s - 6" % GROUND),
                    setov("Gem", "VY", "=", "-Gem.Variable(VY) * %s" % tune("GemBounce")),
                    setov("Gem", "VX", "*", "0.7"),
                ], [
                    ev([cmp("abs(Gem.Variable(VY))", "<", "60")], [setov("Gem", "VY", "=", "0"), setov("Gem", "VX", "=", "0")]),
                ]),
            ]),
            ev([], [
                setv("GemDX", "=", "%s - Gem.X()" % tcx),
                setv("GemDY", "=", "%s - Gem.Y()" % tcy),
                setv("GemDist", "=", "sqrt(Variable(GemDX) * Variable(GemDX) + Variable(GemDY) * Variable(GemDY))"),
            ]),
            ev([isov("Gem", "Magnet", "=", "0"), isv("GemDist", "<", V("PickupRadius")), iss("State", q("Run"))], [
                setov("Gem", "Magnet", "=", "1"), setov("Gem", "Speed", "=", tune("GemMagnetSpeed")),
            ]),
            ev([isov("Gem", "Magnet", "=", "1"), isv("GemDist", "<", "14")], [
                setv("RunGems", "+", "Gem.Variable(Value)"),
                setv("GemsCollected", "+", "1"),
                A("Create", "GemPopup", "Tower.X() - 10", "Tower.Y() - 120", q("")),
                set_text("GemPopup", '"+" + ToString(Gem.Variable(Value))'),
                A("SetZOrder", "GemPopup", "=", "60"),
                A("Delete", "Gem"),
            ]),
            ev([isov("Gem", "Magnet", "=", "1"), isv("GemDist", ">=", "14")], [
                setov("Gem", "Speed", "+", "%s * %s" % (tune("GemMagnetAccel"), DT)),
                setv("GemStep", "=", "min(Variable(GemDist), Gem.Variable(Speed) * %s)" % DT),
                set_xy("Gem", "Gem.X() + Variable(GemDX) / Variable(GemDist) * Variable(GemStep)",
                       "Gem.Y() + Variable(GemDY) / Variable(GemDist) * Variable(GemStep)"),
            ]),
        ]),
        comment("Magnet pulse (PowerUps counts MagnetPulses): every loose gem within reach flies in."),
        ev([cmp(V("MagnetPulses"), ">", V("MagnetPulsesApplied"))], [setv("MagnetPulsesApplied", "=", V("MagnetPulses"))], [
            ev([C("PosX", "Gem", ">", "Tower.X() - %s * %s" % (mod("MagnetRadius"), tune("PixelsPerMeter"))),
                C("PosX", "Gem", "<", "Tower.X() + %s * %s" % (mod("MagnetRadius"), tune("PixelsPerMeter")))],
               [setov("Gem", "Magnet", "=", "1"), setov("Gem", "Speed", "=", tune("GemMagnetSpeed")),
                setv("GemsMagnetised", "+", "1")]),
        ]),
        ev([C("PosX", "Gem", "<", "%s - %s - 60" % (CAM_X, HALF_W))], [setv("GemsLost", "+", "1"), A("Delete", "Gem")]),
        comment("Gems spent in the shop (ShopSystem counts GemsSpent)."),
        comment("Bonus gems from SMASH combos (ComboSystem) and missions (MissionSystem) join the run's gems."),
        ev([cmp(V("ComboGems"), ">", V("ComboGemsApplied"))],
           [setv("RunGems", "+", "Variable(ComboGems) - Variable(ComboGemsApplied)"), setv("ComboGemsApplied", "=", V("ComboGems"))]),
        ev([cmp(V("MissionGems"), ">", V("MissionGemsApplied"))],
           [setv("RunGems", "+", "Variable(MissionGems) - Variable(MissionGemsApplied)"), setv("MissionGemsApplied", "=", V("MissionGems"))]),
        ev([cmp(V("GemsSpent"), ">", V("GemsSpentApplied"))],
           [setv("TotalGems", "-", "Variable(GemsSpent) - Variable(GemsSpentApplied)"), setv("GemsSpentApplied", "=", V("GemsSpent"))]),
        group("x2 gems for a rewarded ad (game-over screen, once per run)", [
            ev([iss("State", q("Over")), isv("GemsSaved", "=", "1"), isv("RewardedOK", "=", "1"), isv("DoubleUsed", "=", "0"),
                cmp(V("RunGems"), ">", "0")], [A("Show", "DoubleButton"), A("Show", "DoubleText")]),
            ev([isv("DoubleUsed", "!=", "0")], [A("Hide", "DoubleButton"), A("Hide", "DoubleText")]),
            ev([isv("RewardedOK", "=", "0")], [A("Hide", "DoubleButton"), A("Hide", "DoubleText")]),
            ev([iss("State", q("Over")), isv("DoubleUsed", "=", "0"), isv("MenuOpen", "=", "0"), isv("GarageOpen", "=", "0"), isv("OverTime", ">", "0.5"),
                C("MouseButtonFromTextReleased", q("Left")), C("IsCursorOnObject", "DoubleButton"), C("Visible", "DoubleButton")],
               [setv("DoubleWanted", "+", "1"), setv("DoubleUsed", "=", "2"), setv("DoubleEndsAtAsk", "=", V("RewardEnds"))]),
            ev([cmp(V("DoublesGranted"), ">", V("DoublesApplied"))],
               [setv("DoublesApplied", "=", V("DoublesGranted")), setv("TotalGems", "+", V("RunGems")), setv("DoubleUsed", "=", "1"),
                set_text("GemsResultText", '"GEMS  +" + ToString(Variable(RunGems)) + " x2   (TOTAL " + ToString(Variable(TotalGems)) + ")"')]),
            comment("Closed without the reward: the offer comes back."),
            ev([isv("DoubleUsed", "=", "2"), cmp(V("RewardEnds"), ">", V("DoubleEndsAtAsk"))], [setv("DoubleWait", "+", "TimeDelta()")], [
                ev([isv("DoubleWait", ">", "0.5")], [setv("DoubleUsed", "=", "0"), setv("DoubleWait", "=", "0")]),
            ]),
        ]),
        group("Gem popups", [
            ev([], [setov("GemPopup", "Life", "+", DT),
                    set_xy("GemPopup", "GemPopup.X()", "GemPopup.Y() - 50 * %s" % DT),
                    A("TextObject::Opacity", "GemPopup", "=", "255 * (1 - GemPopup.Variable(Life) / 0.8)")]),
            ev([isov("GemPopup", "Life", ">", "0.8")], [A("Delete", "GemPopup")]),
        ]),
        group("Bank the run's gems at game over", [
            ev([iss("State", q("Over")), isv("GemsSaved", "=", "0")], [
                setv("TotalGems", "+", V("RunGems")),
                setv("GemsSaved", "=", "1"),
                set_text("GemsResultText", '"GEMS  +" + ToString(Variable(RunGems)) + "   (TOTAL " + '
                                           'ToString(Variable(TotalGems)) + ")"'),
            ]),
        ]),
    ]


def region_manager():
    n = len(DATA["Regions"])
    nxt = "GlobalVariable(Regions[Variable(Region) + 1].Start)"
    return [
        comment("REGION MANAGER - owns: Region, RegionCloudSpeed, RegionGemChance, RegionHazardChance, RegionHazardMax, RegionBannerTime.\n"
                "The run passes through the regions in the global variable Regions (Start = distance in m). Each "
                "sets the gas speed, the chance a formation hides gems and the sky tint, and is announced by a "
                "banner."),
        ev([C("SceneJustBegins")], [setv("Region", "=", "0"), setv("RegionBannerTime", "=", "2.5")], [
            ev([], [set_text("RegionBanner", 'GlobalVariableString(Regions[0].Name)')]),
        ]),
        ev([isv("Region", "<", str(n - 1)), cmp(V("Distance"), ">=", nxt)],
           [setv("Region", "+", "1"), setv("RegionBannerTime", "=", "2.5"),
            set_text("RegionBanner", '"REGION " + ToString(Variable(Region) + 1) + ":  " + '
                                     'GlobalVariableString(Regions[Variable(Region)].Name)')]),
        ev([], [
            setv("RegionCloudSpeed", "=", "GlobalVariable(Regions[Variable(Region)].CloudSpeed)"),
            setv("RegionGemChance", "=", "GlobalVariable(Regions[Variable(Region)].GemChance)"),
            setv("RegionHazardChance", "=", "GlobalVariable(Regions[Variable(Region)].HazardChance)"),
            setv("RegionHazardMax", "=", "GlobalVariable(Regions[Variable(Region)].HazardMax)"),
            A("TiledSpriteObject::SetColor", "SkyWide", "GlobalVariableString(Regions[Variable(Region)].Tint)"),
            A("TiledSpriteObject::SetColor", "SkyTop", "GlobalVariableString(Regions[Variable(Region)].Tint)"),
            setv("RegionBannerTime", "=", "max(0, Variable(RegionBannerTime) - %s)" % DT),
            A("TextObject::Opacity", "RegionBanner", "=", "255 * min(1, Variable(RegionBannerTime))"),
            set_xy("RegionBanner", "270 - RegionBanner.Width() / 2", "190 + Variable(UiTop)"),
        ]),
    ]


def cloud_controller():
    return [
        comment("CLOUD CONTROLLER - owns: CloudX, CloudGap.\n"
                "The cloud is a wall of gas at world position CloudX (its right edge). It moves right at "
                "Tuning.CloudSpeed all the time, whatever the tower does; it starts Tuning.CloudStartGap px "
                "behind the back of the chassis. When it reaches the chassis the run ends."),
        ev([C("SceneJustBegins")], [setv("CloudX", "=", "Tower.X() - 22 - %s" % tune("CloudStartGap"))]),
        ev([iss("State", q("Run")), isv("Slow_Time", "<=", "0")],
           [setv("CloudX", "+", "%s * %s" % (V("RegionCloudSpeed"), DT))]),
        comment("Time slow (PowerUps): the gas crawls at Mods.SlowPower % of its speed."),
        ev([iss("State", q("Run")), isv("Slow_Time", ">", "0")],
           [setv("CloudX", "+", "%s * %s / 100 * %s" % (V("RegionCloudSpeed"), mod("SlowPower"), DT))]),
        comment("The gas catches up: beyond Tuning.GasCatchUpStartM m behind it gains GasCatchUpRate x the extra gap per "
                "second, so no lead lasts (a big lead shrinks fast, then the normal chase goes on)."),
        ev([iss("State", q("Run")), cmp("Tower.X() - 22 - Variable(CloudX)", ">", "%s * %s" % (tune("GasCatchUpStartM"), tune("PixelsPerMeter")))],
           [setv("CloudX", "+", "(Tower.X() - 22 - Variable(CloudX) - %s * %s) * %s * %s" % (tune("GasCatchUpStartM"), tune("PixelsPerMeter"), tune("GasCatchUpRate"), DT))]),
        comment("The gas blower (PowerUps) adds to GasPushTotal; push the cloud back by what's new."),
        ev([cmp(V("GasPushTotal"), ">", V("GasPushApplied"))],
           [setv("CloudX", "-", "Variable(GasPushTotal) - Variable(GasPushApplied)"),
            setv("GasPushApplied", "=", V("GasPushTotal"))]),
        comment("A broken GAS CAN (HazardSystem's StormPullTotal) pulls the gas closer, but never nearer than "
                "Tuning.HazardMinGapM m: a hazard costs ground, it does not end the run by itself."),
        ev([cmp(V("StormPullTotal"), ">", V("StormPullApplied"))],
           [setv("CloudX", "=", "max(Variable(CloudX), min(Variable(CloudX) + Variable(StormPullTotal) - Variable(StormPullApplied), "
                                "Tower.X() - 22 - %s * %s))" % (tune("HazardMinGapM"), tune("PixelsPerMeter"))),
            setv("StormPullApplied", "=", V("StormPullTotal"))]),
        comment("A revive (RunManager's RevivePush) blows the gas back the same way."),
        ev([cmp(V("RevivePush"), ">", V("RevivePushApplied"))],
           [setv("CloudX", "-", "Variable(RevivePush) - Variable(RevivePushApplied)"),
            setv("RevivePushApplied", "=", V("RevivePush"))]),
        comment("After the run ends the cloud rolls on a little to swallow the tower."),
        ev([iss("State", q("Over")), cmp(V("CloudX"), "<", "Tower.X() + 60")],
           [setv("CloudX", "+", "%s * 2 * %s" % (V("RegionCloudSpeed"), DT))]),
        ev([], [
            setv("CloudGap", "=", "Tower.X() - 22 - Variable(CloudX)"),
            set_xy("Cloud", V("CloudX"), "%s - %s - 20 + sin(TimeFromStart() * 1.7) * 8" % (WORLD_CY, HALF_H)),
            A("ResizableCapability::ResizableBehavior::SetHeight", "Cloud", "Resizable", "=", "SceneWindowHeight() + 40"),
            comment("The gas goes on behind its front: a band of the cloud's own colour fills the screen to its left."),
            set_xy("GasFill", "%s - %s - 20" % (CAM_X, HALF_W), "%s - %s - 20" % (WORLD_CY, HALF_H)),
            A("ResizableCapability::ResizableBehavior::SetSize", "GasFill", "Resizable",
              "max(1, Variable(CloudX) - %d - (%s - %s - 20) + 4)" % (CLOUD_ORIGIN[0] * CLOUD_SCALE, CAM_X, HALF_W), "SceneWindowHeight() + 40"),
        ]),
        ev([iss("State", q("Run")), isv("CloudGap", "<=", "0")], [sets("State", q("Dying"))]),
    ]


def camera_and_hud():
    warn = tune("WarningDistance")
    return [
        comment("CAMERA AND HUD - reads the other systems' variables, owns nothing else.\n"
                "The camera follows the tower horizontally with the tower in the left part of the screen "
                "(Tuning.CameraLead), so the next formations are visible. The ground is a tiled "
                "sprite that follows the camera."),
        comment("Wide screens (desktop, landscape): every layer is zoomed in by Tuning.LandscapeZoom, so the tower, the "
                "buildings and the text are bigger; the visible height is then 960 / Zoom design pixels (HALF_W/HALF_H "
                "everywhere are the zoomed visible half sizes). Portrait screens: Zoom 1."),
        ev([], [setv("Zoom", "=", "1")]),
        ev([cmp("SceneWindowWidth()", ">", "SceneWindowHeight() * %s" % tune("LandscapeAspect"))], [setv("Zoom", "=", tune("LandscapeZoom"))]),
        ev([], [
            A("SetCameraCenterX", "=", "Tower.X() + %s + Variable(ShakeX)" % tune("CameraLead"), q(""), "0"),
            comment("Any screen shape: the UI layer stays centred on the 540 x 960 design (480 = its middle), with the top "
                    "bar pinned to the top and the power buttons to the bottom. The world and the sky keep the ground at the "
                    "bottom of the screen (WORLD_CY: 480 at zoom 1)."),
            A("SetCameraCenterY", "=", WORLD_CY + " + Variable(ShakeY)", q(""), "0"),
            A("SetCameraCenterX", "=", "270", q("Sky"), "0"), A("SetCameraCenterY", "=", WORLD_CY, q("Sky"), "0"),
            A("SetCameraCenterX", "=", "270", q("UI"), "0"), A("SetCameraCenterY", "=", "480", q("UI"), "0"),
            A("ZoomCamera", "Variable(Zoom)", q(""), "0"), A("ZoomCamera", "Variable(Zoom)", q("Sky"), "0"),
            A("ZoomCamera", "Variable(Zoom)", q("UI"), "0"),
            comment("The ground covers the screen and slides its picture with the world. Any image width tiles seamlessly."),
            set_xy("Ground", "%s - %s" % (CAM_X, HALF_W), GROUND),
            A("TiledSpriteObject::XOffset", "Ground", "=", "%s - %s" % (CAM_X, HALF_W)),
            A("ResizableCapability::ResizableBehavior::SetWidth", "Ground", "Resizable", "=", "SceneWindowWidth() + 2"),
            set_xy("GroundFill", "%s - %s" % (CAM_X, HALF_W), "%s + %d" % (GROUND, GROUND_H)),
            A("ResizableCapability::ResizableBehavior::SetSize", "GroundFill", "Resizable", "SceneWindowWidth() + 2",
              "max(1, %s + %s - %s - %d)" % (WORLD_CY, HALF_H, GROUND, GROUND_H)),
            set_xy("SkyWide", "270 - %s" % HALF_W, "0"),
            A("TiledSpriteObject::XOffset", "SkyWide", "=", "270 - %s" % HALF_W),
            A("ResizableCapability::ResizableBehavior::SetWidth", "SkyWide", "Resizable", "=", "SceneWindowWidth() + 2"),
            set_xy("SkyTop", "270 - %s" % HALF_W, "%s - %s - 2" % (WORLD_CY, HALF_H)),
            A("ResizableCapability::ResizableBehavior::SetSize", "SkyTop", "Resizable", "SceneWindowWidth() + 2", "max(1, %s - %s + 4)" % (HALF_H, WORLD_CY)),
            setv("UiTopNew", "=", "480 - %s" % HALF_H), setv("UiBottomNew", "=", "%s - 480" % HALF_H),
        ]),
        ev([cmp(V("UiTopNew"), "!=", V("UiTop"))], [
            A("MettreY", "TopHUD", "+", "Variable(UiTopNew) - Variable(UiTop)"), setv("UiTop", "=", V("UiTopNew"))]),
        ev([cmp(V("UiBottomNew"), "!=", V("UiBottom"))], [
            A("MettreY", "BottomHUD", "+", "Variable(UiBottomNew) - Variable(UiBottom)"), setv("UiBottom", "=", V("UiBottomNew"))]),
        ev([], [
            set_xy("WarningEdge", "270 - %s" % HALF_W, "480 - %s" % HALF_H),
            A("ResizableCapability::ResizableBehavior::SetHeight", "WarningEdge", "Resizable", "=", "2 * %s" % HALF_H),
            set_xy("SlowTint", "270 - %s" % HALF_W, "480 - %s" % HALF_H),
            A("ResizableCapability::ResizableBehavior::SetSize", "SlowTint", "Resizable", "2 * %s" % HALF_W, "2 * %s" % HALF_H),
        ]),
        group("HUD", [
            ev([], [
                set_text("DistanceText", 'ToString(floor(Variable(Distance))) + " m"'),
                set_text("BestText", '"BEST " + ToString(Variable(BestDistance)) + " m"'),
                set_text("GasText", '"GAS " + ToString(max(0, floor(Variable(CloudGap) / %s))) + " m BEHIND"'
                         % tune("PixelsPerMeter")),
                set_opacity("WarningEdge",
                            "clamp((%s - Variable(CloudGap)) / %s, 0, 1) * (190 + 65 * sin(TimeFromStart() * 14))"
                            % (warn, warn)),
            ]),
            comment("The gas warning strip only shows during a run: hidden once the gas has caught the tower."),
            ev([iss("State", q("Run"))], [A("Show", "WarningEdge")]),
            ev([iss("State", q("Dying"))], [A("Hide", "WarningEdge")]),
            ev([iss("State", q("Over"))], [A("Hide", "WarningEdge")]),
            ev([], [set_text("GemText", '"GEMS " + ToString(Variable(RunGems))')]),
            comment("CREDITS is a small button in the bottom-right corner of the screen (any screen shape)."),
            ev([], [set_xy("CreditsButton", "270 + %s - CreditsButton.Width() - 10" % HALF_W, "480 + %s - CreditsButton.Height() - 10" % HALF_H)]),
            comment("Button labels sit in the middle of their buttons."),
            ev([], [set_xy(t, "%s.X() + (%s.Width() - %s.Width()) / 2" % (b, b, t), "%s.Y() + (%s.Height() - %s.Height()) / 2 - 2" % (b, b, t))
                    for b, t in (("RestartButton", "RestartText"), ("CreditsButton", "CreditsTitle"), ("ShopButton", "ShopButtonText"),
                                 ("LeaderButton", "LeaderTitle"), ("DoubleButton", "DoubleText"), ("ReviveButton", "ReviveText"),
                                 ("GiveUpButton", "GiveUpText"), ("ShopCloseButton", "ShopCloseText"), ("RerollButton", "RerollText"),
                                 ("SoundButton", "SoundText"), ("OffsetButton", "OffsetText"),
                                 ("InfoButton", "InfoButtonText"))]
                + [set_xy(t, "270 - %s.Width() / 2" % t, "%s.Y()" % t) for t in ("GameOverTitle", "DownTitle")]),
            ev([isv("CloudGap", "<", warn)], [A("TextObject::ChangeColor", "GasText", q("255;80;60"))]),
            ev([isv("CloudGap", ">=", warn)], [A("TextObject::ChangeColor", "GasText", q("200;235;150"))]),
            comment("Desktop: the AIM offset only matters for fingers, so its button is hidden; the power buttons show "
                    "their keys 1-3. Phones: no key labels."),
            ev([isv("TouchDevice", "=", "0")], [A("Hide", "OffsetButton"), A("Hide", "OffsetText")]),
            ev([isv("TouchDevice", "=", "1")], [A("Show", "OffsetButton"), A("Show", "OffsetText"), A("Hide", "PowerKey")]),
            ev([isv("TouchDevice", "=", "0")], [A("Show", "PowerKey")]),
            ev([isv("TouchDevice", "=", "0")], [], [ev([isov("PowerKey", "Row", "=", str(j)), isv("Slot%d" % (j + 1), "=", "0")], [A("Hide", "PowerKey")])
                                                    for j in range(int(T.get("ActiveSlots", 3)))] +
               [ev([isov("PowerKey", "Row", "=", str(j))], [set_text("PowerKey", q(str(j + 1)))]) for j in range(int(T.get("ActiveSlots", 3)))]),
            comment("The start prompt names the controls of this device (no mouse hints on phones)."),
            ev([isv("TouchDevice", "=", "1")], [set_text("HintText", q("TOUCH AND HOLD TO START\nDrag to aim, hold to fire"))]),
            ev([isv("TouchDevice", "=", "0")], [set_text("HintText", q("CLICK AND HOLD TO START\nMove the mouse to aim, hold to fire"))]),
            comment("Below the region banner (190 + UiTop) on every screen shape; the INFO panel hangs under the top bar."),
            ev([], [set_xy("HintText", "270 - HintText.Width() / 2", "max(380, Variable(UiTop) + 240)"),
                    set_xy("InfoPanel", "20", "110 + Variable(UiTop)"), set_xy("InfoText", "44", "132 + Variable(UiTop)")]),
            ev([iss("State", q("Run"))], [A("Hide", "HintText")]),
            ev([iss("State", q("Over"))], [A("Hide", "HintText")]),
        ]),
    ]


# Sound effects (art/third_party_audio/game/sfx_<name>.mp3) and the volume each plays at.
SFX_VOLUME = {"shoot": 22, "break": 30, "boom": 60, "rocket": 45, "mortar": 55, "laser": 55, "ram": 55, "drill": 55,
              "saw": 55, "overdrive": 55, "blower": 55, "shock": 70, "magnet": 60, "slow": 60, "drone": 35, "gem": 45,
              "levelup": 70, "pick": 55, "region": 60, "gameover": 70,
              "combo": 40, "mission": 60, "newbest": 70}
POWER_SFX = {"Ram": "ram", "Laser": "laser", "Overdrive": "overdrive", "Blower": "blower", "Shock": "shock",
             "Saw": "saw", "Drill": "drill", "Magnet": "magnet", "Slow": "slow"}  # Salvo/Mortar: per shot; Drone: loop
HAS_AUDIO = os.path.exists(os.path.join(ROOT, "art", "third_party_audio", "game", "sfx_shoot.mp3"))


def sfx(name):
    return A("PlaySound", "sfx_%s.mp3" % name, "no", str(SFX_VOLUME[name]), "1")


def heard(counter, name, throttle=None):
    """Play a sound when another system's counter goes up (AudioSystem keeps its own Heard_<counter>)."""
    conds = [cmp(V(counter), ">", V("Heard_" + counter))]
    if throttle:
        conds.append(isv("SndGap_" + counter, "<=", "0"))
    acts = [setv("Heard_" + counter, "=", V(counter)), sfx(name)]
    if throttle:
        acts.append(setv("SndGap_" + counter, "=", str(throttle)))
    out = [ev(conds, acts)]
    if throttle:
        out.insert(0, ev([], [setv("SndGap_" + counter, "-", "TimeDelta()")]))
    return out


AUDIO_COUNTERS = ["ShotsFired", "CellsDestroyed", "RocketsFired", "ShellsFired", "Blasts", "MortarBlasts", "Explosions",
                  "GemsCollected", "LevelUps", "Region", "BoostsUsed", "ComboTiers", "NewBestHits", "MissionsCompleted", "SkinBuys", "GasCansBroken", "TarHits", "JamHits"] + ["Used_" + k for k in POWER_SFX]


def audio_system():
    if not HAS_AUDIO:
        return [comment("AUDIO SYSTEM - no sound files yet (art/third_party_audio/game).")]
    out = [
        comment("AUDIO SYSTEM - owns: Muted, Heard_<counter>, SndGap_<counter>, WasPaused, OverSound, CreditsOpen and "
                "the SoundButton, SoundText, CreditsButton, CreditsText and CreditsPanel objects.\n"
                "It only listens: every sound plays when a counter that another system keeps goes up (shots, broken "
                "pieces, blasts, gems, level-ups, regions, each power's Used_<Power>). Music: Act of War during the "
                "run, Iron Wasteland on the game-over screen (both by Alexandr Zhelanov, CC BY). Sound effects: "
                "Juhani Junkala's 512 retro sound effects (CC0). The SOUND button mutes everything (saved)."),
        ev([C("SceneJustBegins")], [setv("CreditsOpen", "=", "0"), A("Hide", "CreditsUI")] +
           [setv("Heard_" + c, "=", V(c)) for c in AUDIO_COUNTERS], [
        ]),
        comment("Browsers only allow sound after the player's first tap or click, so the run music starts then "
                "(MusicStarted is global: it keeps playing across restarts)."),
        ev([C("HasAnyTouchOrMouseStarted"), isv("MusicStarted", "=", "0"), iss("State", q("Run"))],
           [A("PlayMusicOnChannel", "music_run.mp3", "0", "yes", "45", "1"), setv("MusicStarted", "=", "1")]),
        ev([C("SceneJustBegins"), isv("MusicStarted", "=", "1")],
           [A("PlayMusicOnChannel", "music_run.mp3", "0", "yes", "45", "1")]),
        group("Mute (SOUND button in the top bar)", [
            comment("Not while INFO is open or closing: that tap only closes the panel."),
            ev([isv("InfoOpen", "=", "0"), C("MouseButtonFromTextReleased", q("Left")), C("IsCursorOnObject", "SoundButton")],
               [setv("Muted", "=", "1 - Variable(Muted)")]),
            restore("muted", "Muted"),
            ev([isv("Muted", "=", "1")], [set_text("SoundText", q("MUTED"))]),
            ev([isv("Muted", "=", "0")], [set_text("SoundText", q("SOUND"))]),
            comment("Silent when the player mutes, the platform mutes (PlatformMuted) or pauses (ads, hidden tab)."),
            ev([], [A("SetGlobalVolume", "=", "100 * (1 - max(Variable(Muted), max(Variable(PlatformMuted), Variable(PlatformPaused))))")]),
        ]),
        group("Sound effects", sum([
            heard("ShotsFired", "shoot", 0.07),
            heard("CellsDestroyed", "break", 0.06),
            heard("RocketsFired", "rocket"),
            heard("ShellsFired", "mortar"),
            heard("Blasts", "boom", 0.08), heard("MortarBlasts", "boom", 0.08), heard("Explosions", "boom", 0.08),
            heard("GemsCollected", "gem", 0.05),
            heard("LevelUps", "levelup"),
            heard("Region", "region"),
            heard("BoostsUsed", "overdrive"),
            heard("NewBestHits", "newbest"),
            heard("MissionsCompleted", "mission"),
            heard("SkinBuys", "levelup"),
            heard("GasCansBroken", "blower"),
            heard("TarHits", "break"),
            heard("JamHits", "shock"),
            [ev([cmp(V("ComboTiers"), ">", V("Heard_ComboTiers"))], [setv("Heard_ComboTiers", "=", V("ComboTiers")),
                A("PlaySound", "sfx_combo.mp3", "no", str(40), "1 + 0.08 * min(Variable(ComboTier), 12)")])],
        ] + [heard("Used_" + k, n) for k, n in POWER_SFX.items() if k in POWER_KEYS], []) + [
            comment("A level-up card was chosen: the pause ends."),
            ev([isv("WasPaused", "=", "1"), isv("Paused", "=", "0"), iss("State", q("Run"))], [sfx("pick")]),
            ev([], [setv("WasPaused", "=", V("Paused"))]),
        ]),
        group("Turret drone hum (a loop while it flies)", [
            ev([isv("Drone_Time", ">", "0"), iss("State", q("Run")), isv("DroneHum", "=", "0")],
               [A("PlaySoundOnChannel", "sfx_drone.mp3", "2", "yes", str(SFX_VOLUME["drone"]), "1"), setv("DroneHum", "=", "1")]),
            ev([isv("DroneHum", "=", "1"), isv("Drone_Time", "<=", "0")], [A("StopSoundCanal", "2"), setv("DroneHum", "=", "0")]),
            ev([isv("DroneHum", "=", "1"), iss("State", q("Over"))], [A("StopSoundCanal", "2"), setv("DroneHum", "=", "0")]),
        ]),
        group("Game over: a shutdown sound, then the wasteland theme", [
            ev([iss("State", q("Over")), isv("OverSound", "=", "0")], [
                setv("OverSound", "=", "1"), sfx("gameover"),
                A("PlayMusicOnChannel", "music_over.mp3", "0", "yes", "45", "1")]),
        ]),
        group("Credits (game-over screen)", [
            ev([iss("State", q("Over")), isv("CreditsOpen", "=", "0"), isv("OverTime", ">", "0.5"), isv("MenuOpen", "=", "0"),
                isv("LeaderOpen", "=", "0"), isv("GarageOpen", "=", "0"), C("MouseButtonFromTextReleased", q("Left")), C("IsCursorOnObject", "CreditsButton")],
               [setv("CreditsOpen", "=", "2"), A("Show", "CreditsUI")]),
            comment("Opening takes this frame's tap; the next tap anywhere closes it."),
            ev([isv("CreditsOpen", "=", "1"), C("MouseButtonFromTextReleased", q("Left"))],
               [setv("CreditsOpen", "=", "3"), A("Hide", "CreditsUI")]),
            ev([isv("CreditsOpen", "=", "2")], [setv("CreditsOpen", "=", "1")]),
            ev([isv("CreditsOpen", "=", "3")], [setv("CreditsOpen", "=", "0")]),
        ]),
    ]
    return out


def tutorial_system():
    def tip(flag, cond, touch, desk, secs):
        return ev([isv("TutorialDone", "=", "0"), isv(flag, "=", "0"), iss("State", q("Run"))] + cond,
                  [setv(flag, "=", "1"), setv("TipTime", "=", str(secs))], [
            ev([isv("TouchDevice", "=", "1")], [sets("Tip", q(touch))]),
            ev([isv("TouchDevice", "=", "0")], [sets("Tip", q(desk))]),
        ])
    return [
        comment("TUTORIAL SYSTEM - owns: TutorialDone (saved), Tip, TipTime, TipBlocked, TipGas, TipPower, TipGems and "
                "the TipText object.\nThe first run teaches the game with short tips, each the first time it matters "
                "(the start prompt has already taught aiming and firing). Tips never pause the game. After the first "
                "run TutorialDone is 1 and no tips show again."),
        restore("tutorial", "TutorialDone"), restore("boosted", "BoostTaught"), restore("hazards", "HazardTaught"),
        tip("TipBlocked", [isv("Blocked", "=", "1")], "BLAST A TUNNEL!\nYour tower needs a gap\n7 blocks high to fit through",
            "BLAST A TUNNEL!\nYour tower needs a gap\n7 blocks high to fit through", 5),
        tip("TipGas", [cmp(V("CloudGap"), "<", tune("WarningDistance"))], "THE GAS IS COMING!\nKeep breaking through to stay ahead",
            "THE GAS IS COMING!\nKeep breaking through to stay ahead", 4),
        tip("TipPower", [isv("Slot1", ">", "0")], "NEW POWER!\nTap its button at the bottom to use it",
            "NEW POWER!\nClick its button at the bottom, or press 1", 6),
        tip("TipGems", [isv("GemsCollected", ">", "0")], "GEMS!\nSpend them in the SHOP after a run",
            "GEMS!\nSpend them in the SHOP after a run", 4),
        comment("BOOST is taught to every player, new or returning (TutorialDone may already be 1), the first time the "
                "tank can start a boost, until they have boosted once (BoostTaught, saved)."),
        ev([isv("BoostTaught", "=", "0"), isv("TipBoost", "=", "0"), iss("State", q("Run")), isv("TipTime", "<=", "0"),
            cmp(V("Fuel"), ">=", tune("BoostMinStart"))], [setv("TipBoost", "=", "1"), setv("TipTime", "=", "6")], [
            ev([isv("TouchDevice", "=", "1")], [sets("Tip", q("BOOST READY!\nHold BOOST to smash forward\nBroken blocks refill it"))]),
            ev([isv("TouchDevice", "=", "0")], [sets("Tip", q("BOOST READY!\nHold SPACE to smash forward\nBroken blocks refill it"))]),
        ]),
        ev([isv("TipBoost", "=", "1"), isv("BoostsUsed", ">", "0"), isv("BoostTaught", "=", "0")], [setv("BoostTaught", "=", "1"), setv("TipTime", "=", "0")]),
        comment("Hazard blocks are explained to every player the first time one comes on screen (HazardTaught, saved)."),
        ev([isv("HazardTaught", "=", "0"), iss("State", q("Run")), isv("TipTime", "<=", "0"),
            C("PosX", "HazardMark", "<", "%s + %s - 30" % (CAM_X, HALF_W))],
           [setv("HazardTaught", "=", "1"), setv("TipHazard", "=", "1"), setv("TipTime", "=", "6"),
            sets("Tip", q("WATCH OUT!\nSKULL blocks pull the gas closer\nTAR blocks slow your tower\nLIGHTNING blocks jam your powers"))]),
        comment("The power tip goes as soon as the player uses a power."),
        ev([isv("TipPower", "=", "1"), isv("PowerUsed", ">", "0"), isv("TipPowerDone", "=", "0")], [setv("TipPowerDone", "=", "1"), setv("TipTime", "=", "0")]),
        ev([], [setv("TipTime", "-", "TimeDelta()")]),
        ev([isv("TipTime", ">", "0"), iss("State", q("Run"))], [A("Show", "TipText"), set_text("TipText", "VariableString(Tip)"),
                                                             set_xy("TipText", "270 - TipText.Width() / 2", "250 + Variable(UiTop)")]),
        ev([isv("TipTime", "<=", "0")], [A("Hide", "TipText")]),
        ev([iss("State", q("Over"))], [A("Hide", "TipText"), setv("TutorialDone", "=", "1")]),
    ]


def shop_system():
    n = len(SHOP)
    rows = []
    for i, b in enumerate(SHOP):
        k = b["Key"]
        rows += [
            ev([isov("ShopName", "Row", "=", str(i))], [set_text("ShopName", '"%s   " + ToString(%s) + " GEMS   (you have " + ToString(Variable(Boost_%s)) + ")"'
                                                                 % (b["Name"], b["Cost"], k))]),
            ev([isov("ShopDesc", "Row", "=", str(i))], [set_text("ShopDesc", q(b["Desc"]))]),
            ev([isv("MenuOpen", "=", "1"), C("MouseButtonFromTextReleased", q("Left")), C("IsCursorOnObject", "ShopCard"),
                isov("ShopCard", "Row", "=", str(i))], [], [
                ev([cmp(V("TotalGems"), ">=", str(b["Cost"]))],
                   [setv("Boost_" + k, "+", "1"), setv("GemsSpent", "+", str(b["Cost"])), setv("ShopBuys", "+", "1"),
                    sets("ShopMsg", q("Bought %s! It is used at the start of your next run." % b["Name"])), setv("ShopMsgTime", "=", "2.5")]),
                ev([cmp(V("TotalGems"), "<", str(b["Cost"]))],
                   [sets("ShopMsg", q("Not enough gems yet: collect more in your runs.")), setv("ShopMsgTime", "=", "2.5")]),
            ]),
        ]
    use = []
    for b in SHOP:
        k = b["Key"]
        use.append(ev([isv("Boost_" + k, ">", "0")], [setv("Use_" + k, "=", "1"), setv("Boost_" + k, "-", "1")]))
    return [
        comment("SHOP SYSTEM - owns: Boost_<Key> (boosters owned, saved), Use_<Key> (used this run), BoostsApplied, "
                "GemsSpent, ShopBuys, MenuOpen (the shop panel), ShopMsg, ShopMsgTime and the ShopUI objects.\n"
                "Run boosters bought with gems on the game-over screen (data Shop.Boosters). Each booster owned is "
                "used automatically at the start of the next run (LevelSystem reads Use_<Key>)."),
    ] + [restore("b_" + b["Key"].lower(), "Boost_" + b["Key"]) for b in SHOP] + [
        group("Use one of each owned booster when a run starts", [
            ev([iss("State", q("Run")), isv("BoostsApplied", "=", "0")], [setv("BoostsApplied", "=", "1")], use),
        ]),
        group("The shop panel (game-over screen)", [
            ev([iss("State", q("Over")), isv("MenuOpen", "=", "0"), isv("CreditsOpen", "=", "0"), isv("LeaderOpen", "=", "0"), isv("GarageOpen", "=", "0"),
                isv("OverTime", ">", "0.5"), C("MouseButtonFromTextReleased", q("Left")), C("IsCursorOnObject", "ShopButton")],
               [setv("MenuOpen", "=", "2"), A("Show", "ShopUI"), sets("ShopMsg", q("Tap a booster to buy it.")), setv("ShopMsgTime", "=", "999")]),
            ev([isv("MenuOpen", "=", "1"), C("MouseButtonFromTextReleased", q("Left")), C("IsCursorOnObject", "ShopCloseButton")],
               [setv("MenuOpen", "=", "3"), A("Hide", "ShopUI")]),
            ev([isv("MenuOpen", "=", "2")], [setv("MenuOpen", "=", "1")]),
            ev([isv("MenuOpen", "=", "3")], [setv("MenuOpen", "=", "0")]),
            ev([isv("MenuOpen", ">", "0")], [set_text("ShopTitle", '"SHOP      GEMS " + ToString(Variable(TotalGems))'),
                                             setv("ShopMsgTime", "-", "TimeDelta()")], rows + [
                ev([isv("ShopMsgTime", ">", "0")], [set_text("ShopNote", "VariableString(ShopMsg)")]),
                ev([isv("ShopMsgTime", "<=", "0")], [set_text("ShopNote", q("Boosters are used at the start of your next run."))]),
            ]),
        ]),
    ]

HOW_TO = {
    "touch": "Your tower drives right by itself. Touch and hold to fire, drag to aim.",
    "mouse": "Your tower drives right by itself. Click and hold to fire, move the mouse to aim.",
}


def info_system():
    """The INFO button (top bar): pauses the run and shows how to play plus everything the player has this run."""
    rip = tune("MagnetRipLevel")
    passives = [pk for pk in PERKS if pk["Kind"] == "passive"]
    add = lambda expr: A("SetStringVariable", "InfoLines", "+", expr)
    build = []
    for k in POWER_ORDER:
        pk = next((x for x in PERKS if x["Kind"] == "active" and x["Key"] == k), None)
        if not pk:
            continue
        has_dur = k + "Duration" in MODS or float(DATA["PowerUps"][k].get("Duration", 0)) > 0
        line = ('"\n%s: %s\n   " + %s' % (pk["Name"], pk["Desc"],
                ('"Lasts " + ToString(%s) + " s, recharges in " + ToString(%s) + " s"' % (duration(k), eff_cooldown(k))) if has_dur
                else '"Recharges in " + ToString(%s) + " s"' % eff_cooldown(k)))
        mods = [ev([isv("ModLv_" + mk, ">=", "1")], [add('"\n   + %s: " + ToString(%s) + "%s"' % (m["Name"], mod(mk), m["Unit"]))])
                for mk, m in MODS.items() if m.get("For") == k]
        build.append(ev([isv("PowerLv_" + k, ">=", "1")], [add(line), setv("InfoCount", "+", "1")], mods))
    build_p = []
    for pk in passives:
        u = DATA["Upgrades"][pk["Key"]]; lv = V("Lv_" + pk["Key"])
        line = '"\n%s  LV " + ToString(%s) + ": %s (" + ToString(GlobalVariable(Upgrades.%s.Values[%s])) + "%s)"' % (
            pk["Name"], lv, pk["Desc"], pk["Key"], lv, u["Unit"])
        extra = [ev([cmp(lv, ">=", rip)], [add(q("\n   + rips gems out of buildings"))])] if pk["Key"] == "PickupRadius" else []
        build_p.append(ev([cmp(lv, ">=", "1")], [add(line), setv("InfoCountP", "+", "1")], extra))
    howto_rest = ("\nBlast a gap 7 blocks high through each building and stay ahead of the red gas."
                  "\nBroken blocks give XP and BOOST fuel. Hold BOOST to smash forward and gain ground on the gas: "
                  "save fuel for a tight spot or spend it."
                  "\nWatch for hazard blocks: SKULL blocks pull the gas closer, TAR blocks slow your tower, LIGHTNING blocks jam your powers for a few seconds. The gas speeds up when it falls far behind."
                  "\nEach level-up offers 3 choices: new powers or upgrades."
                  "\nCollect gems and spend them in the SHOP after a run.")
    return [
        comment("INFO SYSTEM - owns: InfoOpen (0 closed, 2 opened this frame, 1 open, 3 closed this frame), InfoLines, "
                "InfoCount, InfoCountP and the InfoButton, InfoButtonText, InfoPanel and InfoText objects.\n"
                "The INFO button in the top bar pauses the run (RunManager sets Dt to 0 while InfoOpen > 0; firing, "
                "powers and level-up choices wait) and shows how to play, then each power the player has this run "
                "(what it does, how long it lasts, its recharge and its own upgrades) and each upgrade with its "
                "level and value. The next tap anywhere closes it."),
        ev([C("SceneJustBegins")], [setv("InfoOpen", "=", "0"), A("Hide", "InfoUI"),
                                    A("TextObject::SetWrapping", "InfoText", "yes"),
                                    A("TextObject::WrappingWidth", "InfoText", "=", "452")]),
        comment("Last frame's opening/closing tap is done: 2 -> 1 and 3 -> 0 here, at the start of a frame, so the rest of "
                "the frame that opened or closed the panel still sees it as open (that tap picks no card, fires nothing)."),
        ev([isv("InfoOpen", "=", "2")], [setv("InfoOpen", "=", "1")]),
        ev([isv("InfoOpen", "=", "3")], [setv("InfoOpen", "=", "0")]),
        ev([], [A("Hide", "InfoButton"), A("Hide", "InfoButtonText")]),
        ev([iss("State", q("Ready"))], [A("Show", "InfoButton"), A("Show", "InfoButtonText")]),
        ev([iss("State", q("Run"))], [A("Show", "InfoButton"), A("Show", "InfoButtonText")]),
        ev([isv("InfoOpen", "=", "0"), C("MouseButtonFromTextReleased", q("Left")), C("IsCursorOnObject", "InfoButton"),
            C("Visible", "InfoButton")], [setv("InfoOpen", "=", "2"), setv("InfoOpens", "+", "1"), A("Show", "InfoUI"),
                                          setv("InfoCount", "=", "0"), setv("InfoCountP", "=", "0")], [
            ev([isv("TouchDevice", "=", "1")], [sets("InfoLines", q("HOW TO PLAY\n" + HOW_TO["touch"] + howto_rest +
                                                                   "\nPowers are the buttons at the bottom: tap one when it is charged."))]),
            ev([isv("TouchDevice", "=", "0")], [sets("InfoLines", q("HOW TO PLAY\n" + HOW_TO["mouse"] + howto_rest +
                                                                   "\nPowers are the buttons at the bottom: click one or press 1-3 when it is charged."))]),
            ev([], [add(q("\n\nYOUR POWERS"))]),
        ] + build + [
            ev([isv("InfoCount", "=", "0")], [add(q("\nNone yet: level up to choose one."))]),
            ev([], [add(q("\n\nYOUR UPGRADES"))]),
        ] + build_p + [
            ev([isv("InfoCountP", "=", "0")], [add(q("\nNone yet."))]),
            ev([isv("TouchDevice", "=", "1")], [add(q("\n\nTap anywhere to close."))]),
            ev([isv("TouchDevice", "=", "0")], [add(q("\n\nClick anywhere to close."))]),
            ev([], [set_text("InfoText", "VariableString(InfoLines)")]),
        ]),
        ev([isv("InfoOpen", ">", "0")], [
            A("ResizableCapability::ResizableBehavior::SetHeight", "InfoPanel", "Resizable", "=", "InfoText.Height() + 44")]),
        comment("Opening takes this frame's tap; the next tap anywhere closes it."),
        ev([isv("InfoOpen", "=", "1"), C("MouseButtonFromTextReleased", q("Left"))], [setv("InfoOpen", "=", "3"), A("Hide", "InfoUI")]),
        comment("A run that ends while it is open (it cannot: nothing moves) or a restart closes it."),
        ev([iss("State", q("Over"))], [setv("InfoOpen", "=", "0"), A("Hide", "InfoUI")]),
    ]


def magnet_rip():
    """GEM MAGNET at level Tuning.MagnetRipLevel or more: gems in buildings within the pickup radius are ripped out
    (their cell stays). Loops over the few GemMark objects, never over every cell."""
    return [group("GEM MAGNET rips gems out of buildings (from level Tuning.MagnetRipLevel)", [
        ev([cmp(V("Lv_PickupRadius"), ">=", tune("MagnetRipLevel")), iss("State", q("Run")), isv("Dt", ">", "0")], [], [
            foreach("GemMark", [cmp("sqrt(pow(GemMark.X() + 4 - Tower.X(), 2) + pow(GemMark.Y() + 4 - Tower.Y() + 48, 2))", "<", V("PickupRadius"))], [], [
                ev([C("LinkedObjects::PickObjectsLinkedTo", "Cell", "GemMark"), isov("Cell", "Gem", ">", "0")], [
                    A("Create", "Gem", "GemMark.X()", "GemMark.Y()", q("")),
                    setov("Gem", "Type", "=", "Cell.Variable(Gem)"),
                    setov("Gem", "VX", "=", "RandomFloatInRange(-90, -30)"),
                    setov("Gem", "VY", "=", "RandomFloatInRange(-220, -140)"),
                    A("SetZOrder", "Gem", "=", "27"),
                    A("AnimatableCapability::AnimatableBehavior::SetIndex", "Gem", "Animation", "=", "Gem.Variable(Type) - 1"),
                    setov("Cell", "Gem", "=", "0"),
                    setv("GemsReleased", "+", "1"), setv("GemsRipped", "+", "1"),
                    A("Delete", "GemMark"),
                ], [ev([isov("Gem", "Type", "=", str(i + 1))], [setov("Gem", "Value", "=", "GlobalVariable(Gems.%s.Value)" % n)])
                    for i, (n, _) in enumerate(GEM_TYPES)]),
            ]),
        ]),
    ])]



BOOST_BTN = (382, 822, 140, 58)  # x, y, w, h on the UI layer (under the ground line, right of centre, above the power strip)


def boost_system():
    bx, by, bw, bh = BOOST_BTN
    on_btn = lambda xe, ye: [cmp(xe, ">=", "BoostButton.X()"), cmp(xe, "<=", "BoostButton.X() + %d" % bw),
                             cmp(ye, ">=", "BoostButton.Y()"), cmp(ye, "<=", "BoostButton.Y() + %d" % bh)]
    fill_w = bw - 24
    return [
        comment("BOOST SYSTEM - owns: Fuel, FuelSeen, BoostHeld, BoostTouch, BoostMouse, BoostOn, BoostWas, BoostsUsed, "
                "BoostSeconds, BoostIdx, BoostId and the BoostButton, BoostText and BoostFill objects.\n"
                "Every broken piece adds fuel (Tuning.FuelPerHP per point of strength, up to FuelMax: the FUEL TANK perk). "
                "Holding BOOST (the button under the ground line, or Space) burns fuel (Tuning.BoostBurn per s): the tower "
                "drives Tuning.BoostSpeedMult times faster (UpgradeManager) and rams the pieces it touches (Tuning.BoostDps). "
                "A boost needs Tuning.BoostMinStart fuel to start, then runs while held and fuel lasts. On a phone the boost "
                "finger is tracked by its touch id, like the aim finger (TurretController never takes a touch that starts on "
                "the button as the aim finger)."),
        ev([C("SceneJustBegins")], [setv("Fuel", "=", "0"), setv("FuelSeen", "=", V("BrokenHP"))]),
        group("Fuel from broken pieces", [
            ev([], [setv("Fuel", "+", "(Variable(BrokenHP) - Variable(FuelSeen)) * %s" % tune("FuelPerHP")),
                    setv("FuelSeen", "=", V("BrokenHP")), setv("Fuel", "=", "min(Variable(Fuel), Variable(FuelMax))")]),
        ]),
        group("Holding BOOST (button or Space)", [
            ev([], [setv("BoostHeld", "=", "0")]),
            ev([C("KeyFromTextPressed", q("Space"))], [setv("BoostHeld", "=", "1")]),
            comment("Mouse: a press that started on the button, until the button is released."),
            ev([isv("InputTouch", "=", "0"), C("HasAnyTouchOrMouseStarted"), C("IsCursorOnObject", "BoostButton")], [setv("BoostMouse", "=", "1")]),
            ev([isv("InputTouch", "=", "0"), C("MouseButtonFromTextPressed", q("Left"), inv=True)], [setv("BoostMouse", "=", "0")]),
            ev([isv("InputTouch", "=", "1")], [setv("BoostMouse", "=", "0")]),
            ev([isv("BoostMouse", "=", "1")], [setv("BoostHeld", "=", "1")]),
            comment("Touch: the finger that started on the button, until it lifts."),
            ev([isv("BoostTouch", ">", "0"), C("HasTouchEnded", "Variable(BoostTouch)")], [setv("BoostTouch", "=", "0")]),
            ev([isv("InputTouch", "=", "1")], [setv("BoostIdx", "=", "0")], [
                repeat("StartedTouchOrMouseCount()", [setv("BoostId", "=", "StartedTouchOrMouseId(Variable(BoostIdx))")], [
                    ev([isv("BoostId", ">", "1")] + on_btn('TouchX(Variable(BoostId), "UI", 0)', 'TouchY(Variable(BoostId), "UI", 0)'),
                       [setv("BoostTouch", "=", V("BoostId"))]),
                    ev([], [setv("BoostIdx", "+", "1")]),
                ]),
            ]),
            ev([isv("InputTouch", "=", "0")], [setv("BoostTouch", "=", "0")]),
            ev([isv("BoostTouch", ">", "0")], [setv("BoostHeld", "=", "1")]),
        ]),
        group("Boosting", [
            ev([], [setv("BoostWas", "=", V("BoostOn")), setv("BoostOn", "=", "0")]),
            ev([isv("BoostHeld", "=", "1"), iss("State", q("Run")), isv("Paused", "=", "0"), isv("InfoOpen", "=", "0"),
                isv("PlatformPaused", "=", "0"), isv("Fuel", ">", "0")], [], [
                ev([isv("BoostWas", "=", "1")], [setv("BoostOn", "=", "1")]),
                ev([cmp(V("Fuel"), ">=", tune("BoostMinStart"))], [setv("BoostOn", "=", "1")]),
            ]),
            ev([isv("BoostOn", "=", "1")], [setv("Fuel", "=", "max(0, Variable(Fuel) - %s * %s)" % (tune("BoostBurn"), DT)),
                                           setv("BoostSeconds", "+", DT)]),
            ev([isv("BoostOn", "=", "1"), isv("BoostWas", "=", "0")], [setv("BoostsUsed", "+", "1")]),
            comment("The tower rams what it touches while boosting (a damage source: it only lowers Cell.HP)."),
            ev([isv("BoostOn", "=", "1"), C("PosX", "Cell", ">=", "Tower.X() + %d - 12" % FRONT), C("PosX", "Cell", "<", "Tower.X() + %d + 8" % FRONT),
                C("PosY", "Cell", ">", "%s - 96" % GROUND)],
               [setov("Cell", "HP", "-", "%s * %s" % (tune("BoostDps"), DT))]),
            ev([isv("BoostOn", "=", "1")], [A("ChangeColor", "Tower", q("255;205;140"))]),
            ev([isv("BoostOn", "=", "0"), isv("BoostWas", "=", "1")], [A("ChangeColor", "Tower", q("255;255;255"))]),
        ]),
        group("The BOOST button: fuel gauge, ready / boosting colours", [
            ev([], [A("ResizableCapability::ResizableBehavior::SetWidth", "BoostFill", "Resizable", "=",
                      "max(1, %d * Variable(Fuel) / Variable(FuelMax))" % fill_w),
                    A("MettreXY", "BoostFill", "=", "BoostButton.X() + 12", "=", "BoostButton.Y() + %d" % (bh - 15)),
                    A("MettreXY", "BoostText", "=", "BoostButton.X() + %d - BoostText.Width() / 2" % (bw // 2), "=",
                      "BoostButton.Y() + %d - BoostText.Height() / 2" % (bh // 2 - 4))]),
            ev([cmp(V("Fuel"), "<", tune("BoostMinStart")), isv("BoostOn", "=", "0")], [A("ChangeColor", "BoostButton", q("150;150;150"))]),
            ev([cmp(V("Fuel"), ">=", tune("BoostMinStart")), isv("BoostOn", "=", "0")], [A("ChangeColor", "BoostButton", q("255;255;255"))]),
            ev([isv("BoostOn", "=", "1")], [A("ChangeColor", "BoostButton", q("255;240;120"))]),
            ev([isv("TouchDevice", "=", "1")], [set_text("BoostText", q("BOOST"))]),
            ev([isv("TouchDevice", "=", "0")], [set_text("BoostText", q("BOOST [SPACE]")), A("TextObject::Size", "BoostText", "=", "15")]),
            ev([iss("State", q("Run"))], [A("Show", "BoostUI")]),
            ev([C("StringVariable", "State", "!=", q("Run"))], [A("Hide", "BoostUI")]),
        ]),
    ]


def combo_system():
    step, win = tune("ComboStep"), tune("ComboWindow")
    shake = "%s * %s" % (V("ShakeAmp"), tune("ShakeScale"))
    return [
        comment("COMBO SYSTEM - owns: Combo, ComboTime, ComboTier, ComboTiers, ComboBest, ComboGems, ComboLast, ComboSeen, "
                "ComboPulse, ComboPopTime, ShakeAmp, ShakeX, ShakeY, HitStop, HitStopGap, BlastSeen and the ComboText and "
                "ComboPop objects.\n"
                "Pieces broken within Tuning.ComboWindow seconds of each other build a SMASH combo. Every Tuning.ComboStep "
                "pieces is a new tier (AudioSystem plays a rising blip on ComboTiers). When the combo ends, a combo of at "
                "least Tuning.ComboMin pays one gem per Tuning.ComboGemEvery pieces (ComboGems -> GemSystem). It also drives "
                "the screen shake (CameraAndHUD adds ShakeX/ShakeY; Tuning.ShakeScale 0 turns it off) and a short hit-stop "
                "on blasts (HitStop: RunManager sets Dt to 0)."),
        ev([C("SceneJustBegins")], [setv("ComboSeen", "=", V("CellsDestroyed")), setv("BlastSeen", "=", "Variable(Explosions) + Variable(Blasts) + Variable(MortarBlasts)"),
                                    A("Hide", "ComboText"), A("Hide", "ComboPop")]),
        group("Combo count", [
            ev([cmp(V("CellsDestroyed"), ">", V("ComboSeen")), iss("State", q("Run"))],
               [setv("Combo", "+", "Variable(CellsDestroyed) - Variable(ComboSeen)"), setv("ComboTime", "=", win)]),
            ev([], [setv("ComboSeen", "=", V("CellsDestroyed")), setv("ComboTime", "-", DT)]),
            ev([cmp("floor(Variable(Combo) / %s)" % step, ">", V("ComboTier"))],
               [setv("ComboTier", "=", "floor(Variable(Combo) / %s)" % step), setv("ComboTiers", "+", "1"), setv("ComboPulse", "=", "1"),
                setv("ShakeAmp", "=", "max(Variable(ShakeAmp), min(%s, 1 + Variable(ComboTier) * 0.5))" % tune("ShakeMax"))]),
            comment("The combo ends: pay it out."),
            ev([isv("ComboTime", "<=", "0"), isv("Combo", ">", "0")], [setv("ComboBest", "=", "max(Variable(ComboBest), Variable(Combo))"),
                                                                     setv("ComboLast", "=", "0")], [
                ev([cmp(V("Combo"), ">=", tune("ComboMin"))], [
                    setv("ComboLast", "=", "floor(Variable(Combo) / %s)" % tune("ComboGemEvery")),
                    setv("ComboGems", "+", V("ComboLast")),
                    set_text("ComboPop", '"SMASH x" + ToString(Variable(Combo)) + "!  +" + ToString(Variable(ComboLast)) + " GEMS"'),
                    setv("ComboPopTime", "=", "1.6"), A("Show", "ComboPop")]),
                ev([], [setv("Combo", "=", "0"), setv("ComboTier", "=", "0")]),
            ]),
            ev([C("StringVariable", "State", "!=", q("Run"))], [setv("Combo", "=", "0"), setv("ComboTier", "=", "0"), setv("ComboTime", "=", "0")]),
        ]),
        group("Combo display", [
            ev([cmp(V("Combo"), ">=", step)], [A("Show", "ComboText"),
                set_text("ComboText", '"COMBO " + ToString(Variable(Combo))'),
                A("TextObject::Scale", "ComboText", "=", "1 + 0.35 * Variable(ComboPulse)"),
                set_xy("ComboText", "524 - ComboText.Width()", "166 + Variable(UiTop)")]),
            ev([cmp(V("Combo"), "<", step)], [A("Hide", "ComboText")]),
            ev([], [setv("ComboPulse", "=", "max(0, Variable(ComboPulse) - TimeDelta() * 5)"), setv("ComboPopTime", "-", "TimeDelta()")]),
            ev([isv("ComboPopTime", ">", "0")], [set_xy("ComboPop", "524 - ComboPop.Width()", "206 + Variable(UiTop) - (1.6 - Variable(ComboPopTime)) * 12"),
                                                set_opacity("ComboPop", "min(255, Variable(ComboPopTime) * 400)")]),
            ev([isv("ComboPopTime", "<=", "0")], [A("Hide", "ComboPop")]),
        ]),
        group("Screen shake and hit-stop", [
            ev([cmp("Variable(Explosions) + Variable(Blasts) + Variable(MortarBlasts)", ">", V("BlastSeen"))],
               [setv("BlastSeen", "=", "Variable(Explosions) + Variable(Blasts) + Variable(MortarBlasts)"),
                setv("ShakeAmp", "=", tune("ShakeMax"))], [
                ev([isv("HitStopGap", "<=", "0")], [setv("HitStop", "=", tune("HitStopTime")), setv("HitStopGap", "=", "0.5")]),
            ]),
            ev([isv("BoostOn", "=", "1")], [setv("ShakeAmp", "=", "max(Variable(ShakeAmp), 1.5)")]),
            ev([C("StringVariable", "State", "!=", q("Run"))], [setv("ShakeAmp", "=", "0"), setv("HitStop", "=", "0")]),
            ev([], [setv("ShakeAmp", "=", "max(0, Variable(ShakeAmp) - %s * TimeDelta())" % tune("ShakeDecay")),
                    setv("HitStop", "-", "TimeDelta()"), setv("HitStopGap", "-", "TimeDelta()"),
                    setv("ShakeX", "=", "RandomFloatInRange(-1, 1) * %s" % shake),
                    setv("ShakeY", "=", "RandomFloatInRange(-1, 1) * %s" % shake)]),
        ]),
    ]


def marker_system():
    ppm = tune("PixelsPerMeter")
    at = lambda m: "Variable(StartX) + (%s) * %s" % (m, ppm)
    return [
        comment("MARKER SYSTEM - owns: PassedBest, NewBestHits, MarkerBannerTime and the BestFlag, BestFlagText, MarkerText and "
                "MarkerBanner objects.\nA flag stands on the ground at the player's best distance (BestDistance from the "
                "save, RunManager raises it only at game over), with a NEW BEST! banner and fanfare when the tower passes it. "
                "Signs on the ground every 100 m show how far the run has gone."),
        ev([C("SceneJustBegins")], [setv("PassedBest", "=", "0"), A("Hide", "MarkerBanner")]),
        ev([isv("BestDistance", ">", "0")], [A("Show", "BestFlag"), A("Show", "BestFlagText"),
            set_xy("BestFlag", at("Variable(BestDistance)") + " - 10", "%s - 46" % GROUND),
            set_xy("BestFlagText", at("Variable(BestDistance)") + " - BestFlagText.Width() / 2", "%s - 72" % GROUND),
            set_text("BestFlagText", '"BEST " + ToString(Variable(BestDistance)) + " m"')]),
        ev([isv("BestDistance", "<=", "0")], [A("Hide", "BestFlag"), A("Hide", "BestFlagText")]),
        ev([iss("State", q("Run")), isv("BestDistance", ">", "0"), isv("PassedBest", "=", "0"), cmp(V("Distance"), ">", V("BestDistance"))],
           [setv("PassedBest", "=", "1"), setv("NewBestHits", "+", "1"), setv("MarkerBannerTime", "=", "2.2"),
            A("Show", "MarkerBanner"), set_text("MarkerBanner", q("NEW BEST!"))]),
        ev([], [setv("MarkerBannerTime", "-", "TimeDelta()")]),
        ev([isv("MarkerBannerTime", ">", "0")], [
            A("TextObject::Scale", "MarkerBanner", "=", "1 + 0.25 * abs(sin(TimeFromStart() * 8))"),
            set_xy("MarkerBanner", "270 - MarkerBanner.Width() / 2", "300 + Variable(UiTop)")]),
        ev([isv("MarkerBannerTime", "<=", "0")], [A("Hide", "MarkerBanner")]),
        comment("Two signs: the last 100 m passed and the next one."),
        foreach("MarkerText", [], [], [
            ev([], [setv("MarkerM", "=", "(floor(Variable(Distance) / 100) + MarkerText.Variable(Row)) * 100")]),
            ev([isv("MarkerM", ">", "0")], [A("Show", "MarkerText"), set_text("MarkerText", 'ToString(Variable(MarkerM)) + " m"'),
                set_xy("MarkerText", at("Variable(MarkerM)") + " - MarkerText.Width() / 2", "%s + 8" % GROUND)]),
            ev([isv("MarkerM", "<=", "0")], [A("Hide", "MarkerText")]),
        ]),
    ]


MISSIONS = DATA["Missions"]


def mission_system():
    n = len(MISSIONS)
    top = len(DATA["MissionRewards"]) - 1
    tgt = lambda i: "GlobalVariable(Missions[Variable(M%d) - 1].Targets[Variable(MT%d)])" % (i, i)
    rew = lambda i: "GlobalVariable(MissionRewards[Variable(MT%d)])" % i
    txt = lambda i: 'StrReplaceOne(GlobalVariableString(Missions[Variable(M%d) - 1].Text), "{n}", ToString(%s))' % (i, tgt(i))
    out = [
        comment("MISSION SYSTEM - owns: M1..M3 (saved: mission number + 1, 0 = none yet), MT1..MT3 (saved: each slot's "
                "tier), MProg1..3, MDone1..3, MissionGems, MissionsCompleted, MissionRolled, MissionBannerTime, MPick and the "
                "MissionPanel, MissionText, MissionIcon and MissionBanner objects.\n"
                "Three goals at a time (data Missions: a text, the counter another system keeps, a target per tier). Each "
                "counts within one run. A goal reached pays MissionRewards[tier] gems at once (MissionGems -> GemSystem). "
                "At game over every finished goal is replaced by a new one (different from the other two), one tier harder. "
                "The panel shows on the start screen and the game-over screen."),
        ev([C("SceneJustBegins")], [A("Hide", "MissionBanner"), setv("MissionRolled", "=", "0")]),
    ]
    out += [restore(k, v) for k, v in (("m1", "M1"), ("m2", "M2"), ("m3", "M3"), ("mt1", "MT1"), ("mt2", "MT2"), ("mt3", "MT3"))]
    out.append(comment("First play: the starting three (reach a distance, break blocks, boost)."))
    out.append(ev([isv("Restored_M1", "=", "1"), isv("M1", "=", "0")], [setv("M1", "=", "1"), setv("M2", "=", "2"), setv("M3", "=", "3")]))
    prog = []
    for i in (1, 2, 3):
        for k, m in enumerate(MISSIONS):
            prog.append(ev([isv("M%d" % i, "=", str(k + 1))], [setv("MProg%d" % i, "=", "floor(Variable(%s))" % m["Counter"])]))
    out.append(group("Progress (each mission's counter, this run)", prog))
    done = []
    for i in (1, 2, 3):
        done.append(ev([iss("State", q("Run")), isv("M%d" % i, ">", "0"), isv("MDone%d" % i, "=", "0"), cmp(V("MProg%d" % i), ">=", tgt(i))],
                       [setv("MDone%d" % i, "=", "1"), setv("MissionGems", "+", rew(i)), setv("MissionsCompleted", "+", "1"),
                        set_text("MissionBanner", '"MISSION DONE!\n" + %s + "   +" + ToString(%s) + " GEMS"' % (txt(i), rew(i))),
                        setv("MissionBannerTime", "=", "2.5"), A("Show", "MissionBanner")]))
    out.append(group("Goal reached", done + [
        ev([], [setv("MissionBannerTime", "-", "TimeDelta()")]),
        ev([isv("MissionBannerTime", ">", "0")], [set_xy("MissionBanner", "270 - MissionBanner.Width() / 2", "360 + Variable(UiTop)"),
                                                  set_opacity("MissionBanner", "min(255, Variable(MissionBannerTime) * 400)")]),
        ev([isv("MissionBannerTime", "<=", "0")], [A("Hide", "MissionBanner")]),
    ]))
    line = lambda i: ('"\n" + %s + "   " + ToString(min(Variable(MProg%d), %s)) + "/" + ToString(%s)' % (txt(i), i, tgt(i), tgt(i)))
    lines = [ev([isv("MissionRolled", "=", "0"), isv("M1", ">", "0")], [sets("MissionLines", q("MISSIONS"))], [
        sub for i in (1, 2, 3) for sub in (
            ev([isv("MDone%d" % i, "=", "0")], [sets("MissionLines", "VariableString(MissionLines) + " + line(i) + ' + "   +" + ToString(%s)' % rew(i))]),
            ev([isv("MDone%d" % i, "=", "1")], [sets("MissionLines", 'VariableString(MissionLines) + "\n" + %s + "   DONE!"' % txt(i))]))
    ] + [ev([], [set_text("MissionText", "VariableString(MissionLines)")])])]
    out.append(group("The panel (start screen and game over)", lines + [
        ev([], [A("Hide", "MissionUI")]),
        ev([iss("State", q("Ready")), isv("InfoOpen", "=", "0"), isv("M1", ">", "0")], [A("Show", "MissionUI")]),
        comment("Start screen: high up, so the tower and the road stay in view; game over: under the SHOP button."),
        ev([iss("State", q("Ready"))], [setv("MissionY", "=", "246")]),
        ev([iss("State", q("Over"))], [setv("MissionY", "=", "668")]),
        ev([], [set_xy("MissionPanel", "50", V("MissionY")), set_xy("MissionIcon", "444", "Variable(MissionY) + 10"),
                set_xy("MissionText", "72", "Variable(MissionY) + 18")]),
        ev([iss("State", q("Over")), isv("MenuOpen", "=", "0"), isv("LeaderOpen", "=", "0"), isv("GarageOpen", "=", "0"), isv("CreditsOpen", "=", "0"),
            isv("InfoOpen", "=", "0"), isv("M1", ">", "0")], [A("Show", "MissionUI")]),
    ]))
    roll = []
    for i in (1, 2, 3):
        a, b = [j for j in (1, 2, 3) if j != i]
        roll.append(ev([isv("MDone%d" % i, "=", "1")], [setv("MT%d" % i, "=", "min(Variable(MT%d) + 1, %d)" % (i, top)),
                                                     setv("MPick", "=", "RandomInRange(1, %d)" % n)], [
            repeat("12", [], [ev([cmp(V("MPick"), "=", V("M%d" % a))], [setv("MPick", "=", "RandomInRange(1, %d)" % n)]),
                              ev([cmp(V("MPick"), "=", V("M%d" % b))], [setv("MPick", "=", "RandomInRange(1, %d)" % n)]),
                              ev([cmp(V("MPick"), "=", V("M%d" % i))], [setv("MPick", "=", "RandomInRange(1, %d)" % n)])]),
            ev([], [setv("M%d" % i, "=", V("MPick"))]),
        ]))
    out.append(group("Game over: finished goals are replaced (saved), one tier harder", [
        ev([iss("State", q("Over")), isv("MissionRolled", "=", "0")], [setv("MissionRolled", "=", "1")], roll)]))
    return out


SKINS = DATA["Skins"]


def tower_animations():
    """The tower's animations: Drive (the owner's own look) then one per skin (tools/import_third_party.py skins())."""
    frames = tower_frames()
    nums = [re.findall(r"\d+", f)[0] for f in frames]
    out = [("Drive", frames)]
    for sk in SKINS[1:]:
        out.append(("Skin_" + sk["Key"], ["tower_skin_%s_%s.png" % (sk["Key"].lower(), n) for n in nums]))
    return out


def garage_system():
    n = len(SKINS)
    rel = lambda o: [C("MouseButtonFromTextReleased", q("Left")), C("IsCursorOnObject", o)]
    per = []
    for i, sk in enumerate(SKINS):
        owned = "1" if i == 0 else V("SkinOwned_" + sk["Key"])
        own_c = [] if i == 0 else [isv("SkinOwned_" + sk["Key"], "=", "1")]
        per.append(ev([isv("GarageIdx", "=", str(i))], [
            set_text("GarageName", q(sk["Name"])),
            A("AnimatableCapability::AnimatableBehavior::SetIndex", "GaragePreview", "Animation", "=", str(i)),
        ], [
            ev(own_c + [isv("Skin", "=", str(i))], [set_text("GarageActText", q("IN USE")), sets("GarageInfo", q("This is your tower now."))]),
            ev(own_c + [isv("Skin", "!=", str(i))], [set_text("GarageActText", q("USE")), sets("GarageInfo", q("Owned. Tap USE to drive it."))]),
        ] + ([] if i == 0 else [
            ev([isv("SkinOwned_" + sk["Key"], "=", "0")], [set_text("GarageActText", q("BUY  %d" % sk["Cost"])),
                                                         sets("GarageInfo", q("%d gems. A new look for your tower." % sk["Cost"]))]),
        ]) + [
            ev([isv("GarageOpen", "=", "1")] + rel("GarageActButton"), [], [
                ev(own_c, [setv("Skin", "=", str(i))]),
            ] + ([] if i == 0 else [
                ev([isv("SkinOwned_" + sk["Key"], "=", "0"), cmp(V("TotalGems"), ">=", str(sk["Cost"]))],
                   [setv("SkinOwned_" + sk["Key"], "=", "1"), setv("GemsSpent", "+", str(sk["Cost"])), setv("Skin", "=", str(i)),
                    setv("SkinBuys", "+", "1"), sets("GarageMsg", q("Bought %s! Your tower wears it now." % sk["Name"])), setv("GarageMsgTime", "=", "2.5")]),
                ev([isv("SkinOwned_" + sk["Key"], "=", "0"), cmp(V("TotalGems"), "<", str(sk["Cost"]))],
                   [sets("GarageMsg", q("Not enough gems yet: collect more in your runs.")), setv("GarageMsgTime", "=", "2.5")]),
            ])),
        ]))
    return [
        comment("GARAGE SYSTEM - owns: Skin (saved: the look the tower wears, 0 = the owner's own), SkinOwned_<Key> (saved), "
                "GarageOpen (0 closed, 2 opened this frame, 1 open, 3 closed this frame), GarageIdx, GarageInfo, GarageMsg, "
                "GarageMsgTime, SkinBuys and the GarageUI objects.\n"
                "Tower skins (data Skins) bought with gems on the game-over screen: GARAGE shows one look at a time (< and >), "
                "BUY spends the gems (GemsSpent -> GemSystem) and puts it on, USE switches to one already owned. "
                "TowerController shows the skin on the tower."),
        ev([C("SceneJustBegins")], [setv("GarageOpen", "=", "0"), A("Hide", "GarageUI")]),
        restore("skin", "Skin"),
    ] + [restore("sk_" + sk["Key"].lower(), "SkinOwned_" + sk["Key"]) for sk in SKINS[1:]] + [
        ev([isv("GarageOpen", "=", "2")], [setv("GarageOpen", "=", "1")]),
        ev([isv("GarageOpen", "=", "3")], [setv("GarageOpen", "=", "0")]),
        ev([iss("State", q("Over")), isv("MenuOpen", "=", "0"), isv("CreditsOpen", "=", "0"), isv("LeaderOpen", "=", "0"), isv("GarageOpen", "=", "0"),
            isv("OverTime", ">", "0.5")] + rel("GarageButton"),
           [setv("GarageOpen", "=", "2"), setv("GarageIdx", "=", V("Skin")), A("Show", "GarageUI"), setv("GarageMsgTime", "=", "0")]),
        ev([isv("GarageOpen", "=", "1")] + rel("GarageCloseButton"), [setv("GarageOpen", "=", "3"), A("Hide", "GarageUI")]),
        ev([isv("GarageOpen", "=", "1")] + rel("GaragePrevButton"), [setv("GarageIdx", "=", "mod(Variable(GarageIdx) + %d, %d)" % (n - 1, n))]),
        ev([isv("GarageOpen", "=", "1")] + rel("GarageNextButton"), [setv("GarageIdx", "=", "mod(Variable(GarageIdx) + 1, %d)" % n)]),
        ev([isv("GarageOpen", ">", "0")], [set_text("GarageTitle", '"GARAGE      GEMS " + ToString(Variable(TotalGems))'),
                                          set_text("GarageCount", 'ToString(Variable(GarageIdx) + 1) + " / %d"' % n),
                                          setv("GarageMsgTime", "-", "TimeDelta()")], per + [
            ev([isv("GarageMsgTime", ">", "0")], [set_text("GarageNote", "VariableString(GarageMsg)")]),
            ev([isv("GarageMsgTime", "<=", "0")], [set_text("GarageNote", "VariableString(GarageInfo)")]),
            ev([], [set_xy(t, "270 - %s.Width() / 2" % t, "%s.Y()" % t) for t in ("GarageName", "GarageNote", "GarageCount")] +
                   [set_xy(t, "%s.X() + (%s.Width() - %s.Width()) / 2" % (b, b, t), "%s.Y() + (%s.Height() - %s.Height()) / 2 - 2" % (b, b, t))
                    for b, t in (("GarageActButton", "GarageActText"), ("GarageCloseButton", "GarageCloseText"),
                                 ("GaragePrevButton", "GaragePrevText"), ("GarageNextButton", "GarageNextText"))]),
        ]),
        ev([], [set_xy("GarageButtonText", "GarageButton.X() + (GarageButton.Width() - GarageButtonText.Width()) / 2",
                       "GarageButton.Y() + (GarageButton.Height() - GarageButtonText.Height()) / 2 - 2")]),
    ]

SYSTEMS = [
    ("PlatformBridge", platform_bridge), ("ShopSystem", shop_system), ("InfoSystem", info_system), ("UpgradeManager", upgrade_manager), ("RunManager", run_manager), ("RegionManager", region_manager),
    ("LevelSystem", level_system), ("ObstacleGenerator", obstacle_generator), ("BoostSystem", boost_system), ("TurretController", turret_controller),
    ("PowerUps", power_ups), ("ProjectileSystem", projectile_system), ("ObstacleGrid", lambda: obstacle_grid() + magnet_rip()), ("HazardSystem", hazard_system), ("ComboSystem", combo_system), ("MarkerSystem", marker_system), ("MissionSystem", mission_system), ("GarageSystem", garage_system),
    ("TowerController", tower_controller), ("GemSystem", gem_system), ("CloudController", cloud_controller),
    ("CameraAndHUD", camera_and_hud), ("TutorialSystem", tutorial_system), ("AudioSystem", audio_system),
]

SCENE_VARS = {
    "Zoom": 1,  # never 0: HALF_W / HALF_H divide by it
    "FuelMax": 100,
    **{k: 0 for k in ("Combo", "ComboTime", "ComboTier", "ComboTiers", "ComboBest", "ComboGems", "ComboLast", "ComboSeen", "ComboPulse",
                      "ComboPopTime", "ShakeAmp", "ShakeX", "ShakeY", "HitStop", "HitStopGap", "BlastSeen", "ComboGemsApplied",
                      "MissionGems", "MissionGemsApplied", "PassedBest", "NewBestHits", "MarkerBannerTime", "MarkerM",
                      "M1", "M2", "M3", "MT1", "MT2", "MT3", "MProg1", "MProg2", "MProg3", "MDone1", "MDone2", "MDone3",
                      "MissionsCompleted", "MissionRolled", "MissionBannerTime", "MPick", "MissionY",
                      "Skin", "GarageOpen", "GarageIdx", "GarageMsgTime", "SkinBuys")}, "TowerSkinShown": -1, "GarageInfo": "", "GarageMsg": "",
    **{"SkinOwned_" + sk["Key"]: 0 for sk in DATA["Skins"][1:]}, "MissionLines": "",
    **{k: 0 for k in ("Fuel", "FuelSeen", "BoostHeld", "BoostTouch", "BoostMouse", "BoostOn", "BoostWas", "BoostsUsed",
                      "BoostSeconds", "BoostIdx", "BoostId", "TipBoost", "BoostTaught")},
    **{"Lv_" + k: 0 for k in DATA["Upgrades"]}, **{"PowerLv_" + k: 0 for k in DATA["PowerUps"]},
    **{"ModLv_" + k: 0 for k in DATA.get("Mods", {})},
    **{"Heard_" + c: 0 for c in AUDIO_COUNTERS}, **{"SndGap_" + c: 0 for c in AUDIO_COUNTERS},
    **{"Used_" + k: 0 for k in DATA["PowerUps"]},
    **{k: 0 for k in ("RewardedOK", "InterstitialOK", "ReviveAsked", "DoubleAsked", "RevivesGranted", "DoublesGranted", "RewardEnds",
                      "InterAsked", "InterTimer", "RestartGo", "ScoreSent", "LeaderOpen", "LeaderRow", "ReviveWanted", "DoubleWanted",
                      "DownTime", "ReviveTry", "RewardEndsAtAsk", "RevivesApplied", "Revived", "RevivePush", "RevivePushApplied",
                      "ReviveEndWait", "ReviveWait", "ReviveBlast", "RewardedClosed", "LateReward", "ReviveBlastApplied", "RestartWanted", "GemsSpent", "GemsSpentApplied", "DoubleUsed", "DoubleEndsAtAsk",
                      "DoublesApplied", "DoubleWait", "BoostsApplied", "ShopBuys", "MenuOpen", "ShopMsgTime", "RollCards",
                      "RerollsLeft", "Rerolls", "BoostersDone", "BoostPick")},
    "LeaderType": "", "LeaderLines": "", "LeaderName": "", "ShopMsg": "",
    **{"Boost_" + b["Key"]: 0 for b in DATA.get("Shop", {}).get("Boosters", [])},
    **{"Use_" + b["Key"]: 0 for b in DATA.get("Shop", {}).get("Boosters", [])},
    "TutorialDone": 0, "Tip": "", "TipTime": 0, "TipBlocked": 0, "TipGas": 0, "TipPower": 0, "TipGems": 0, "TipPowerDone": 0,
    "UiTop": 0, "UiTopNew": 0, "UiBottom": 0, "UiBottomNew": 0,
    "Muted": 0, "WasPaused": 0, "BootTime": 0, "SaveSync": 0, "SaveDirty": 0, "SaveWrites": 0, "PlatformMuted": 0,
    "PlatformPaused": 0, "TouchDevice": 0, "LevelStartSent": 0, "LevelFailSent": 0, "AudioStateRead": 0,
    **{"Restored_" + v: 0 for _k, v in SAVE_KEYS}, "OverSound": 0, "CreditsOpen": 0, "DroneHum": 0,
    "BlockBlinks": 0, "GasPushTotal": 0, "GasPushApplied": 0, "GasPushShown": 0, "Shock_Fire": 0, "Shocks": 0, "Mortar_Left": 0, "Mortar_Timer": 0, "MortarTX": 0, "MortarTY": 0,
    "ShellsFired": 0, "MortarBlasts": 0, "Booms": 0, "Saw_Fire": 0, "SawsThrown": 0, "SawSpeed": 0, "MagnetPulses": 0,
    "MagnetPulsesApplied": 0, "Magnet_Fire": 0, "GemsMagnetised": 0, "Drone_Timer": 0, "DroneShots": 0, "BlowerUses": 0,
    "InfoOpen": 0, "InfoOpens": 0, "InfoCount": 0, "InfoCountP": 0, "InfoLines": "", "GemsRipped": 0,
    "XP": 0, "Level": 1, "XPNext": 25, "Paused": 0, "LevelTime": 0, "FreshPress": 0, "LevelUps": 0, "Card0": -1, "Card1": -1, "Card2": -1,
    "PickR": 0, "PickOk": 0, "PickDone": 0, "Chosen": -1, "Applied": 1, "SwapPending": 0, "Swaps": 0,
    "Slot1": 0, "Slot2": 0, "Slot3": 0, "BrokenHP": 0, "LastBrokenHP": 0,
    "State": "", "Dt": 0, "StartX": 0, "Distance": 0, "BestDistance": 0, "OverTime": 0,
    "NextFormationX": 0, "FormationCount": 0, "FormationIndex": 0, "Shape": "", "ShapeW": 0, "ShapeRows": 0,
    "SpawnX": 0, "FormationArt": 0, "Idx": 0, "Col": 0, "Row": 0, "Ch": "", "CellsSpawned": 0,
    "TowerStep": 0, "Blocked": 0,
    "PivotX": 0, "PivotY": 0, "AimX": 0, "AimY": 0, "TargetAngle": 0, "TurretAngle": 0, "InputTouch": 0,
    "LastTouchTime": -10, "HasAimed": 0, "AimHeld": 0, "AimFollow": 0, "AimTouch": 0, "TouchIdx": 0, "TouchIdx2": 0, "Firing": 0, "FireCooldown": 0, "AimOffset": 0, "ShotsFired": 0,
    "BulletStep": 0, "BulletHit": 0, "HitX": 0, "HitY": 0, "ShotsHit": 0,
    "CellsDestroyed": 0, "CloudX": 0, "CloudGap": 0, "LastFormation": -1,
    "GemsToPlace": 0, "GemPlaced": 0, "GemRoll": 0, "GemType": 0, "GemsReleased": 0,
    "RunGems": 0, "TotalGems": 0, "GemsCollected": 0, "GemsLost": 0, "GemsSaved": 0,
    "GemDX": 0, "GemDY": 0, "GemDist": 0, "GemStep": 0,
    "Damage": 1, "FireRate": 6, "Spread": 0, "TowerSpeed": 85, "PickupRadius": 90,
    **{k + "_Time": 0 for k in DATA["PowerUps"]}, **{k + "_Cool": 0 for k in DATA["PowerUps"]},
    "FX": 0, "FY": 0, "FB": 0, "CoreAlive": 0, "RegrowBlocked": 0, "Explosions": 0, "Fractures": 0, "Regrowths": 0,
    "Region": 0, "RegionCloudSpeed": 60, "RegionGemChance": 0.75, "RegionBannerTime": 0, "RegionHazardChance": 0, "RegionHazardMax": 1,
    **{k: 0 for k in ("HazardsToPlace", "HazPlaced", "HazardsPlaced", "HazX", "HazY", "GasCansBroken", "TarHits", "GasCansSeen",
                      "TarSeen", "StormPullTotal", "StormPullApplied", "TarLeft", "TarTinted", "TipHazard", "HazardTaught",
                      "HazRoll", "JamHits", "JamSeen", "JamLeft")}, "HazKind": "",
    "Salvo_Left": 0, "Salvo_Timer": 0, "PowerUsed": 0, "RocketStep": 0, "RocketHit": 0, "RocketsFired": 0, "Blasts": 0,
}


# ======================================================================= OBJECTS
def var(name, value):
    if isinstance(value, bool):
        return {"name": name, "type": "boolean", "value": value}
    if isinstance(value, (int, float)):
        return {"name": name, "type": "number", "value": value}
    if isinstance(value, str):
        return {"name": name, "type": "string", "value": value}
    if isinstance(value, list):
        return {"name": name, "type": "array", "children": [_child(v) for v in value]}
    if isinstance(value, dict):
        return {"name": name, "type": "structure", "children": [var(k, v) for k, v in value.items()]}
    raise TypeError(value)


def _child(value):
    v = var("", value)
    v.pop("name")
    return v


def base_obj(name, type_, variables=None):
    return {"assetStoreId": "", "name": name, "persistentUuid": uid("obj-" + name), "type": type_,
            "variables": [var(k, v) for k, v in (variables or {}).items()], "effects": [], "behaviors": []}


def frame(image, origin=(0, 0), points=None, mask=None, center=None):
    return {"hasCustomCollisionMask": mask is not None, "image": image,
            "points": [{"name": n, "x": x, "y": y} for n, (x, y) in (points or {}).items()],
            "originPoint": {"name": "origine", "x": origin[0], "y": origin[1]},
            "centerPoint": ({"automatic": False, "name": "centre", "x": center[0], "y": center[1]} if center
                            else {"automatic": True, "name": "centre", "x": 0, "y": 0}),
            "customCollisionMask": [[{"x": x, "y": y} for x, y in mask]] if mask else []}


def sprite(name, animations, variables=None, loop_time=None, frame_time=None, **frame_kw):
    """animations: [(name, [images])]. loop_time: seconds per frame for looping animations; frame_time: the same
    for an animation played once (it stops on its last frame)."""
    o = base_obj(name, "Sprite", variables)
    o.update({"adaptCollisionMaskAutomatically": False, "updateIfNotVisible": False, "animations": [
        {"name": an, "useMultipleDirections": False,
         "directions": [{"looping": loop_time is not None, "timeBetweenFrames": loop_time or frame_time or 1,
                         "sprites": [frame(img, **frame_kw) for img in imgs]}]}
        for an, imgs in animations]})
    return o


# The owner's 9-slice panel (art/ui/panel_9slice.png, 48 x 48): corners stay as drawn, edges and middle repeat.
PANEL9 = os.path.exists(os.path.join(ROOT, "art", "ui", "panel_9slice.png"))
PANEL9_BORDER = 13  # the owner's light middle starts 13 px in


def _panel_is_light():
    if not PANEL9:
        return False
    r, g, b, a = Image.open(os.path.join(ROOT, "art", "ui", "panel_9slice.png")).convert("RGBA").getpixel((24, 24))
    return (r + g + b) / 3 > 140


PANEL_LIGHT = _panel_is_light()


def ptext(name, size, dark_colour, light_colour, string="", bold=True):
    """Text that sits on a panel: dark ink without an outline on a light panel middle, else the bright colour."""
    if PANEL_LIGHT:
        return text(name, size, dark_colour, string, bold=bold, outline=False)
    return text(name, size, light_colour, string, bold=bold)


def panel(name, fallback_image, w, h, variables=None):
    """A panel of any size: the owner's 9-slice art if there is one, else the placeholder sprite."""
    if not PANEL9:
        return sprite(name, [("Idle", [fallback_image])], variables)
    o = base_obj(name, "PanelSpriteObject::PanelSprite", variables)
    b = PANEL9_BORDER
    o.update({"texture": "panel_9slice.png", "width": w, "height": h, "leftMargin": b, "topMargin": b,
              "rightMargin": b, "bottomMargin": b, "tiled": True})
    return o


def ram_object():
    """The ram: one frame per RAM SIZE level (the owner's sheet), each with a hit area cut to its plough's height,
    so the empty space above a small plough crushes nothing. Without the sheet: the placeholder, stretched."""
    frames = anim("power_ram")
    if len(frames) == 1:
        return sprite("Ram", [("Idle", frames)])
    o = sprite("Ram", [("Size%d" % i, [f]) for i, f in enumerate(frames)])
    for i, f in enumerate(frames):
        im = Image.open(os.path.join(GAME, "assets", f)).convert("RGBA")
        x0, y0, x1, y1 = im.getbbox()
        o["animations"][i]["directions"][0]["sprites"][0] = frame(f, mask=[(0, y0), (im.width, y0), (im.width, im.height), (0, im.height)])
    return o




def nine_slice(name, texture, w, h, mx, my, variables=None, tiled=True):
    o = base_obj(name, "PanelSpriteObject::PanelSprite", variables)
    o.update({"texture": texture, "width": w, "height": h, "leftMargin": mx, "topMargin": my, "rightMargin": mx,
              "bottomMargin": my, "tiled": tiled})
    return o


BUTTON9 = os.path.exists(os.path.join(ROOT, "art", "ui", "button_9slice.png"))
BUTTON_SIZE = {"SkipButton": (150, 50), "OffsetButton": (150, 50), "RestartButton": (240, 64), "SoundButton": (82, 50),
               "CreditsButton": (96, 34), "InfoButton": (76, 50), "ShopButton": (140, 46), "LeaderButton": (140, 46), "DoubleButton": (240, 50),
               "ReviveButton": (320, 64), "GiveUpButton": (200, 50), "ShopCloseButton": (150, 50), "RerollButton": (150, 50), "BoostButton": (BOOST_BTN[2], BOOST_BTN[3]),
               "GarageButton": (140, 46), "GaragePrevButton": (70, 70), "GarageNextButton": (70, 70), "GarageActButton": (200, 56),
               "GarageCloseButton": (150, 50)}


def button(name, fallback_image, w, h):
    """A button of any size: the owner's 9-slice button (12 px border) if there is one, else the placeholder."""
    if not BUTTON9:
        return sprite(name, [("Idle", [fallback_image])])
    return nine_slice(name, "button_9slice.png", w, h, 12, 12)


def saw_object():
    """The saw: one blade per SAW SIZE level (the owner's sheet, 84 x 84 slots), each with a round-ish hit area the
    size of its blade, so the empty corners cut nothing. Without the sheet: the placeholder, resized."""
    frames = anim("power_saw")
    if len(frames) == 1:
        return sprite("SawBlade", [("Spin", frames)], {"Dist": 0})
    import math
    o = sprite("SawBlade", [("Size%d" % i, [f]) for i, f in enumerate(frames)], {"Dist": 0})
    for i, f in enumerate(frames):
        im = Image.open(os.path.join(GAME, "assets", f)).convert("RGBA")
        x0, y0, x1, y1 = im.getbbox()
        r = max(x1 - x0, y1 - y0) / 2
        cx, cy = im.width / 2, im.height / 2
        oct_ = [(round(cx + r * math.cos(k * math.pi / 4 + math.pi / 8)), round(cy + r * math.sin(k * math.pi / 4 + math.pi / 8)))
                for k in range(8)]
        o["animations"][i]["directions"][0]["sprites"][0] = frame(f, mask=oct_)
    return o


def tiled(name, image, w, h):
    o = base_obj(name, "TiledSpriteObject::TiledSprite")
    o.update({"texture": image, "width": w, "height": h})
    return o


def text(name, size, color="255;255;255", string="", bold=True, outline=True):
    o = base_obj(name, "TextObject::Text")
    o["content"] = {"bold": bold, "isOutlineEnabled": outline, "isShadowEnabled": False, "italic": False,
                    "outlineColor": "20;16;24", "outlineThickness": 3, "shadowAngle": 90, "shadowBlurRadius": 0,
                    "shadowColor": "0;0;0", "shadowDistance": 3, "shadowOpacity": 160, "smoothed": True,
                    "underlined": False, "text": string, "font": "", "textAlignment": "left",
                    "verticalTextAlignment": "top", "characterSize": size, "lineHeight": 0, "color": color}
    return o


def tower_frames():
    """Track animation frames: the owner's art/tower/tower_<n>.png if any, else the placeholders, in number order."""
    def frames(folder):
        fs = glob.glob(os.path.join(folder, "tower_*.png"))
        fs = [f for f in fs if re.fullmatch(r"tower_\d+\.png", os.path.basename(f))]
        return [os.path.basename(f) for f in sorted(fs, key=lambda f: int(re.findall(r"\d+", os.path.basename(f))[0]))]
    return frames(os.path.join(ROOT, "art", "tower")) or frames(os.path.join(GAME, "assets"))


def build_objects():
    tower_mask = [(8, 16), (TOWER_FRONT_LOCAL, 16), (TOWER_FRONT_LOCAL, 96), (8, 96)]
    cell = tiled("Cell", "tile_stone.png", 12, 12)
    cell["variables"] = [var(k, v) for k, v in {"HP": 1, "MaxHP": 1, "Material": "Stone", "Flash": 0, "Stage": 0,
                                                 "HasCrack": 0, "Batch": 0, "Gem": 0, "FormIdx": 0, "Regrown": 0, "SliceX": 0, "SliceY": 0}.items()]
    return [
        sprite("Tower", tower_animations(), loop_time=DATA.get("TowerArt", {}).get("TrackFrameTime", 0.09),
               origin=(30, 96),
               mask=tower_mask, points={"TurretMount": tuple(MOUNT)}),
        sprite("Turret", [("Idle", ["turret.png"])], origin=TURRET_PIVOT, points={"Muzzle": (TURRET_PIVOT[0] + 34, TURRET_PIVOT[1])}),
        sprite("Bullet", [("Fly", anim("bullet"))], {"Extra": 0}, loop_time=0.05, origin=BULLET_TIP),
        sprite("MuzzleFlash", [("Flash", ["muzzle_flash.png"])], origin=(0, img_size("muzzle_flash.png")[1] // 2)),
        cell,
        sprite("Crack", [("Crack1", ["crack_1.png"]), ("Crack2", ["crack_2.png"])]),
        ram_object(),
        (nine_slice("XPBack", "xp_back_2x.png", XP_W, XP_H, 10, 8) if XP_OWNER else sprite("XPBack", [("Idle", ["xp_back.png"])])),
        sprite("XPFill", [("Idle", ["xp_fill.png"])]),
        button("BoostButton", "button_small.png", *BUTTON_SIZE["BoostButton"]),
        text("BoostText", 20, "255;255;255", "BOOST"),
        sprite("BoostFill", [("Idle", ["xp_fill.png"])]),
        text("LevelText", 20, "170;255;140", "LV 1"),
        panel("LevelPanel", "panel.png", 480, 460),
        ptext("LevelTitle", 30, "40;100;20", "170;255;140", "LEVEL UP!"),
        panel("PerkCard", "panel_row.png", 440, 104, {"Row": 0}),
        dict(ptext("PerkName", 24, "28;22;16", "255;255;255", "PERK"), variables=[var("Row", 0)]),
        dict(ptext("PerkDesc", 16, "45;85;25", "200;235;150", "what it does"), variables=[var("Row", 0)]),
        text("SwapText", 24, "255;225;150", "All slots full: tap a button below\nto replace it with the new active"),
        button("SkipButton", "button_small.png", *BUTTON_SIZE["SkipButton"]),
        text("SkipText", 22, "255;255;255", "SKIP"),
        sprite("Regrowth", [("Seed", ["regrowth.png"])], {"Batch": 0, "FormIdx": 0, "SliceX": 0, "SliceY": 0, "Life": 0}),
        text("RegionBanner", 30, "255;225;150", "ROCKY WASTELAND"),
        dict(text("TipText", 22, "255;240;170", "TIP"), content=dict(text("TipText", 22, "255;240;170", "TIP")["content"], textAlignment="center")),
        dict(text("PowerKey", 18, "255;255;255", "1"), variables=[var("Row", 0)]),
        sprite("Rocket", [("Fly", ["power_rocket.png"])], {"Extra": 0},
               origin=(img_size("power_rocket.png")[0] - 1, img_size("power_rocket.png")[1] // 2)),
        sprite("Blast", [("Boom", anim("power_blast"))], {"Life": 0}, frame_time=BLAST_LIFE / len(anim("power_blast")),
               origin=centre(anim("power_blast")[0])),
        # Rotates around its start (the centre point), not its middle: the beam leaves the muzzle.
        sprite("LaserBeam", [("Beam", ["power_laser.png"])], origin=(0, 4), center=(0, 4)),
        sprite("Shell", [("Fly", ["power_shell.png"])], {"SX": 0, "SY": 0, "TX": 0, "TY": 0, "T": 0}, origin=centre("power_shell.png")),
        saw_object(),
        sprite("Drill", [("Spin", anim("power_drill"))], loop_time=0.05),
        sprite("Pulse", [("Ring", ["power_pulse.png"])], {"Life": 0}),
        sprite("Drone", [("Hover", anim("power_drone"))], loop_time=0.06),
        sprite("SlowTint", [("Idle", ["slow_tint.png"])]),
        sprite("PowerButton", [(k, ["power_button_%s.png" % k.lower()]) for k in DATA["PowerUps"]], {"Row": 0}),
        sprite("PowerShade", [("Idle", ["power_shade.png"])], {"Row": 0}),
        sprite("Gem", [(n, ["gem_%s.png" % n.lower()]) for n, _ in GEM_TYPES],
               {"Type": 1, "Value": 1, "VX": 0, "VY": 0, "Magnet": 0, "Speed": 0}, origin=(6, 6)),
        sprite("GemMark", [(n, ["gem_mark_%s.png" % n.lower()]) for n, _ in GEM_TYPES]),
        sprite("HazardMark", [(m, ["hazard_%s.png" % {"Tar": "tar", "Jam": "jam"}.get(info.get("Special"), "gas")]) for m, info in HAZARDS]),
        dict(text("GemPopup", 24, "120;230;255", "+1"), variables=[var("Life", 0)]),
        text("ComboText", 30, "255;210;80", "COMBO 10"),
        sprite("BestFlag", [("Idle", ["best_flag.png"])]),
        text("BestFlagText", 16, "255;210;80", "BEST"),
        dict(text("MarkerText", 16, "230;230;220", "100 m"), variables=[var("Row", 0)]),
        text("MarkerBanner", 40, "255;210;80", "NEW BEST!"),
        panel("MissionPanel", "panel.png", 440, 128),
        ptext("MissionText", 19, "28;22;16", "255;255;255", "MISSIONS"),
        sprite("MissionIcon", [("Idle", ["mission_trophy.png"])]),
        text("MissionBanner", 24, "120;255;160", "MISSION DONE!"),
        text("ComboPop", 20, "120;230;255", "SMASH!"),
        sprite("Debris", [("Chip%d" % i, [f]) for i, f in enumerate(anim("debris"))], {"VX": 0, "VY": 0, "Life": 0},
               origin=centre(anim("debris")[0])),
        sprite("Spark", [("Hit", anim("spark"))], {"Life": 0}, frame_time=SPARK_LIFE / len(anim("spark")),
               origin=centre(anim("spark")[0])),
        sprite("Crosshair", [("Aim", ["crosshair.png"])], origin=(16, 16)),
        sprite("Cloud", [("Roll", anim("cloud"))], loop_time=0.22, origin=CLOUD_ORIGIN),
        tiled("Ground", "ground.png", 540, GROUND_H),
        tiled("SkyWide", "sky_wide.png", 540, 960),
        tiled("SkyTop", "sky_top.png", 540, 4),
        tiled("GroundFill", "ground_fill.png", 540, 4),
        tiled("GasFill", "gas_fill.png", 4, 960),
        # UI layer
        text("DistanceText", 40, string="0 m"),
        text("BestText", 20, "255;225;150", "BEST 0 m"),
        text("GasText", 20, "200;235;150", "GAS"),
        text("GemText", 20, "120;230;255", "GEMS 0"),
        ptext("GemsResultText", 22, "20;90;140", "120;230;255", "GEMS +0"),
        button("OffsetButton", "button_small.png", *BUTTON_SIZE["OffsetButton"]),
        text("OffsetText", 20, string="AIM +80"),
        text("HintText", 28, "255;255;255", "TOUCH AND HOLD TO START"),
        sprite("WarningEdge", [("Idle", ["warning_edge.png"])]),
        panel("Panel", "panel.png", 440, 300),
        ptext("GameOverTitle", 44, "50;110;20", "160;230;80", "ENGULFED!"),
        ptext("ResultText", 30, "28;22;16", "255;255;255", "DISTANCE 0 m"),
        ptext("BestResultText", 26, "130;70;10", "255;225;150", "BEST 0 m"),
        button("RestartButton", "button.png", *BUTTON_SIZE["RestartButton"]),
        text("RestartText", 28, "40;24;8", "RESTART", outline=False),
        button("SoundButton", "button_small.png", *BUTTON_SIZE["SoundButton"]),
        button("InfoButton", "button_small.png", *BUTTON_SIZE["InfoButton"]),
        text("InfoButtonText", 17, string="INFO"),
        panel("InfoPanel", "panel.png", 500, 600),
        ptext("InfoText", 16, "28;22;16", "255;255;255", "INFO"),
        text("SoundText", 17, string="SOUND"),
        button("CreditsButton", "button_small.png", *BUTTON_SIZE["CreditsButton"]),
        text("CreditsTitle", 16, "40;24;8", "CREDITS", outline=False),
        button("ShopButton", "button_small.png", *BUTTON_SIZE["ShopButton"]),
        text("ShopButtonText", 22, "40;24;8", "SHOP", outline=False),
        button("GarageButton", "button_small.png", *BUTTON_SIZE["GarageButton"]),
        text("GarageButtonText", 22, "40;24;8", "GARAGE", outline=False),
        panel("GaragePanel", "panel.png", 500, 560),
        ptext("GarageTitle", 28, "28;22;16", "255;225;150", "GARAGE"),
        sprite("GaragePreview", tower_animations(), loop_time=DATA.get("TowerArt", {}).get("TrackFrameTime", 0.09)),
        ptext("GarageName", 28, "28;22;16", "255;255;255", "RUST BUCKET"),
        ptext("GarageNote", 17, "60;50;40", "220;220;210", "", bold=False),
        ptext("GarageCount", 17, "60;50;40", "220;220;210", "1 / 9", bold=False),
        button("GaragePrevButton", "button_small.png", *BUTTON_SIZE["GaragePrevButton"]),
        text("GaragePrevText", 34, "40;24;8", "<", outline=False),
        button("GarageNextButton", "button_small.png", *BUTTON_SIZE["GarageNextButton"]),
        text("GarageNextText", 34, "40;24;8", ">", outline=False),
        button("GarageActButton", "button_small.png", *BUTTON_SIZE["GarageActButton"]),
        text("GarageActText", 24, "40;24;8", "USE", outline=False),
        button("GarageCloseButton", "button_small.png", *BUTTON_SIZE["GarageCloseButton"]),
        text("GarageCloseText", 22, "40;24;8", "CLOSE", outline=False),
        button("LeaderButton", "button_small.png", *BUTTON_SIZE["LeaderButton"]),
        text("LeaderTitle", 22, "40;24;8", "TOP RUNS", outline=False),
        button("DoubleButton", "button_small.png", *BUTTON_SIZE["DoubleButton"]),
        text("DoubleText", 20, "40;24;8", "WATCH AD: x2 GEMS", outline=False),
        panel("DownPanel", "panel.png", 380, 260),
        ptext("DownTitle", 30, "120;30;20", "255;120;90", "THE GAS GOT YOU!"),
        button("ReviveButton", "button.png", *BUTTON_SIZE["ReviveButton"]),
        text("ReviveText", 24, "40;24;8", "WATCH AD: REVIVE", outline=False),
        button("GiveUpButton", "button_small.png", *BUTTON_SIZE["GiveUpButton"]),
        text("GiveUpText", 22, "40;24;8", "GIVE UP", outline=False),
        panel("ShopPanel", "panel.png", 500, 560),
        ptext("ShopTitle", 28, "28;22;16", "255;225;150", "SHOP"),
        ptext("ShopNote", 17, "60;50;40", "220;220;210", "Boosters are used at the start of your next run.", bold=False),
        panel("ShopCard", "panel_row.png", 460, 104, {"Row": 0}),
        dict(ptext("ShopName", 20, "28;22;16", "255;255;255", "BOOSTER"), variables=[var("Row", 0)]),
        dict(ptext("ShopDesc", 18, "45;85;25", "200;235;150", "what it does"), variables=[var("Row", 0)]),
        button("ShopCloseButton", "button_small.png", *BUTTON_SIZE["ShopCloseButton"]),
        text("ShopCloseText", 22, "40;24;8", "CLOSE", outline=False),
        panel("LeaderPanel", "panel_solid.png", 512, 450),
        ptext("LeaderText", 20, "28;22;16", "235;235;225", "TOP RUNS", bold=False),
        button("RerollButton", "button_small.png", *BUTTON_SIZE["RerollButton"]),
        text("RerollText", 22, "40;24;8", "REROLL", outline=False),
        panel("CreditsPanel", "panel_solid.png", 512, 450),
        ptext("CreditsText", 15, "28;22;16", "235;235;225", CREDITS_TEXT, bold=False),

    ]


def inst(name, x, y, z=0, layer="", w=None, h=None):
    d = {"angle": 0, "customSize": w is not None, "height": h or 0, "width": w or 0, "layer": layer,
         "locked": False, "name": name, "persistentUuid": uid("inst-%s-%s-%s" % (name, x, y)),
         "x": x, "y": y, "zOrder": z, "numberProperties": [], "stringProperties": [], "initialVariables": []}
    return d


def build_instances():
    g = T["GroundY"]
    tx = T["TowerStartX"]
    return [
        inst("SkyWide", 0, 0, 0, "Sky", w=540, h=960),
        inst("SkyTop", 0, -4, 0, "Sky", w=540, h=4),
        inst("GroundFill", 0, g + GROUND_H, 1, w=540, h=4),
        inst("GasFill", -2000, -20, 39, w=4, h=1000),
        inst("Ground", 0, g, 1, w=540, h=GROUND_H),
        inst("Tower", tx, g, 20),
        inst("Turret", tx + MOUNT[0] - 30, g - 96 + MOUNT[1], 23),
        inst("MuzzleFlash", tx + MOUNT[0] - 30 + 34, g - 96 + MOUNT[1], 24),
        dict(inst("Cloud", tx - 22 - T["CloudStartGap"], -20, 40), customSize=CLOUD_SCALE != 1,
             width=img_size(anim("cloud")[0])[0] * CLOUD_SCALE, height=img_size(anim("cloud")[0])[1] * CLOUD_SCALE),
        inst("Crosshair", tx + 220, g - 86, 50),
        inst("BestFlag", -500, g - 46, 18),
        inst("BestFlagText", -500, g - 72, 18),
        dict(inst("MarkerText", -500, g + 8, 3), initialVariables=[var("Row", 0)], persistentUuid=uid("marker-0")),
        dict(inst("MarkerText", -500, g + 8, 3), initialVariables=[var("Row", 1)], persistentUuid=uid("marker-1")),
        *power_instances(),
        # UI (540 x 960)
        inst("WarningEdge", 0, 0, 0, "UI"),
        inst("DistanceText", 16, 10, 5, "UI"),
        inst("BestText", 18, 58, 5, "UI"),
        inst("GasText", 18, 84, 5, "UI"),
        inst("GemText", 18, 108, 5, "UI"),
        inst("RegionBanner", 120, 190, 6, "UI"),
        inst("TipText", 100, 250, 7, "UI"),
        inst("ComboText", 380, 60, 8, "UI"),
        inst("ComboPop", 380, 104, 8, "UI"),
        inst("MarkerBanner", 160, 300, 9, "UI"),
        inst("MissionPanel", 50, 668, 11, "UI", w=440, h=128),
        inst("MissionIcon", 444, 678, 12, "UI"),
        inst("MissionText", 72, 686, 12, "UI"),
        inst("MissionBanner", 120, 360, 9, "UI"),
        inst("XPBack", XP_X, XP_Y, 5, "UI", w=XP_W, h=XP_H),
        inst("XPFill", XP_FILL[0], XP_FILL[1], 6, "UI", w=1, h=XP_FILL[3]),
        inst("BoostButton", BOOST_BTN[0], BOOST_BTN[1], 20, "UI", w=BOOST_BTN[2], h=BOOST_BTN[3]),
        inst("BoostText", BOOST_BTN[0] + 30, BOOST_BTN[1] + 14, 22, "UI"),
        inst("BoostFill", BOOST_BTN[0] + 12, BOOST_BTN[1] + BOOST_BTN[3] - 15, 21, "UI", w=1, h=6),
        inst("LevelText", 470, 112, 6, "UI"),
        inst("LevelPanel", 30, 250, 40, "UI", w=480, h=460),
        inst("LevelTitle", 70, 275, 41, "UI"),
        *level_card_instances(),
        inst("SwapText", 60, 640, 41, "UI"),
        inst("SkipButton", 195, 820, 41, "UI"),
        inst("SkipText", 245, 832, 42, "UI"),
        inst("OffsetButton", 374, 14, 5, "UI"),
        inst("OffsetText", 398, 26, 6, "UI"),
        inst("HintText", 70, 820, 5, "UI"),
        inst("Panel", 50, 250, 10, "UI", w=440, h=350),
        inst("GameOverTitle", 150, 270, 11, "UI"),
        inst("ResultText", 110, 330, 11, "UI"),
        inst("BestResultText", 110, 371, 11, "UI"),
        inst("GemsResultText", 110, 409, 11, "UI"),
        inst("DoubleButton", 150, 448, 11, "UI", w=240, h=50),
        inst("DoubleText", 160, 460, 12, "UI"),
        inst("RestartButton", 150, 515, 11, "UI", w=240, h=64),
        inst("RestartText", 210, 530, 12, "UI"),
        inst("SoundButton", 284, 14, 5, "UI", w=82, h=50),
        inst("InfoButton", 200, 14, 5, "UI", w=76, h=50),
        inst("InfoButtonText", 212, 26, 6, "UI"),
        inst("InfoPanel", 20, 110, 80, "UI", w=500, h=600),
        inst("InfoText", 44, 132, 81, "UI"),
        inst("SoundText", 292, 26, 6, "UI"),
        inst("ShopButton", 50, 612, 11, "UI", w=140, h=46),
        inst("GarageButton", 200, 612, 11, "UI", w=140, h=46),
        inst("GarageButtonText", 220, 622, 12, "UI"),
        inst("GaragePanel", 20, 170, 54, "UI", w=500, h=560),
        inst("GarageTitle", 44, 190, 55, "UI"),
        inst("GarageCount", 250, 232, 55, "UI"),
        inst("GaragePreview", 180, 256, 55, "UI", w=180, h=288),
        inst("GaragePrevButton", 44, 365, 55, "UI", w=70, h=70),
        inst("GaragePrevText", 64, 375, 56, "UI"),
        inst("GarageNextButton", 426, 365, 55, "UI", w=70, h=70),
        inst("GarageNextText", 446, 375, 56, "UI"),
        inst("GarageName", 200, 552, 55, "UI"),
        inst("GarageNote", 100, 590, 55, "UI"),
        inst("GarageActButton", 170, 616, 55, "UI", w=200, h=56),
        inst("GarageActText", 220, 628, 56, "UI"),
        inst("GarageCloseButton", 195, 676, 55, "UI", w=150, h=50),
        inst("GarageCloseText", 235, 688, 56, "UI"),
        inst("ShopButtonText", 90, 622, 12, "UI"),
        inst("LeaderButton", 350, 612, 11, "UI", w=140, h=46),
        inst("LeaderTitle", 365, 622, 12, "UI"),
        inst("CreditsButton", 434, 916, 11, "UI", w=96, h=34),
        inst("CreditsTitle", 370, 622, 12, "UI"),
        inst("DownPanel", 80, 330, 30, "UI", w=380, h=260),
        inst("DownTitle", 110, 352, 31, "UI"),
        inst("ReviveButton", 110, 415, 31, "UI", w=320, h=64),
        inst("ReviveText", 140, 432, 32, "UI"),
        inst("GiveUpButton", 170, 505, 31, "UI", w=200, h=50),
        inst("GiveUpText", 220, 517, 32, "UI"),
        inst("ShopPanel", 20, 170, 50, "UI", w=500, h=560),
        inst("ShopTitle", 44, 190, 51, "UI"),
        inst("ShopNote", 44, 234, 51, "UI"),
        *shop_card_instances(),
        inst("ShopCloseButton", 195, 650, 51, "UI", w=150, h=50),
        inst("ShopCloseText", 235, 662, 52, "UI"),
        inst("LeaderPanel", 14, 150, 60, "UI", w=512, h=450),
        inst("LeaderText", 40, 174, 61, "UI"),
        inst("RerollButton", 195, 722, 41, "UI", w=150, h=50),
        inst("RerollText", 215, 734, 42, "UI"),
        inst("CreditsPanel", 14, 150, 60, "UI", w=512, h=450),
        inst("CreditsText", 36, 172, 61, "UI"),
    ]


def shop_card_instances():
    out = []
    for c in range(len(DATA.get("Shop", {}).get("Boosters", []))):
        y = 268 + c * 120
        for o in (inst("ShopCard", 40, y, 51, "UI", w=460, h=106), inst("ShopName", 60, y + 16, 52, "UI"),
                  inst("ShopDesc", 60, y + 60, 52, "UI")):
            o["initialVariables"] = [var("Row", c)]
            o["persistentUuid"] = uid("shop-%s-%d" % (o["name"], c))
            out.append(o)
    return out


def level_card_instances():
    out = []
    for c in range(3):
        y = 330 + c * 120
        for o in (inst("PerkCard", 50, y, 41, "UI", w=440, h=104), inst("PerkName", 70, y + 14, 42, "UI"),
                  inst("PerkDesc", 70, y + 50, 42, "UI")):
            o["initialVariables"] = [var("Row", c)]
            o["persistentUuid"] = uid("card-%s-%d" % (o["name"], c))
            out.append(o)
    return out


def power_instances():
    out = []
    y = T.get("ButtonStripY", 892)
    for i in range(int(T.get("ActiveSlots", 3))):
        x = 22 + i * 172
        b = inst("PowerButton", x, y, 20, "UI", w=150, h=60)
        sh = inst("PowerShade", x, y, 21, "UI", w=150, h=60)
        k = inst("PowerKey", x + 6, y + 4, 22, "UI")
        for o in (b, sh, k):
            o["initialVariables"] = [var("Row", i)]
            o["persistentUuid"] = uid("power-%s-%d" % (o["name"], i))
        out += [b, sh, k]
    out += [inst("Ram", -500, -500, 24), inst("LaserBeam", -500, -800, 24), inst("Drill", -500, -1100, 24),
            inst("Drone", -500, -1400, 25), inst("SlowTint", 0, 0, 1, "UI", w=540, h=960)]
    return out


def layer(name):
    return {"ambientLightColorB": 200, "ambientLightColorG": 200, "ambientLightColorR": 200,
            "camera2DPlaneMaxDrawingDistance": 5000, "camera3DFarPlaneDistance": 10000,
            "camera3DFieldOfView": 45, "camera3DNearPlaneDistance": 3, "cameraType": "",
            "followBaseLayerCamera": False, "isLightingLayer": False, "isLocked": False, "name": name,
            "renderingType": "2d", "visibility": True,
            "cameras": [{"defaultSize": True, "defaultViewport": True, "height": 0, "viewportBottom": 1,
                         "viewportLeft": 0, "viewportRight": 1, "viewportTop": 0, "width": 0}],
            "effects": []}


def build_resources():
    res = []
    for f in sorted(glob.glob(os.path.join(GAME, "assets", "*.png"))):
        n = os.path.basename(f)
        res.append({"file": "assets/" + n, "kind": "image", "metadata": "", "name": n, "smoothed": False,
                    "userAdded": True})
    for f in sorted(glob.glob(os.path.join(GAME, "assets", "*.mp3"))):
        n = os.path.basename(f)
        music = n.startswith("music_")
        res.append({"file": "assets/" + n, "kind": "audio", "metadata": "", "name": n, "preloadAsMusic": music,
                    "preloadAsSound": not music, "preloadInCache": False, "userAdded": True})
    return res


def zone_of(cost):
    """The zone whose lane budget fits a formation (hand-drawn art goes where its difficulty belongs)."""
    for zi, z in enumerate(GEN["Zones"]):
        if cost <= z["Budget"][1]:
            return zi
    return max(0, len(GEN["Zones"]) - 1)


def region_deck_lists():
    """RegionDecks[r]: the formations region r draws from: its generated buildings and the art formations of its
    difficulty (each art one twice, so the owner's art shows up often). Falls back to every playable formation."""
    n = len(DATA["Regions"])
    decks = [[] for _ in range(n)]
    for i, f in enumerate(ALL_FORMATIONS):
        if int(f.get("Weight", 1)) <= 0:
            continue
        if "Region" in f:
            decks[min(f["Region"], n - 1)].append(i)
        elif f["Texture"] and GEN["Zones"]:
            decks[min(zone_of(lane_cost(f)), n - 1)] += [i, i]
    playable = [i for i, f in enumerate(ALL_FORMATIONS) if int(f.get("Weight", 1)) > 0]
    return [d or playable for d in decks]


def global_variables():
    forms = [{"Name": f["Name"], "Shape": "|".join(f["Rows"]), "Art": 1 if f["Texture"] else 0}
             for f in ALL_FORMATIONS]
    for f in ALL_FORMATIONS:
        widths = {len(r) for r in f["Rows"]}
        assert len(widths) == 1, "Formation %s: every row needs the same width" % f["Name"]
    deck = [i for i, f in enumerate(ALL_FORMATIONS) for _ in range(int(f.get("Weight", 1)))]
    region_decks = region_deck_lists()
    easy = [i for i, f in enumerate(ALL_FORMATIONS)
            if lane_cost(f) <= T.get("EasyLaneShots", 40) and int(f.get("Weight", 1)) > 0 and f.get("Region", 0) == 0]
    return [var("Tuning", T), var("Materials", DATA["Materials"]), var("Formations", forms),
            var("FormationDeck", deck), var("EasyDeck", easy), var("Gems", DATA["Gems"]),
            var("Upgrades", DATA["Upgrades"]), var("PowerUps", DATA["PowerUps"]), var("Regions", DATA["Regions"]), var("Mods", DATA.get("Mods", {})),
            var("Missions", DATA["Missions"]), var("MissionRewards", DATA["MissionRewards"]),
            var("RegionDecks", region_decks), var("SaveLoaded", 0), var("SaveAsked", 0), var("BridgeOff", 0),
            var("GameReadySent", 0), var("MusicStarted", 0), var("Save", {k: 0 for k, _v in SAVE_KEYS})]


def scene_json(name, objects, instances, events, layers, variables, groups, bg=(0, 0, 0)):
    return {
        "b": bg[2], "v": bg[1], "r": bg[0],
        "disableInputWhenNotFocused": True, "mangledName": name, "name": name,
        "standardSortMethod": True, "stopSoundsOnStartup": True, "title": "",
        "uiSettings": {"grid": False, "gridType": "rectangular", "gridWidth": 12, "gridHeight": 12, "gridDepth": 32,
                       "gridOffsetX": 0, "gridOffsetY": 0, "gridOffsetZ": 0, "gridColor": 10401023, "gridAlpha": 0.8,
                       "snap": False, "zoomFactor": 0.8, "windowMask": False, "selectedLayer": "",
                       "gameEditorMode": "instances-editor"},
        "objectsGroups": groups, "variables": variables, "instances": instances, "objects": objects,
        "objectsFolderStructure": {"folderName": "__ROOT", "children": [{"objectName": o["name"]} for o in objects]},
        "events": events, "layers": layers, "behaviorsSharedData": [],
    }


def bridge_extension():
    """The Playgama Bridge extension with this game's config (the leaderboard; the Playgama-hosted leaderboard
    service when data Platform.SaasPublicToken is set)."""
    ext = json.loads(json.dumps(BRIDGE_EXT))
    fn = next(f for f in ext["eventsFunctions"] if f["name"] == "onFirstSceneLoaded")
    ev0 = fn["events"][0]
    code = ev0["inlineCode"]
    text = "\n".join(code) if isinstance(code, list) else code
    m = re.search(r"window\.bridgeOptions = (\{.*?\n\})\n", text, re.S)
    if not m:
        raise SystemExit("PlaygamaBridge.json: window.bridgeOptions not found (a new extension version?)")
    opts = json.loads(m.group(1))
    plat = DATA.get("Platform", {})
    opts["leaderboards"] = [{"id": plat.get("Leaderboard", "best_distance"), "isMain": True}]
    if plat.get("SaasPublicToken"):
        opts["saas"] = {"publicToken": plat["SaasPublicToken"],
                        "leaderboards": {"platforms": plat.get("SaasPlatforms", ["playgama", "crazy_games", "qa_tool"])}}
    text = text.replace(m.group(1), json.dumps(opts, indent=4))
    # Required step 1: the same options as playgama-bridge-config.json next to index.html (export.sh copies it).
    with open(os.path.join(GAME, "playgama-bridge-config.json"), "w") as cf:
        json.dump(opts, cf, indent=4)
    ev0["inlineCode"] = text.split("\n") if isinstance(code, list) else text
    return ext


BRIDGE_OPTIONS_NOTE = "the Bridge options are written by bridge_extension()"


def build_project():
    objects = build_objects()
    scene_events = [
        comment("TOWER RUSH. Every system is an external event (Project manager > External "
                "events), included here in this order. Tuning numbers are the global variable Tuning; "
                "formations are the global variable Formations."),
    ] + [link(name) for name, _ in SYSTEMS]
    scene = scene_json("Game", objects, build_instances(), scene_events, [layer("Sky"), layer(""), layer("UI")],
                       [var(k, v) for k, v in SCENE_VARS.items()],
                       [{"name": "GameOverUI", "objects": [{"name": n} for n in (
                           "Panel", "GameOverTitle", "ResultText", "BestResultText", "GemsResultText", "RestartButton",
                           "RestartText", "CreditsButton", "CreditsTitle", "ShopButton", "ShopButtonText", "GarageButton", "GarageButtonText")]},
                        {"name": "GarageUI", "objects": [{"name": n} for n in ("GaragePanel", "GarageTitle", "GarageCount", "GaragePreview",
                            "GaragePrevButton", "GaragePrevText", "GarageNextButton", "GarageNextText", "GarageName", "GarageNote",
                            "GarageActButton", "GarageActText", "GarageCloseButton", "GarageCloseText")]},
                        {"name": "DownUI", "objects": [{"name": n} for n in ("DownPanel", "DownTitle", "ReviveButton", "ReviveText", "GiveUpButton", "GiveUpText")]},
                        {"name": "ShopUI", "objects": [{"name": n} for n in ("ShopPanel", "ShopTitle", "ShopNote", "ShopCard", "ShopName", "ShopDesc", "ShopCloseButton", "ShopCloseText")]},
                        {"name": "LeaderUI", "objects": [{"name": n} for n in ("LeaderPanel", "LeaderText")]},
                        {"name": "TopHUD", "objects": [{"name": n} for n in ("DistanceText", "BestText", "GasText", "GemText", "XPBack", "XPFill",
                                                                             "LevelText", "SoundButton", "SoundText", "OffsetButton", "OffsetText", "InfoButton", "InfoButtonText")]},
                        {"name": "InfoUI", "objects": [{"name": n} for n in ("InfoPanel", "InfoText")]},
                        {"name": "BottomHUD", "objects": [{"name": n} for n in ("PowerButton", "PowerShade", "PowerKey", "BoostButton", "BoostText", "BoostFill")]},
                        {"name": "MissionUI", "objects": [{"name": n} for n in ("MissionPanel", "MissionText", "MissionIcon")]},
                        {"name": "BoostUI", "objects": [{"name": n} for n in ("BoostButton", "BoostText", "BoostFill")]},
                        {"name": "CreditsUI", "objects": [{"name": n} for n in ("CreditsPanel", "CreditsText")]}, {"name": "LevelUI", "objects": [{"name": n} for n in ("LevelPanel", "LevelTitle", "PerkCard", "PerkName", "PerkDesc")]},
                        {"name": "SwapUI", "objects": [{"name": n} for n in ("SwapText", "SkipButton", "SkipText")]}],
                       bg=(236, 196, 150))
    return {
        "firstLayout": "Game",
        "gdVersion": {"build": 285, "major": 5, "minor": 6, "revision": 0},
        "properties": {
            "adaptGameResolutionAtRuntime": True, "antialiasingMode": "none", "antialisingEnabledOnMobile": False,
            "folderProject": False, "orientation": "portrait", "packageName": "com.lonewolfproduction.towerrush",
            "pixelsRounding": True, "projectUuid": uid("project"), "scaleMode": "nearest",
            "sizeOnStartupMode": "scaleOuter", "templateSlug": "", "useDeprecatedZeroAsDefaultStringVariable": False,
            "version": "0.1.0", "name": "Tower Rush",
            "description": "Blast a path through stone with your tracked tower before the gas cloud catches you.",
            "author": "", "windowWidth": 540, "windowHeight": 960, "latestCompilationDirectory": "",
            "maxFPS": 60, "minFPS": 20, "verticalSync": False, "platformSpecificAssets": {},
            "loadingScreen": {"backgroundColor": 0, "backgroundFadeInDuration": 0.2,
                              "backgroundImageResourceName": "", "gdevelopLogoStyle": "light",
                              "logoAndProgressFadeInDuration": 0.2, "logoAndProgressLogoFadeInDelay": 0.2,
                              "minDuration": 0, "progressBarColor": 16777215, "progressBarHeight": 16,
                              "progressBarMaxWidth": 300, "progressBarMinWidth": 40,
                              "progressBarWidthPercent": 40, "showGDevelopSplash": False, "showProgressBar": True},
            "watermark": {"placement": "bottom-left", "showWatermark": False},
            "authorIds": [], "authorUsernames": [], "categories": ["action"], "playableDevices": ["mobile", "keyboard"],
            "extensionProperties": [], "platforms": [{"name": "GDevelop JS platform"}],
            "currentPlatform": "GDevelop JS platform",
        },
        "resources": {"resources": build_resources()},
        "objects": [], "objectsFolderStructure": {"folderName": "__ROOT", "children": []}, "objectsGroups": [],
        "variables": global_variables(),
        "layouts": [scene],
        "externalEvents": [{"associatedLayout": "Game", "lastChangeTimeStamp": 0, "name": n, "events": f()}
                           for n, f in SYSTEMS]
,
        "tests": [], "eventsFunctionsExtensions": [bridge_extension()] if BRIDGE_EXT else [], "externalLayouts": [],
    }


def _hash(path):
    return hashlib.sha256(open(path, "rb").read()).hexdigest() if os.path.exists(path) else None


def main():
    if os.path.exists(OUT) and os.path.exists(STAMP) and "--force" not in sys.argv:
        if json.load(open(STAMP)).get("sha256") != _hash(OUT):
            print("game/TowerRush.json was changed (in GDevelop?) since the last build. Not overwriting it.\n"
                  "Use --force to replace it anyway (the editor changes are lost).")
            sys.exit(1)
    project = build_project()
    with open(OUT, "w", encoding="utf-8") as f:
        json.dump(project, f, indent=1, ensure_ascii=False)
    json.dump({"sha256": _hash(OUT)}, open(STAMP, "w"))
    print("Wrote", os.path.relpath(OUT, ROOT))


if __name__ == "__main__":
    main()
