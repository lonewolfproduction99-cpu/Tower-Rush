// Store screenshots from real play (HUD visible), 540 x 960 shown at exactly 2x = 1080 x 1920:
//   1 shooting a tunnel into the first building, 2 a rocket salvo with laser and drone,
//   3 a level-up choice, 4 the INFO panel.
//   node tools/publish/store_screenshots.js [docs] [out_dir=art/store/screenshots]
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

const DOCS = path.resolve(process.argv[2] || 'docs');
const OUT = path.resolve(process.argv[3] || 'art/store/screenshots');
const SCALE = 2, W = 540 * SCALE, H = 960 * SCALE;
const PORT = 8790 + Math.floor(Math.random() * 100);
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

async function open(browser, tuning) {
  const page = await (await browser.newContext({ viewport: { width: W, height: H } })).newPage();
  await page.addInitScript(HOOK);
  await page.route('**/data.js', async (route) => {
    const res = await route.fetch(); let body = await res.text();
    for (const [k, v] of Object.entries({ AdsEnabled: 0, SaveProgress: 0, ...tuning }))
      body = body.replace(new RegExp('"name":"' + k + '","type":"number","value":[-0-9.]+'), '"name":"' + k + '","type":"number","value":' + v);
    await route.fulfill({ response: res, body });
  });
  await page.goto(`http://127.0.0.1:${PORT}/index.html`);
  const v = (n) => page.evaluate((n) => window.__scene ? window.__scene.getVariables().get(n).getAsString() : '', n);
  for (let i = 0; i < 300 && (await v('State')) !== 'Ready'; i++) await wait(100);
  await page.waitForFunction(() => !document.getElementById('loading-overlay'), null, { timeout: 15000 }).catch(() => {});
  await wait(400);
  // No first-run tips on the store pictures.
  await page.evaluate(() => { const g = window.__scene.getVariables(); g.get('TutorialDone').setNumber(1);
    window.__scene.getObjects('TipText').forEach((o) => o.hide()); });
  return { page, v };
}

// World point -> screen (the camera follows the tower; y 480 is the screen middle).
async function aimAt(page, wx, wy) {
  const p = await page.evaluate(([wx, wy]) => { const s = window.__scene, l = s.getLayer('');
    return { cx: l.getCameraX(), cy: l.getCameraY() }; }, [wx, wy]);
  await page.mouse.move(W / 2 + (wx - p.cx) * SCALE, H / 2 + (wy - p.cy) * SCALE);
}
const firstCell = (page) => page.evaluate(() => { const s = window.__scene, t = s.getObjects('Tower')[0];
  const c = s.getObjects('Cell').filter((c) => c.getX() > t.getX() + 20).sort((a, b) => a.getX() - b.getX());
  return { tx: t.getX(), x: c.length ? c[0].getX() + 6 : t.getX() + 200, blocked: window.__scene.getVariables().get('Blocked').getAsNumber() }; });

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const server = spawn('python3', ['-m', 'http.server', String(PORT), '--bind', '127.0.0.1'], { cwd: DOCS, stdio: 'ignore' });
  await wait(800);
  const browser = await chromium.launch();
  try {
    // Run 1: shooting into the first building, then powers (rockets, laser, drone).
    let { page, v } = await open(browser, { XPBase: 999999, CloudStartGap: 500, TestFormation: formationIndex('gen_z4_house') });
    await page.mouse.click(W / 2, 300 * SCALE);
    for (let i = 0; i < 50 && (await v('State')) !== 'Run'; i++) await wait(100);
    let c = await firstCell(page);
    for (let i = 0; i < 300 && !c.blocked; i++) { await wait(100); c = await firstCell(page); }
    await aimAt(page, c.x + 30, 740); await page.mouse.down();
    await wait(900);
    await page.screenshot({ path: path.join(OUT, 'screenshot_1.png') });
    await page.evaluate(() => { const g = window.__scene.getVariables();
      for (const [slot, k, n] of [[1, 'Salvo', 2], [2, 'Laser', 3], [3, 'Drone', 12]]) {
        g.get('Slot' + slot).setNumber(n); g.get('PowerLv_' + k).setNumber(1); g.get(k + '_Cool').setNumber(0); } });
    await wait(150);
    await aimAt(page, c.x + 30, 700);
    for (const key of ['3', '1', '2']) { await page.keyboard.down(key); await wait(80); await page.keyboard.up(key); await wait(150); }
    await wait(250);
    await page.screenshot({ path: path.join(OUT, 'screenshot_2.png') });
    await page.mouse.up();
    // The INFO panel (top bar button) with those powers owned.
    await page.mouse.click((200 + 38) * SCALE, (14 + 25) * SCALE);
    await wait(400);
    await page.screenshot({ path: path.join(OUT, 'screenshot_4.png') });
    await page.context().close();

    // Run 2: a level-up choice (low XP target so it comes in the first seconds).
    ({ page, v } = await open(browser, { XPBase: 15, XPGrowth: 1, LevelCap: 99, CloudStartGap: 2500, TestFormation: formationIndex('gen_z1_rubble') }));
    await page.mouse.click(W / 2, 300 * SCALE);
    for (let i = 0; i < 50 && (await v('State')) !== 'Run'; i++) await wait(100);
    for (let i = 0; i < 400 && (await v('Paused')) !== '1' && (await v('State')) === 'Run'; i++) {
      if (i % 5 === 0) { c = await firstCell(page); await aimAt(page, c.x + 20, 770); await page.mouse.down(); }
      await wait(100);
    }
    await page.mouse.up();
    await wait(500);
    await page.screenshot({ path: path.join(OUT, 'screenshot_3.png') });
    console.log('paused', await v('Paused'), 'state', await v('State'), 'xp', await v('XP'), await v('XPNext'));
  } finally {
    await browser.close(); server.kill();
  }
})();
