// Store covers from real gameplay: renders the exported game (docs/) at an exact whole scale (the game fills any
// screen shape, and nearest-neighbour scaling keeps the pixel art sharp), stages a moment (a tall building being
// blasted open by gunfire and a rocket salvo, the gas close behind), freezes it, hides the HUD and saves the frame.
// tools/publish/make_covers.py then crops the covers and adds the title.
//
//   node tools/publish/make_covers.js [docs] [out_dir] [formation] [scale] [view_width] [gas_gap] [name]
//   defaults:                          docs   art/store  gen_z4_house  2      1707         300       cover_frame
// make_covers.py uses two frames: cover_frame (2x, wide: landscape) and cover_frame_3x (3x, 540 wide, gas closer:
// portrait and square).
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

const DOCS = path.resolve(process.argv[2] || 'docs');
const OUT = path.resolve(process.argv[3] || 'art/store');
const FORMATION = process.argv[4] || 'gen_z4_house'; // the building shown (the first generated one with this name prefix)
const SCALE = Number(process.argv[5] || 2);         // the 960-high design is shown at exactly this scale
const VIEW_W = Number(process.argv[6] || 1707);     // world pixels across
const GAS_GAP = Number(process.argv[7] || 300);     // world pixels from the gas (CloudX) to the tower
const NAME = process.argv[8] || 'cover_frame';
const W = Math.round(VIEW_W * SCALE), H = 960 * SCALE;
const PORT = 8890 + Math.floor(Math.random() * 100);
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const HOOK = `(function hook() { if (window.gdjs && gdjs.registerRuntimeScenePostEventsCallback)
  gdjs.registerRuntimeScenePostEventsCallback(function (s) { window.__scene = s; }); else setTimeout(hook, 2); })();`;

function formationIndex(prefix) {
  const data = path.join(DOCS, '..', 'data');
  const tests = JSON.parse(fs.readFileSync(path.join(data, 'game_data.json'), 'utf8')).Formations;
  const gen = JSON.parse(fs.readFileSync(path.join(data, 'generated_formations.json'), 'utf8')).Formations;
  const i = gen.findIndex((f) => f.Name.startsWith(prefix));
  return i < 0 ? -1 : tests.length + i;
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const server = spawn('python3', ['-m', 'http.server', String(PORT), '--bind', '127.0.0.1'], { cwd: DOCS, stdio: 'ignore' });
  await wait(800);
  const browser = await chromium.launch();
  try {
    const page = await (await browser.newContext({ viewport: { width: W, height: H } })).newPage();
    await page.addInitScript(HOOK);
    await page.route('**/data.js', async (route) => {
      const res = await route.fetch(); let body = await res.text();
      for (const [k, v] of Object.entries({ XPBase: 999999, AdsEnabled: 0, SaveProgress: 0, CloudStartGap: 700, TestFormation: formationIndex(FORMATION) }))
        body = body.replace(new RegExp('"name":"' + k + '","type":"number","value":[-0-9.]+'), '"name":"' + k + '","type":"number","value":' + v);
      await route.fulfill({ response: res, body });
    });
    await page.goto(`http://127.0.0.1:${PORT}/index.html`);
    const state = () => page.evaluate(() => window.__scene ? window.__scene.getVariables().get('State').getAsString() : '');
    for (let i = 0; i < 300 && (await state()) !== 'Ready'; i++) await wait(100);
    await page.waitForFunction(() => !document.getElementById('loading-overlay'), null, { timeout: 15000 }).catch(() => {});
    await page.mouse.click(W / 2, 300 * SCALE);
    for (let i = 0; i < 50 && (await state()) !== 'Run'; i++) await wait(100);
    const info = () => page.evaluate(() => { const s = window.__scene, t = s.getObjects('Tower')[0];
      const cells = s.getObjects('Cell').filter((c) => c.getX() > t.getX() + 20).sort((a, b) => a.getX() - b.getX());
      return { tx: t.getX(), camX: s.getLayer('').getCameraX(), blocked: s.getVariables().get('Blocked').getAsNumber(),
        cell: cells.length ? { x: cells[0].getX() + 6 } : null }; });
    const toScreen = (wx, wy, camX) => ({ x: W / 2 + (wx - camX) * SCALE, y: H / 2 + (wy - 480) * SCALE });
    // Drive up to the first building, then shoot into its middle and fire a rocket salvo (slot 1 = ROCKETS).
    let s = await info();
    for (let i = 0; i < 300 && !s.blocked; i++) { await wait(100); s = await info(); }
    await page.evaluate(() => { const v = window.__scene.getVariables(); v.get('Slot1').setNumber(2); v.get('PowerLv_Salvo').setNumber(1);
      v.get('Salvo_Cool').setNumber(0); });
    let p = toScreen(s.cell.x + 24, 700, s.camX);
    await page.mouse.move(p.x, p.y); await page.mouse.down();
    await wait(500);
    await page.keyboard.down('1'); await wait(80); await page.keyboard.up('1');
    await wait(200);
    s = await info();
    if (s.cell) { p = toScreen(s.cell.x + 24, 740, s.camX); await page.mouse.move(p.x, p.y); }
    await wait(250);
    // The gas right behind the tower, then freeze everything (Paused) and hide the HUD and the crosshair.
    await page.evaluate((gap) => { const sc = window.__scene, t = sc.getObjects('Tower')[0];
      sc.getVariables().get('CloudX').setNumber(t.getX() - gap); }, GAS_GAP);
    await wait(120);
    await page.evaluate(() => window.__scene.getVariables().get('Paused').setNumber(1));
    await wait(150);
    await page.evaluate(() => { const sc = window.__scene; sc.getLayer('UI').show(false);
      sc.getObjects('Crosshair').forEach((o) => o.hide()); });
    await wait(200);
    const meta = await info();
    await page.screenshot({ path: path.join(OUT, NAME + '.png') });
    await page.mouse.up();
    const tw = toScreen(meta.tx, 800, meta.camX); // the tower's origin (centre bottom) on the frame
    fs.writeFileSync(path.join(OUT, NAME + '.json'), JSON.stringify({ towerX: Math.round(tw.x), groundY: Math.round(tw.y), scale: SCALE, width: W, height: H }));
    console.log(NAME, 'saved', W + 'x' + H, JSON.stringify({ tower: tw }));
  } finally {
    await browser.close(); server.kill();
  }
})();
