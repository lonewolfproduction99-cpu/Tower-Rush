# Tower Rush: notes for Claude sessions

Portrait (540×960) GDevelop 5 arcade game: a tracked tower auto-drives right, the player shoots paths through cell-grid formations, a gas cloud pursues. The owner's brief has 5 phases; **Phases 1–4 are done** (README "Gems", "Shop and upgrades", "Power-ups", "Special materials and regions"); next: Phase 5 (final art, effects, balancing, UI polish, release) and open items (general collapse, per-region obstacle sets, power-up unlock/charging) (see README.md for the full layout).

## Rules from the brief

- **Native GDevelop events only** for gameplay. Don't add JavaScript blocks without a strong reason.
- Mobile-first: avoid physics behaviors, shaders and per-frame work over all cells that isn't needed.
- Placeholders stay until the gameplay is proven. Don't polish the art early.
- Each system owns its variables (README table). Don't write another system's variables.
- Report honestly what was and wasn't tested.

## Workflow

- `python3 tools/make_placeholders.py` writes the art to `game/assets/`.
- `python3 tools/build_project.py` writes `game/TowerRush.json`. It refuses to overwrite the file if the owner edited it in GDevelop (`game/.build_stamp.json`). In that case, edit the JSON directly, or ask before using `--force`.
- Events use the helpers `C()` / `A()`. They take only the visible parameters; code-only ones are padded from `tools/gd/instructions.json`, which also catches wrong names.
  - String parameters are expressions, so wrap literal strings in quotes (`q("...")`).
  - Capability actions need the default behaviour name: `"Animation"`, `"Opacity"`, `"Text"`.
- **Export:**
  1. Download `GDevelop-5-5.6.285-linux.zip` from the GitHub releases and unzip it.
  2. Run `tools/export.sh <dir> docs`. It needs xvfb-run.
  3. Check `docs/code0.js` for odd code (e.g. `badVariablesContainer` used where it shouldn't be).
- **Test:** `node tools/test/play.js docs <out>`.
  - It plays with real mouse input, then real touch input through CDP `Input.dispatchTouchEvent`.
  - It checks acceptance tests 1–15 and writes screenshots plus `report.json`.
  - It reads the scene through `gdjs.registerRuntimeScenePostEventsCallback`, which is test-only.
- **libGD** (for `tools/gd/dump_metadata.js`) is `www/libGD.js` inside `resources/app.asar`. Extract it with `npx asar extract`.

## Art formations (owner's whole-object pixel art)

- `art/formations/<name>.png` (+ optional `_material.png` colour map, `<name>.json` default material) → `tools/import_formations.py` → `data/art_formations.json` + `game/assets/formation_<name>.png` → build merges them after the text-grid formations (`Art: 1`).
- `Cell` is a TiledSprite 12×12. The texture is set per formation by one generated event each (resource names are literals in GDevelop, not expressions).
  - **Set the XOffset/YOffset after the texture**: GDevelop wraps the offset by the texture size at the time it is set. That's why cells keep `SliceX`/`SliceY` variables.
- Cracks: a `Crack` sprite (Crack1/Crack2) linked with LinkedObjects to its cell. It is deleted with the cell or when behind the camera.
- Test: `node tools/test/play.js docs <out> art` (it patches `Tuning.TestFormation` in data.js through `page.route`).
- Owner's provenance rule (as in Retro Knight): no generative AI in shipped art. Placeholders are code-drawn and named `placeholder_*`.

## Gems and generation

- `Cell.Gem` (0 / 1..3) plus a linked `GemMark`; ProjectileSystem creates the `Gem` object when the cell breaks; GemSystem owns it after that.
- Decks are built at build time: `FormationDeck` (indices × weight), `EasyDeck` (lane cost ≤ EasyLaneShots). The build's `lane_cost()` and the importer's lane count must agree (partial pieces = PartialHP).
- Tests: `gems` scenario (9 checks); the main run patches Tuning through `openGame(..., tuning)`.
- Owner decisions: keep the game hard (gas 450 / 60), progression via points → upgrades. See DESIGN_NOTES.md.

## Shop / upgrades

- Two scenes: `Game` (first) and `Shop` (external events `ShopScreen`). Leave a scene only through real UI in tests: a scene change from `page.evaluate` is dropped.
- The stats (Damage, FireRate, Spread, TowerSpeed, PickupRadius) are scene variables set by UpgradeManager from `Upgrades.<k>.Values[Lv_<k>]`. Don't read `Tuning` for them; those Tuning keys were removed.
- The test seeds storage with `openGame(..., storage)` (localStorage `GDJS_TowerRush`, `{"Key": {"value": n}}`).
- The console error "409 / Error while creating the session" is GDevelop's analytics, blocked by the sandbox, and the tests ignore it.

## Power-ups

- System order: PlatformBridge, ShopSystem, InfoSystem, UpgradeManager, RunManager, RegionManager, LevelSystem, ObstacleGenerator, BoostSystem, TurretController, PowerUps, ProjectileSystem, ObstacleGrid (breaks HP<=0 cells), TowerController, GemSystem, CloudController, CameraAndHUD, TutorialSystem, AudioSystem.
- Damage sources only lower `Cell.HP`; `break_children()` in ObstacleGrid does the breaking.
- Sprites rotate around their **centre point**, not the origin. A long rotated sprite (LaserBeam) needs a custom centre at its start (`frame(center=...)`).
- Keyboard digit keys are `Num1`..`Num9` in GDevelop.
- Test `power` (23 checks; P11–P16 are mortar, saw, drill, magnet, slow, drone). A mouse moved outside the 540 × 960 viewport doesn't update the aim, so aim at on-screen points.

## Phase 4

- Specials live in `special_break_events()` (break pass) and `regrowth_events()`. Cells carry `FormIdx` (picture of regrown art cells) and `Batch`.
- GDevelop expressions have no `||`/`&&`: use separate conditions.
- Text-grid formations (data `Formations`) come first in the game's list; art formations follow. In tests, use `artIndex(name)`. Weight 0 keeps a formation out of both decks.
- Test `phase4` (10 checks).

## Levels, generated buildings (Nov 2026)

- The upgrade shop and Shop scene are gone. Level-ups (LevelSystem) give per-run perks; Paused=1 makes RunManager set Dt to 0. Firing and power activation check Paused.
- Actives live in Slot1..3 (power number = position in PowerUps + 1). Buttons follow the slots; `eff_cooldown()` scales by PowerLv.
- Formations order: test text grids, generated buildings (`data/generated_formations.json`), art. Tests use `artBase()` / `artIndex()`. `openGame` defaults `XPBase` to 999999 (no level-ups) unless a test passes it.
- Owner tiles: `art/tiles/tile_*.png` (protected, copied by the build).
- Perks: kinds passive / active (Max 1) / mod (`Mods.<Power><Stat>`, offered only once that active is owned). `mod(name)` and `eff_cooldown()` / `duration()` read them. `LevelCap` stops level-ups.
- The owner's hand-drawn obstacles are retired (`art/formations/retired/`); only generated buildings spawn. Tests use `genIndex(prefix)`; `test_low` is a 2-row test pile.

## Third-party art and sound (Dec 2026)

- Human-made CC0 / CC BY packs: originals + `sources.json` in `art/third_party/` and `art/third_party_audio/`. `tools/import_third_party.py` writes `art/third_party/game/*.png` (placeholder names), `CREDITS.md` and `data/credits.json`. The build copies third-party art, then the owner's art (owner wins). `make_placeholders.py` skips names that exist there.
- Animated third-party sprites use frames `<name>_0.png, _1.png ...`; `anim(base)` in the build picks them up (Blast, Spark, Drone).
- Picks: OpenGameArt items published before AI image tools were common (2011–2022), or by long-standing artists; game-icons.net for the power icons. Kenney's site and GitHub are blocked here; OpenGameArt and game-icons.net work. SVGs render with `pip install cairosvg`.
- `AudioSystem` (last system) only listens to other systems' counters (`Heard_<counter>`); powers count `Used_<Power>`. Sound files are mp3 (iPhone Safari). Music on channel 0, drone hum loops on sound channel 2. Test `audio`.
- CC BY (game-icons, Zhelanov's music) needs the in-game CREDITS screen (game-over panel) to stay.
- Owner effect art in `art/effects/`: single pictures (crack_1, crack_2, regrowth, power_shell) are copied; sheets in `OWNER_SHEETS` (ram 16 px, drill 14, bullet 16, debris 6 frames) are cut into `<base>_<n>.png` by the build. The ram has one animation per RAM SIZE level, each with a hit area cut to its plough (bbox top); the bullet's origin is its tip (`BULLET_TIP`). Debris art is light grey/white, shown at `DEBRIS_SCALE` 0.5; each material's `DebrisColor` is worked out by the build from its tile (`_tile_colours()`: main hue for coloured tiles, else the biggest group of shades), overriding data. The gems test has an old flake (G2/G3.1, about 1 run in 4, also before this art).
- More owner art (Dec 2026): `cloud_sheet` (3 × 300 × 480, shown 2x; `CLOUD_ORIGIN` = right-most drawn pixel), `saw_sheet` (4 × 84 slots, one animation per SAW SIZE level, octagon hit areas, placed so the blade's bottom is on the ground), `power_pulse` ring; in `art/ui/`: `button_9slice` (12 px, every button via `button()`), `xp_back` (shown 2x as a 9-slice, fill in its slot: `XP_FILL`), `xp_fill`, `warning_strip` (stacked to 960 tall by the build), `power_frame` (tinted per power by import_third_party.py). Placeholder panels/buttons are no longer generated.
- Owner UI art in `art/ui/` (protected, copied last). `panel_9slice.png` (48 x 48, 13 px border) drives every panel through `panel()` as a PanelSprite (tiled); `ptext()` switches panel text to dark ink when the panel middle is light.

## Playgama Bridge (Dec 2026: Playgama + CrazyGames)

- `tools/vendor/playgama-bridge/PlaygamaBridge.json` (2.5.0, MIT) is put into the project by `bridge_extension()`, with the config (leaderboard `best_distance`; the Playgama-hosted "SaaS" leaderboard when data `Platform.SaasPublicToken` is set). The same options are written to `game/playgama-bridge-config.json` and `export.sh` copies it next to index.html (required step 1).
- Bridge functions are registered in META, so `BA()` / `BC()` are checked like `A()` / `C()`.
- `PlatformBridge` (first system) owns the save: read once per session (globals `SaveLoaded`, `Save.<key>`), each system copies its value with `restore()`; written in one request when a value differs (`SAVE_KEYS`). Never GDevelop storage (Playgama rule 3.2.1). `Tuning.SaveProgress` 0 = playtest (no read/write).
- States: Boot (waiting for the save) -> Ready (on screen, frozen, start prompt) -> Run on the first press in the play area -> Dying -> Over. game_ready is sent at Ready. Dt is 0 in Boot/Ready and while `PlatformPaused`.
- The Bridge's own loading screen (`#loading-overlay`) covers the page ~1.5 s and swallows taps; tests wait for it and start runs with `tapStart()`.
- Music starts on the first press (browsers block sound before it). Volume is 0 when `Muted`, `PlatformMuted` or `PlatformPaused`.
- Test `save` (5 checks) replaced `nosave`.
- Ads (all through PlatformBridge, only when `RewardedOK` / `InterstitialOK`, i.e. the platform supports them and `Tuning.AdsEnabled` is 1; tests default it to 0): revive (State Dying -> Down when rewarded ads exist and not yet revived; Dying -> Lost -> Over otherwise; RevivePush moves the gas like the blower), x2 gems on the game-over panel (GemSystem), interstitial on RESTART (RestartWanted -> RestartGo). Rewards are granted only in `OnRewardedRewarded`, by `RewardedPlacement()`.
- Leaderboard `best_distance`: score sent at Over unless the type is not_available; TOP RUNS for in_game (own list) or native_popup. Playgama and CrazyGames have none of their own: set `Platform.SaasPublicToken` (Playgama dashboard > Bridge SaaS > Leaderboards).
- ShopSystem: boosters (data `Shop.Boosters`: Level, Active, Reroll) bought with gems (GemsSpent -> GemSystem), saved, and used automatically at the next run start (Use_<Key>, read by LevelSystem). Panels: MenuOpen (shop), LeaderOpen, CreditsOpen; RESTART needs all closed.
- Test `store` (14 checks) fakes ads and a leaderboard on the mock platform (`fakePlatform()`: `_setRewardedState`, `_setInterstitialState`, `_setPauseState`).
- Any screen (Playgama 1.6): project resolution `scaleOuter` + adapt at runtime. Camera Y fixed at 480 on all layers; Sky/UI cameras centred on (270, 480). Fills built from the owner's art by `_fills()`: `sky_wide` (sky + mirrored copy, tiled), `sky_top`, `ground_fill`, `gas_fill` (the endless gas left of the cloud). Culling and spawning use `HALF_W` (SceneWindowWidth()/2), never 270/330. Groups TopHUD/BottomHUD are moved by `UiTop`/`UiBottom`. Test `screens` (4 sizes).
- TutorialSystem: first-run tips (saved `TutorialDone`); TouchDevice (Bridge device type, else SystemInfo::IsMobile) hides AIM and shows key labels on desktop. Test `tutorial` (5 checks); tests that need a phone pass `userAgent: PHONE_UA`.
- **GDevelop silently drops a whole events sheet when one expression does not parse** (e.g. a backslash-n inside a string: write real line breaks). `export.sh` now fails on any `Error: "` line in GDevelop's log.
- Tests: hold keys ~80 ms (`keyboard.down`/`up`), a press shorter than a frame can be missed. `make_playgama_zip.py` packages docs/ for upload.

## Gotchas

- The tower's collision mask is x 8..front, y 16..96 of the 60×96 sprite (origin 30,96). The front is measured by the build from the track art in `art/tower/tower_0.png` (now local x 58, so `FRONT` = Tower.X+28), so the bottom pieces it stops at stay visible. The test reads `FRONT` from the built mask. `getAABB()` gives the whole picture box (X+30), not the mask, so don't use it for the front. Its back edge (Tower.X−22) is hard-coded in the cloud events and the test.
- Firing needs `AimHeld` (TurretController): set when a press starts between the top bar and `ButtonStripY`, cleared on release, so a drag into the button strip keeps aiming and firing (tests 4.4 and 4.5).
- Pieces the tower is pushing against blink red (TowerController, `BlockBlinks` counts it for the test).
- Blower push is in metres in data (`Mods.BlowerPush`, Unit " m"); the code multiplies by `Tuning.PixelsPerMeter`.
- The turret pivot is the sprite point `TurretMount` (events use `Tower.PointX/PointY("TurretMount")`), set at build time from `TowerArt.TurretMount` in data (default 18,10: the 34 px barrel, held level, ends at the chassis front x=52). Bullets are z 22, above the tower; they ray-cast only against Cell, never the tower.
- Play-test timing: the gas gives about 7 s of slack at the first wall. Extra steps while blocked there make later checks fail because the run ends, so put new checks before the wall or in their own run.
- The clearance needed is 7 cells. Rows are 12 px from GroundY=800, and the chassis top is at 720.
- `State` goes `"Run"` → `"Dying"` (set by CloudController) → `"Over"` (RunManager shows the UI and saves the best distance).
- A Restart tap is ignored for 0.5 s after game over, so the firing finger can't restart by accident.

## INFO panel and gem magnet rip (Dec 2026)

- InfoSystem (after ShopSystem) owns `InfoOpen` (0 closed, 2 opened this frame, 1 open, 3 closed this frame; 2->1 and 3->0 happen at the START of the next frame so the opening/closing tap is swallowed by every later system). While `InfoOpen > 0`: Dt is 0 (RunManager), no aiming/firing, no power activation, no level-up choice, no Ready->Run. The text (how to play + owned powers with their mods + upgrades) is built once per open in `InfoLines`.
- Level-up cards are two lines (`active_card_desc()`: what it does, then lasts/recharge; passives/mods: desc, then before > after). The GEM MAGNET card for level `Tuning.MagnetRipLevel` says it rips gems out.
- `magnet_rip()` (appended to ObstacleGrid): with `Lv_PickupRadius >= Tuning.MagnetRipLevel` each GemMark within PickupRadius of the tower centre releases its gem (cell stays, `Cell.Gem` = 0, `GemsRipped`). It loops over GemMark, never over every Cell.
- Test `info` (8 checks).

## Phones: one tap = one press (Dec 2026)

- `tools/web/touchguard.js` is copied into the export and loaded first by `index.html` (`tools/export.sh` adds the tag; the link build picks it up with the other script tags). It drops mouse events within 800 ms of a touch (a phone's imitation click made GDevelop see one tap twice: SOUND flipped back, INFO opened and closed) and blocks the long-press menu / text selection (contextmenu, `-webkit-touch-callout`, `user-select`, `touch-action`).
- Test `touch` (5 checks): CDP touch + a real mouse click 120 ms later, a long press, then plain mouse still works.
- SOUND ignores the tap that closes INFO (`InfoOpen = 0` condition).
- Play-test link: `tools/publish/make_link_build.py` joins the export's scripts into `bundle.js` (an artifact version holds at most 512 files). Current link: https://claude.ai/artifact/VF69BSe9WXpAU6UH1nGcsu
- Store media: `tools/publish/make_covers.js/.py`, `store_screenshots.js`, `make_trailer.js/.py` (virtual time, seeded random, gas held behind the tower; `--vertical` for TikTok). Outputs in `art/store/`.
- Close-calls clip: `make_closecall.js` (viewport arg: 540x960 phone, 1707x960 desktop; the desktop view is zoomed 1.5x, so screen aim must multiply by `Zoom`) + `make_closecall.py` (15 s, captions from events.json). The gas is scripted to surge and stops `MIN_GAP` short (key presses step extra frames). A tower pressed against a wall can still shoot it; the old "stuck" runs were the zoom aim bug.
- Desktop landscape (Dec 2026): on screens wider than `Tuning.LandscapeAspect` (1.2) × tall, CameraAndHUD sets `Zoom` = `Tuning.LandscapeZoom` (1.5) and zooms every layer. `HALF_W`/`HALF_H` are the zoomed visible half sizes (they divide by `Zoom`, a scene variable that starts at 1); the world/sky camera centre is `WORLD_CY` so the ground stays at the bottom. UI cursor checks add `UiTop`/`UiBottom`. Checked by screenshots at 821x462 and 1280x720 (start, run, INFO, level-up, game over); no automated landscape test yet.
- Update clip (Dec 2026): `make_update.js` (phone view at 2x, hazards scheduled one per building from the first one seen, events.json drives the captions) + `make_update.py` (keeps only the key moments, `segments()`, 27.7 s) -> `art/store/update/tower_rush_update_tiktok.mp4` (9:16) and `_reddit.mp4` (4:5, UI y 140..815).
- CrazyGames kit: `tools/publish/make_crazygames.py` (covers title-only, silent 2:3 + 16:9 previews, ads-off zip in `art/store/crazygames/`). Submitting is a person's job at developer.crazygames.com.

## Player-reported fixes (Dec 2026)

- Revive: the give-up wait (`ReviveWait`, 15 s) and the late-reward wait (`Tuning.ReviveLateWait`, after 'closed') never count while an ad is open or the platform pauses the game (a 30 s mobile ad used to end the run under it; its reward then restarted the run under the game-over menu). A reward revives only from State Down. A revive also clears the pieces around the tower (`ReviveBlast` -> PowerUps, radius `Tuning.ReviveBlastRadius`). The Bridge itself pauses/mutes while the rewarded state is 'opened' or 'rewarded', so a reward that arrives after 'closed' would pause forever: PlatformBridge's `LateReward` ignores that pause until the next ad. Test `revive` (3 checks).
- Touch aim is per finger (`AimTouch` = the touch id that started in the play area; `TouchX/TouchY(id)`, `HasTouchEnded(id)`, `StartedTouchOrMouseId`). GDevelop moves its one cursor to the latest finger and releases the simulated mouse button when ANY finger lifts, so touch aiming never reads the cursor or the mouse button. Mouse aiming is unchanged. In CDP tests, `touchEnd` lists the fingers that lift.
- Level-up cards, REROLL, swap and SKIP need `FreshPress` (a press that started 0.25 s+ after the cards appeared), so releasing a held fire button never picks a card. Test `input` (5 checks: two fingers, held fire over a card).
- Leaderboard: Playgama's own platform and CrazyGames have no leaderboard; the game uses the Playgama-hosted (SaaS) one. It was empty because no leaderboard existed in the Playgama console and `Platform.SaasPublicToken` was blank. The `best_distance` leaderboard now exists (best score, highest first) and the token is set. Unnamed guests show as "Guest" in TOP RUNS.


## BOOST (Dec 2026, answer to "you can only shoot")

- `BoostSystem` (before TurretController): `Fuel` from `BrokenHP` (Tuning.FuelPerHP, cap `FuelMax` = Upgrades.FuelTank, perk FUEL TANK). Held by Space, a mouse press on `BoostButton`, or a touch that starts on it (`BoostTouch`, per finger like `AimTouch`; TurretController skips that finger). `BoostOn` needs Run, not Paused/InfoOpen/PlatformPaused, and `BoostMinStart` fuel to start; UpgradeManager multiplies TowerSpeed (`BoostSpeedMult`) and the boost lowers HP of cells at the tower front (`BoostDps`). Sound via `BoostsUsed` (overdrive sfx). UI group `BoostUI` (shown only in Run), also in BottomHUD.
- Tip for every player until the first boost (`TipBoost`, saved `BoostTaught` key `boosted`). INFO how-to mentions it.
- Test `boost` (6 checks: fuel, Space boost + speed + min start, ram while blocked, phone second finger).

## Engagement batch (Dec 2026): combos, flag, missions, garage

- `ComboSystem` (after ObstacleGrid): `Combo` from `CellsDestroyed` within `Tuning.ComboWindow`; tiers every `ComboStep` (`ComboTiers` -> rising-pitch `sfx_combo`); a combo >= `ComboMin` pays `Combo / ComboGemEvery` gems (`ComboGems` -> GemSystem adds to RunGems). Also `ShakeAmp`/`ShakeX`/`ShakeY` (CameraAndHUD adds them to the world camera; `Tuning.ShakeScale`, tests default it to 0) and `HitStop` on blasts (RunManager sets Dt 0). Test `juice` (7).
- `MarkerSystem`: `BestFlag` (game-icons flying-flag) at `StartX + BestDistance * PPM`, NEW BEST! banner + `NewBestHits` fanfare once per run, `MarkerText` signs (Row 0/1) at the last and next 100 m.
- `MissionSystem`: data `Missions` (Text with `{n}`, Counter = another system's variable, Targets per tier) + `MissionRewards`. Saved `M1..M3` (mission number + 1) and `MT1..MT3` (tier). Paid at once (`MissionGems` -> GemSystem); at Over (`MissionRolled`) finished slots get a different mission one tier harder. Panel (`MissionUI`) at y 246 on the start screen, 668 at game over. Test `missions` (5).
- `GarageSystem`: data `Skins` (Key, Name, Cost, Texture = [pack, file, x, y] 16 px). `tools/import_third_party.py skins()` re-surfaces the owner's tower frames (brown body pixels -> texture, edge -> dark shade, tracks unchanged) into `tower_skin_<key>_<n>.png`; the Tower and GaragePreview get one animation per skin (`tower_animations()`), TowerController sets the index from saved `Skin`. Saved `SkinOwned_<Key>`. `GarageOpen` blocks the other game-over buttons. Textures: Kutejnikov (CC0, OpenGameArt 2020 and 2023). Test `garage` (5).
- New sounds (Junkala CC0): `sfx_combo` (Blip3), `sfx_mission` (coin cluster 3), `sfx_newbest` (fanfare 2); sources in `art/third_party_audio/junkala-512/files.txt`.

## Hazard blocks (Dec 2026, answer to "too easy")

- Materials with `Hazard: 1`: `GasCan` (Q, 1 HP, Special StormPull), `Tar` (K, 2 HP, Special Tar) and `Jam` (J, 2 HP, Special Jam: no active power can start for `Tuning.JamTime` s; PowerUps' `ready` checks `JamLeft`, buttons go blue). Tiles are the owner's metal/rubber tiles recoloured by `import_third_party.py hazards()`; the blinking `HazardMark` (linked to its cell like GemMark) uses game-icons skull-crossed-bones / drop.
- ObstacleGenerator `embed_hazards()`: after `Tuning.EasyStart` formations, with `Regions[].HazardChance` it turns 1..`HazardMax` plain cells (no gem, no special, HP <= 3, text-grid formations only) into hazards; above the lane with `HazardAboveLaneChance`, else anywhere; `TarShare` tar, `JamShare` jam, the rest gas cans.
- Breaking: ObstacleGrid counts `GasCansBroken` / `TarHits` (+ `HazX/HazY`); `HazardSystem` (after ObstacleGrid) owns `StormPullTotal` (CloudController pulls the gas `HazardPullM` m, never closer than `HazardMinGapM` m), `TarLeft` (UpgradeManager x `TarSpeedMult`, tower darkened), popups via GemPopup.
- Tip for every player the first time a hazard is on screen (saved `HazardTaught`, key `hazards`). INFO how-to mentions them. Test `hazards` (6 checks; patches Regions[0] HazardChance/HazardMax through the tuning regex, first match).

## Harder balance (Dec 2026, owner: "300 m ahead by holding BOOST and spamming powers")

- Gas catch-up (CloudController): beyond `Tuning.GasCatchUpStartM` (40 m) the gas gains `GasCatchUpRate` (0.3) x the extra gap per second. Tests default `GasCatchUpRate` to 0 in `openGame` (they start far ahead on purpose); `hazards` H8 turns it on.
- Region gas speeds 62..78; BOOST: FuelPerHP 1.0, BoostBurn 70, BoostSpeedMult 2.2, BoostDps 10, BoostMinStart 30; power cooldowns x1.25.
- Fewer gems: region GemChance 0.45..0.65, values 1/3/12 (weights 75/21/4), combo gems from 30 (one per 20), MissionRewards 6..25. Skin and booster prices unchanged.
- Hazards more often: Regions HazardChance 0.4..0.9.
