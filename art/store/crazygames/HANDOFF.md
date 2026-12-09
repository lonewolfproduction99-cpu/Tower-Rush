# Tower Rush: CrazyGames hand-off (Dec 9 2026 build)

Upload these files from this folder to the CrazyGames developer portal (developer.crazygames.com):

| File | Use |
|---|---|
| `tower-rush-crazygames.zip` | Game build (HTML5 upload). Latest build: hazard blocks (gas can, tar, jam), BOOST, combos, missions, garage skins, gas catch-up. Ads are off (`AdsEnabled` 0), as CrazyGames Basic Launch requires. 546 files, 7.5 MB unpacked. |
| `cover_landscape.png` | Cover 1920 x 1080 |
| `cover_portrait.png` | Cover 800 x 1200 |
| `cover_square.png` | Cover 800 x 800 |
| `preview_landscape.mp4` | Preview video 16:9, silent |
| `preview_portrait.mp4` | Preview video 2:3, silent |

Notes:
- Orientation: portrait game that also fits landscape/desktop (zooms 1.5x on wide screens). Controls: mouse or touch to aim and fire, Space or the BOOST button to boost, 1-3 or the buttons for powers.
- The game uses the Playgama Bridge, which supports CrazyGames. The leaderboard is Playgama-hosted (SaaS), since CrazyGames has none.
- All art and sound are human-made (owner + CC0/CC BY packs, credits screen in the game over panel). Only the code was written with AI help.
- For Full Launch (with ads), rebuild with `Tuning.AdsEnabled` = 1: `python3 tools/publish/make_crazygames.py` (source repo `lonewolfproduction99-cpu/tower-rush`, branch `claude/charming-pascal-8cby81`).
- Submitting is done by a person in the portal.
