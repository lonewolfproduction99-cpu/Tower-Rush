# Tower Rush

A portrait-mode (540 × 960) side-scrolling arcade game made with **GDevelop 5**. You command a mechanical tower on tank tracks. It drives right on its own. You shoot paths through stone formations made of small cells. A gas cloud follows you from behind.

**Status: Phases 1–4.** Phase 1: the tower, turret, bullets, destructible cells, the cloud, distance and best distance, and restart. Phase 2: gems hidden in obstacles, collected for a saved total, and better obstacle selection. Phase 3: an upgrade shop spending saved gems, and three power-up weapons (ram, rocket salvo, laser). Phase 4: special materials (explosives with chain reactions, fracture points, reinforced metal, regrowing growth with a core) and five regions. The tower, background, road and obstacles are the owner's art; the rest is code-drawn placeholder art.

## Play it

- **In the browser:** open `docs/index.html` through any local web server, e.g. `cd docs && python3 -m http.server 8000`, then visit http://localhost:8000. Browsers block games opened as `file://`.
- **GitHub Pages:** in the repository settings, set Pages to deploy from this branch, folder `/docs`.
- **In GDevelop:** File > Open project > `game/TowerRush.json`, then press Preview.

Controls:
- **Phone:** press anywhere below the top bar and drag to aim. The turret fires while your finger is down. The crosshair sits 80 px above your finger so the target stays visible. Tap **AIM +80** to change that offset (0 to 160, saved). Once a press has started in the play area, you can slide your finger down over the power buttons (to aim at the bottom rows) and it keeps aiming and firing until you lift it. A press that starts on the button strip only works the buttons.
- **PC:** the mouse aims. Hold the left button to fire. On the game-over screen, **R** or **Space** restarts.

## How the project is organised

All gameplay is **native GDevelop events**, with no JavaScript blocks. Each system is an external event (Project manager > External events). The `Game` scene includes them in this order:

| External events | Owns (scene variables) | Does |
|---|---|---|
| `UpgradeManager` | Damage, FireRate, Spread, TowerSpeed, PickupRadius | the stats, from this run's perk levels |
| `LevelSystem` | XP, Level, Paused, cards, Lv_<Upgrade>, PowerLv_<Power>, Slot1..3 | XP from broken pieces, level-up pause and perk choice, active slots, swapping |
| `RunManager` | State, Dt, StartX, Distance, BestDistance, OverTime | start, frame time, distance, game over, best distance (storage), restart |
| `RegionManager` | Region, RegionCloudSpeed, RegionGemChance, RegionBannerTime | regions by distance: gas speed, gem chance, sky tint, banner |
| `ObstacleGenerator` | NextFormationX, FormationCount, LastFormation, Shape… | picks and builds formations ahead of the camera, hides gems in them, removes cells left behind |
| `PowerUps` | <Power>_Time, <Power>_Cool, Salvo_Left/Timer, PowerUsed, RocketsFired, Blasts | the power buttons, ram, rockets and blasts, laser beam |
| `TowerController` | TowerStep, Blocked | auto-drive, stop on any cell in the way |
| `BoostSystem` | Fuel, Boost*, BoostButton/Text/Fill | fuel from broken pieces, BOOST input (Space / button / its own finger), boosting and ramming |
| `HazardSystem` | StormPullTotal, TarLeft | hazard blocks: GAS CAN pulls the gas closer, TAR slows the tower |
| `ComboSystem` | Combo*, Shake*, HitStop | SMASH combos (bonus gems), screen shake, hit-stop |
| `MarkerSystem` | PassedBest, NewBestHits | best-distance flag, NEW BEST!, 100 m signs |
| `MissionSystem` | M1..3, MT1..3 (saved), MissionGems | three goals that pay gems and get harder |
| `GarageSystem` | Skin, SkinOwned_* (saved), GarageOpen | tower skins bought with gems |
| `TurretController` | Aim*, Pivot*, TurretAngle, InputTouch, Firing, FireCooldown, AimOffset | mouse/touch aim, smooth turning, chassis-safe angles, firing, muzzle flash |
| `ProjectileSystem` | BulletStep, BulletHit, HitX/Y | ray-cast bullets (no tunnelling), damage |
| `ObstacleGrid` | CellsDestroyed + Cell variables | breaks every cell whose HP reached 0 (from any weapon): gem release, debris; hit flash, sparks |
| `GemSystem` | RunGems, TotalGems, GemsCollected, GemsLost, GemsSaved | loose gems: fall, bounce, pickup radius, collection, saved total |
| `CloudController` | CloudX, CloudGap | the pursuing cloud, catching the tower |
| `CameraAndHUD` | — (reads only) | camera follow, ground, HUD, warning |

Only the system that owns a variable writes to it. The others only read it.

### Tuning and content (global variables)

- **`Tuning`:** speeds, fire rate, damage, the cloud's start gap, spawn distances and so on. The defaults follow the design brief: tower 85 px/s, cloud 60 px/s, 450 px gap, 6 shots/s, 1 damage, bullets at 900 px/s.
- **`Materials`:** one entry per cell type: `Char` (its letter in a formation), `HP`, `Tile` (a 12 × 12 image for text-grid formations), `MapColor` (its colour in material maps) and `DebrisColor`. The current types are Stone `#` (1 HP), Hardstone `H` (3), Concrete `C` (1) and Metal `M` (4).
- **`Formations`:** each one has a `Name`, a `Shape` and `Art`. The shape is rows of characters separated by `|`, top row first; the bottom row sits on the ground. `.` is empty. Currently empty: the game uses only the owner's art formations, in random order (`IntroFormations` 0). `Tuning.TestFormation` (index, -1 = off) spawns only one formation, for previewing.

### Your own pixel-art obstacles

Draw a whole object, such as a ruined building, a boulder or a wreck. Put it in `art/formations/` and run `python3 tools/import_formations.py`. The game cuts it into 12 × 12 cells, each showing its own piece of your picture, and you blast it apart piece by piece. An optional material map sets which parts are concrete, metal and so on.

Full guide: **[art/formations/README.md](art/formations/README.md)**.

### Key mechanics

- **Cells:** every cell is its own 12 × 12 `Cell` object (a tiled sprite) with its own collision box. A destroyed cell stops blocking at once.
  - A text-grid cell shows its material's tile. An art cell shows its slice of the picture through its X/Y offset.
  - Damage is a `Crack` overlay linked to the cell (GDevelop's Linked objects).
- **Tower:** the collision mask runs from the back of the chassis to the front of the tracks (the build measures the front from `tower_0.png`, so pieces on the bottom rows are never hidden behind the tracks), 80 px high. Pieces it is stuck against blink red. Each frame the tower moves and, if it overlaps a cell, moves back. A step is at most about 4 px, so it can't skip through a cell.
  - It fits an opening at least **7 cells (84 px)** high. A 6-cell opening blocks it; the play-test checks both with a test-only piece.
- **Bullets:** each frame a ray is cast for the distance the bullet travels. Only the first cell on that ray is hit.
  - A new bullet starts at the turret pivot, and its first ray covers the barrel. So it appears at the muzzle and still hits a cell touching the barrel.
- **Turret:** it pivots on the tower sprite's `TurretMount` point (default (18, 10): set back so the level barrel ends at the chassis front). Move the point in GDevelop's sprite editor, or `TowerArt.TurretMount` in `data/game_data.json`, to match your art.
  - The turret and bullets never collide with the tower: bullets only test against obstacle cells, and they're drawn above the tower.
  - Its angle stays between straight left, up, and 88° (almost straight down in front), and it turns through the top only.
- **BOOST:** every broken piece adds fuel (`Tuning.FuelPerHP` per point of strength, up to `FuelMax`, raised by the FUEL TANK perk). Holding BOOST (the button under the ground line, or Space) burns `Tuning.BoostBurn` fuel per second: the tower drives `Tuning.BoostSpeedMult` times faster and rams the pieces it touches (`Tuning.BoostDps`). A boost needs `Tuning.BoostMinStart` fuel to start. On a phone the boost finger is tracked by its touch id, so it never moves the aim. Every player gets a one-time tip the first time the tank is ready (saved `boosted`).
- **Frame time:** it is capped (`Tuning.MaxFrameTime`), and all movement uses it.

## Rebuilding (for development with Claude / scripts)

`game/TowerRush.json` is generated by `python3 tools/build_project.py` from `data/game_data.json` and the images in `game/assets/`. The images come from `python3 tools/make_placeholders.py`.

**Once you edit the project in GDevelop, the `.json` is the source of truth.** The build script then refuses to overwrite it (it keeps a hash in `game/.build_stamp.json`).

Your formation art is imported by `python3 tools/import_formations.py` (writes `data/art_formations.json` and `game/assets/formation_*.png`).

Web build and tests (Linux, as used in the cloud container):

```bash
python3 tools/build_project.py
tools/export.sh <extracted GDevelop-5-5.6.285-linux.zip folder> docs   # needs xvfb-run
node tools/test/play.js docs test-output                                 # needs Playwright + Chromium
node tools/test/play.js docs test-output art                             # every art formation: slices, cracks, passable
node tools/test/play.js docs test-output gems                            # Phase 2 gem checks
node tools/test/play.js docs test-output power                           # Phase 3 power-up checks
node tools/test/play.js docs test-output phase4                          # Phase 4 materials and regions
```

`tools/gd/instructions.json` lists GDevelop's instructions and their parameters. It is dumped from the editor's own `libGD.js` by `tools/gd/dump_metadata.js`. The build checks every event against it.

## Replacing the placeholder art

Keep each file name and pixel size and the project needs no change. The files are in `game/assets/`. In GDevelop you can also change the images in the object editors.

| File | Size | Origin / notes |
|---|---|---|
| `tower_0.png`, `tower_1.png` | 60 × 96 | origin bottom-centre (30, 96); collision mask x 8 to the front of the tracks (measured from the art), y 16–96; turret mount point `TurretMount` (18, 10) by default, movable; two track frames |
| `turret.png` | any (now 36 × 7, mishonis's barrel) | barrel points right; the pivot is the left end at mid-height, the muzzle 34 px from it (the 44 × 16 placeholder pivots at (8, 8)) |
| `tile_<material>.png` | 12 × 12 | material tiles (the owner's, in `art/tiles/`) |
| `crack_1.png`, `crack_2.png` | 12 × 12 | transparent crack overlays (damaged, badly damaged), shared by all materials |
| `art/formations/*.png` | any | whole destructible objects: see [art/formations/README.md](art/formations/README.md) |
| `bullet.png` | 12 × 4 | origin at the tip (11, 2) |
| `muzzle_flash.png` | any (now 24 × 12) | origin at its left end, mid-height |
| `cloud_0..2.png` | 600 × 960 | origin at the right edge (600, 0); the right edge is the deadly front |
| `sky.png` | 540 × 960 | the whole screen; doesn't move (its own layer `Sky`) |
| `ground.png` | any width × 160 (128 × 160 suggested) | the strip the tower drives on; its top edge is the ground line; repeats sideways |
| `crosshair.png` | 32 × 32 | centred |

Guides for all of these are in `art/templates/`. The backgrounds take whatever size you draw: rebuild with `python3 tools/build_project.py` and the objects resize to fit.

## Roadmap

1. **Phase 1:** tower, turret, projectiles, destructible cells, cloud, restart. *(this build)*
2. **Phase 2:** gems inside formations, collection radius, more formations, better generation.
3. **Phase 3:** saved progression, upgrade shop, weapon unlocks.
4. **Phase 4:** explosives, fracture points, special materials, regions.
5. **Phase 5:** final art, effects, balancing, UI polish, release.

## Asset provenance

No generative AI is used in the game's art or sound. Each file is one of:
- **the owner's art** (tower, material tiles, sky, ground, the 9-slice panel, ram, drill, bullet, debris, cracks, sprout: `art/tower`, `art/tiles`, `art/backgrounds`, `art/ui`, `art/effects`);
- **human-made third-party art and sound** (CC0 or CC BY, see below and [CREDITS.md](CREDITS.md));
- **code-drawn placeholders** (`tools/make_placeholders.py`, drawn with Pillow), for what has no human-made replacement yet.

### Third-party art and sound

- The originals and their sources are in `art/third_party/<pack>/` and `art/third_party/sources.json` (art), `art/third_party_audio/sources.json` (sound; `junkala-512/files.txt` says which original each effect is).
- `python3 tools/import_third_party.py` turns them into game files (`art/third_party/game/`, same names as the placeholders) and writes `CREDITS.md` plus `data/credits.json`. The build copies them in; the owner's art is copied last and always wins.
- CC BY needs credit: the in-game **CREDITS** button (game-over screen) lists every author and licence.
- Sounds play from the `AudioSystem` events: each listens to a counter another system keeps (shots, broken pieces, blasts, gems, level-ups, regions, each power's `Used_<Power>`). The **SOUND** button in the top bar mutes everything (saved). Test: `audio` (6 checks).

Redraw guides for every remaining placeholder (grouped by canvas size, Pixilart max 512 × 512): `art/templates/redraw/` (`*_guide.png` to look at, `*_ref.png` at 1×, a clean full-strength reference to trace over (`*_ref_big.png` blocky enlargement to look at), `*_template.png` guide marks only), made by `tools/make_redraw_templates.py`. Growing pieces (ram, saw) are one frame per perk level on a sheet; panels and buttons become 9-slice.

Still code-drawn: only plain colour shapes (the recharge shade on power buttons and the blue time-slow tint). Every picture is now the owner's art or credited third-party art.

Slicing your own drawings into cells (`tools/import_formations.py`) only cuts and copies your pixels. It doesn't generate or change any art.

### Tower art

Put the owner's tower frames in `art/tower/` as `tower_0.png`, `tower_1.png`, … (60 × 96 each). A sprite sheet of frames side by side also works: Claude slices it, and the original is kept in `art/tower/originals/`. `TowerArt.TrackFrameTime` in `data/game_data.json` sets the seconds per frame. To keep the treads in step with the ground: (pixels the marks move per frame) / 85. For example, 2 px gives 0.0235.

## Gems (Phase 2)

- **Hiding:** when an obstacle appears, with chance `Tuning.GemChance` it hides `GemsMin`–`GemsMax` gems in random pieces, shown as a small glint (`GemMark`).
  - With chance `GemAboveLaneChance` a gem goes in a piece above the tower's lane, so digging it out costs time.
- **Types:** from the global `Gems`: Common 1, Rare 5, Legendary 25, drawn by `Weight` (70 / 25 / 5).
- **Release:** a gem comes out only when the piece holding it breaks. It pops up, falls and bounces on the road.
- **Pickup:** within `PickupRadius` (90 px) of the tower's centre it flies to the tower and is counted. Gems left behind the screen are lost.
- **Banking:** at game over the run's gems are added to the saved total (storage `TowerRush` / `TotalGems`), shown on the panel. Phase 3's shop will spend them.
- **Obstacle selection:**
  - The first `EasyStart` (2) obstacles come from those taking at most `EasyLaneShots` (40) shots in the lane.
  - The same obstacle never comes twice in a row.
  - `art/formations/<name>.json` `{"weight": 2}` makes one come more often.
  - With chance `ClusterChance` the next obstacle follows right behind.
- **Gem art:** `gem_common/rare/legendary.png` (12 × 12, loose gem, origin centre) and `gem_mark_*.png` (8 × 8, the glint on a piece) are placeholders.

## Levels and perks (replaces the upgrade shop)

- **XP:** every broken piece gives XP equal to its strength (glass 1, concrete 2, metal 3, reinforced 6; partly drawn 1).
- **Level up:** a full bar **pauses** the run and offers 3 random cards (tap, or keys 1–3).
- **Pacing:** `XPBase` 80, `XPGrowth` 1.3. Estimated from the generated buildings: about level 3 at the start of zone 2, then 5 / 7 / 9 / 11 by the ends of zones 2–5.
- **Cap:** `LevelCap` 15. At the cap no more cards appear and the HUD shows "LV MAX"; the run is about how far that build gets.
- **The cards** (global data `Perks`, 27 in all):
  - **Passives** (up to 5 levels): gun damage, fire rate, accuracy, track speed, gem magnet (`Upgrades` table).
  - **Actives** (6): ram, rockets, laser, overdrive, gas blower, shockwave. Taking one puts it in a free slot (bottom buttons, keys 1–3 fire the slots). With every slot full, a new active asks which button to replace, or SKIP.
  - **Active perks** (global `Mods`), offered only once you own that active:
    - **Ram:** size (22 px, just the tracks, up to 48 px, half the tower), duration, damage, recharge.
    - **Rockets:** more rockets, bigger blasts, recharge.
    - **Laser:** duration, wider beam, recharge.
    - **Overdrive:** duration, recharge.
    - **Blower:** push distance, recharge.
    - **Shockwave:** radius, recharge.

    `Values[0]` is what you get when you first take the active.
- **Per run:** everything resets each run. Gems are still banked (see DESIGN_NOTES.md for their future use).

## Power-ups (Phase 3, part 2)

Up to three buttons (one per active slot) sit in the bottom strip, y 892–952 (`Tuning.ButtonStripY`). Taps there neither aim nor fire the main gun. Tap a button, or press 1, 2 or 3, when it is ready. It fires, then recharges for its `Cooldown`, and a dark shade drains as it does; it glows yellow while active. All settings are in the global variable `PowerUps`. All three are unlocked for testing (`Unlocked` 1; 0 hides a button). `Tuning.PowerStartCharged` 1 makes them start ready.

| Power | What it does | Settings |
|---|---|---|
| RAM (1) | a plough on the tower front crushes the cells it touches in the bottom `Height` px while driving, for `Duration` s; higher cells in the lane must still be shot | Duration 5, Cooldown 18, Height 60, Reach 16, Dps 40 |
| ROCKETS (2) | `Rockets` rockets toward the aim (± `Spread`°), each exploding on the first cell or the ground, `Damage` to every cell within `Radius` px | Cooldown 15, Rockets 6, Interval 0.15, Speed 520, Damage 4, Radius 34 |
| LASER (3) | a beam along the aim, `Range` px long, cutting every cell it touches whatever the material, for `Duration` s; the main gun pauses | Duration 2.5, Cooldown 22, Range 480, Dps 14 |

Every damage source only lowers `Cell.HP`; ObstacleGrid breaks cells in one place, so gems and debris work the same for all weapons. Placeholder art: `power_ram.png`, `power_rocket.png`, `power_blast.png`, `power_laser.png` and `power_button_<power>.png` (150 × 60).

Not handled yet: tapping a power button with a second finger while the first holds fire (multi-touch). A tap works when no other finger is down.

## Special materials and regions (Phase 4)

| Material | Char | Map colour | Shots | Special |
|---|---|---|---|---|
| Explosive | `X` | magenta `#FF00FF` | 1 | blows up when broken: `ExplosionDamage` (6) to every cell within `ExplosionRadius` (40 px). Explosives it breaks go off the next frame, so explosions chain. |
| Fracture | `F` | orange `#FF8000` | 1 | holds up its section: when broken, every cell of the same formation above it, within `FractureReach` (30 px) to either side, collapses. |
| Reinforced | `R` | dark red `#800000` | 6 | very tough metal |
| Growth | `V` | green `#00FF00` | 1 | regrows `RegrowTime` (3 s) after breaking while a **Core** of the same formation survives. It never regrows into the tower. |
| Core | `O` | dark green `#008000` | 6 | the growth's heart: destroy it and the growth stays broken |

- **Where the logic lives:** every special runs in ObstacleGrid's break pass, so it works whatever broke the cell (bullet, rocket, ram, laser, another explosion).
- **Using them in your art:** paint them in a hand-drawn `_material.png` with the map colours above, or add samples of them to `art/formations/material_reference.png`.
- **Placement:** put fracture points and explosives where the gun can see them. A support hidden behind other pieces can't be hit.
- **Test obstacles:** `test_explosive`, `test_fracture`, `test_growth` and `test_reinforced` are text-grid formations in `data/game_data.json` with `Weight` 0. They never spawn in normal play; use them with `Tuning.TestFormation` (indices 0–3).

**Regions** (global variable `Regions`): Rocky Wasteland (0 m), Scrap Fields (300), Crystal Badlands (700), Toxic Expanse (1200), Fracture Zone (1800).
- **Each region sets** the gas speed (60 → 68 px/s, a small ramp), the chance a formation hides gems (0.75 → 1.0) and the sky tint, and is announced by a banner.
- **Not yet:** a different obstacle set per region. That needs more art and region tags on formations.

**Not done in Phase 4:** general collapse, meaning any floating piece falling when everything under it is shot away. Fracture points give controlled collapse. Full support checking would be costly in native events, so it's left for a later decision.

## Playtest mode (no saving)

`Tuning.SaveProgress` is **0** for now. The first scene of a session wipes the storage `TowerRush`: upgrades, gems, best distance and aim offset. Within the session, restarts and the shop work as usual; after a reload everything starts fresh. Set it to 1 to keep progress between sessions. Test: `node tools/test/play.js docs out nosave` (4 checks); the shop test sets SaveProgress 1 because it seeds saved gems.

## Code-built buildings and your tiles

- **Tiles:** your 12 × 12 material tiles are in `art/tiles/tile_<material>.png`; the original sheet is in `art/tiles/originals/`. The build copies them over the placeholders. New materials: Plaster `L` and Plastic `T` (1 shot), Brick `B`, Rubber `U` and Sandbag `S` (2), Girder `I` (3).
- **Generator:** `python3 tools/generate_buildings.py` designs 26 buildings per zone from rules: houses, shacks, apartment towers, barricades, bunkers, cars with a fuel tank, rubble piles, vine ruins.
  - Later zones use stronger materials and wider buildings (zone 1: 4–7 pieces wide, mostly 1-shot; zone 5: 8–12 wide, concrete, brick, metal and girder frames).
  - Each building's lane cost is fitted to its zone's budget: 12–32, 21–42, 32–55, 49–65, 56–85 shots. If a design misses, its whole ground floor switches material; if none fits, the design is dropped.
  - The rules live in `ZONES` in that script; output is `data/generated_formations.json` (fixed seed, so the same buildings each rebuild).
- **Region sets:** each region spawns from `RegionDecks[region]`: its generated buildings, plus the owner's hand-drawn formations whose difficulty fits that zone (twice, so they show up often). The first two obstacles of a run come from the easy zone-1 set.
- **Tests:** `levels` (7 checks: XP, pause and cards, choosing, actives in slots, swapping, reset) and `zones` (each region spawns from its own set).

### New actives (Dec 2026)

| Active | What it does | Perks |
|---|---|---|
| OVERDRIVE | for its duration the gun fires `FireMult` (2) times as fast and does +`DamageBonus` (1) damage | duration 5 / 6.5 / 8 / 10 s; recharge 20 / 16.5 / 13.5 / 11 s |
| GAS BLOWER | shoves the gas cloud back (shown as "GAS -15 m") | push 15 / 20 / 26 / 33 m; recharge 25 / 21 / 17.5 / 14 s |
| SHOCKWAVE | a blast just ahead of the tower: `Damage` (3) to every piece within the radius | radius 70 / 90 / 110 / 130 px; recharge 16 / 13 / 10.5 / 8.5 s |
| MORTAR | shells arc over the buildings and burst on the crosshair (where it was when you tapped), `Damage` (5) within the blast | shells 3 / 4 / 5 / 6; blast 44 / 52 / 60 / 70 px; recharge 20 / 17 / 14 / 11.5 s |
| SAW BLADE | a blade rolls along the ground from the tower front, cutting a low tunnel; it slows while it grinds | size 48 / 60 / 72 / 84 px (84 = the tower's height); range 40 / 55 / 70 / 90 m; recharge 18 / 15 / 12.5 / 10 s |
| DRILL | for its duration a drill on the front bores at the tower's full height, but the tower drives at `SpeedMult` (60 %) | duration 4 / 5 / 6.5 / 8 s; power 25 / 35 / 50 / 70 HP/s; recharge 22 / 18 / 15 / 12 s |
| MAGNET PULSE | every loose gem within reach (either side) flies to the tower | reach 30 / 45 / 60 m; recharge 20 / 16 / 13 / 10 s |
| TIME SLOW | the gas crawls for a few seconds (the screen goes blue) | duration 4 / 5 / 6.5 / 8 s; gas speed 35 / 20 / 10 %; recharge 24 / 20 / 16.5 / 13 s |
| TURRET DRONE | a drone hovers over the tower and shoots the nearest piece in the tower's way (main-gun bullets and damage) | duration 8 / 10 / 12.5 / 15 s; fire rate 3 / 4 / 5.5 / 7 /s; recharge 24 / 20 / 16.5 / 13 s |

Twelve actives share three slots. Tests: `power` P11–P16.

**Only code-built buildings now:** the owner's earlier hand-drawn obstacles are retired (`art/formations/retired/`) and no longer spawn. Every obstacle comes from `tools/generate_buildings.py` and the owner's material tiles.

## Publishing on Playgama and CrazyGames (Dec 2026)

The game talks to both platforms through the **Playgama Bridge** (`tools/vendor/playgama-bridge`, version 2.5.0, MIT). Locally (and in the tests) the Bridge runs its "mock" platform: no ads, no leaderboard, saves in the browser.

**What the game does for the platforms:**
- **Saves** (best distance, gems, settings, boosters, tutorial) only through the Bridge storage: read once at start, written in one request when something changes.
- **Start:** loads the save, shows the road with a start prompt for the device ("TOUCH AND HOLD TO START" on phones, "CLICK AND HOLD TO START" on desktop), sends `game_ready`. The first press starts the run.
- **Sound** follows the platform: muted when the platform mutes, silent and frozen while it pauses the game (ads, hidden tab). The SOUND button mutes too. Music starts on the first press.
- **Ads** (only where the platform has them): a revive when the gas catches you (watch an ad, once per run), x2 gems on the game-over panel, an interstitial when you press RESTART (the Bridge decides how often).
- **Leaderboard** `best_distance`: the distance of each run is sent at game over; TOP RUNS shows the table where the platform has one. Playgama and CrazyGames have no leaderboard of their own: create a leaderboard `best_distance` (score mode **Best**) in the Playgama developer dashboard under *Bridge SaaS → Leaderboards*, then put its public token in `data/game_data.json` → `Platform.SaasPublicToken` and rebuild.
- **Shop:** run boosters for gems (data `Shop.Boosters`), used at the start of the next run.
- **First-run tips** (tutorial), device-specific controls (no AIM button and key labels 1-3 on desktop; touch hints on phones).
- **Any screen shape:** the 540 × 960 design is always fully visible; wider or taller screens show more world (resolution mode *scale outer*).

**Upload:** `python3 tools/build_project.py`, `tools/export.sh <gdevelop> docs`, then `python3 tools/publish/make_playgama_zip.py` writes the zip (it checks the file names, the Bridge config and the size).

**Settings:** `Tuning.SaveProgress` 1 (0 = playtest, nothing saved), `Tuning.AdsEnabled` 1, `Tuning.RevivePushM` (how far a revive blows the gas back, 30 m).

### CrazyGames submission kit

`python3 tools/publish/make_crazygames.py <cover frames> <landscape recording> <phone recording>` (see its header) writes
`art/store/crazygames/`: covers 1920 × 1080, 800 × 1200 and 800 × 800 (title only, as CrazyGames requires), silent
19 s preview videos 1920 × 1080 and 1080 × 1620 that open on the cover, and `tower-rush-crazygames.zip` (the export with
`Tuning.AdsEnabled` = 0: Basic Launch has no ads, and a rewarded button that does nothing is a rejection). Upload at
developer.crazygames.com (a person signs in and submits). For Full Launch, build with ads on again.
