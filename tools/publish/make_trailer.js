// Gameplay trailer frames from the real game, recorded in virtual time: requestAnimationFrame is replaced so each
// video frame advances the game by exactly 1/FPS s, whatever the (software) renderer's speed. Every sound the game
// plays is logged with its time, so make_trailer.py can mix the game's own music and effects back in.
//   node tools/publish/make_trailer.js [docs] [out_dir] [seconds=34] [fps=30] [gas_from=470] [gas_to=300]
// (vertical cut: gas 360 -> 110, so the gas shows in the narrow phone view)
// The random numbers are seeded and the gas is held behind the tower (see below), so the run is the same each time.
// Writes out_dir/frames/f00000.jpg ... and out_dir/sounds.json, out_dir/events.json.
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

const DOCS = path.resolve(process.argv[2] || 'docs');
const OUT = path.resolve(process.argv[3] || 'trailer');
const SECONDS = Number(process.argv[4] || 34);
const FPS = Number(process.argv[5] || 30);
const GAS_FROM = Number(process.argv[6] || 470), GAS_TO = Number(process.argv[7] || 300); // gas gap (world px) at the start and end
// The buildings shown, in order (Tuning.TestFormation is switched to the next one as each is spawned).
const SHOW = ['gen_z4_house', 'gen_z2_house_01', 'gen_z3_car_01', 'gen_z3_house_02', 'gen_z3_bunker_04', 'gen_z1_house_00', 'gen_z3_house_05', 'gen_z2_house_05'];
function formationIndex(name) {
  const data = path.join(DOCS, '..', 'data');
  const tests = JSON.parse(fs.readFileSync(path.join(data, 'game_data.json'), 'utf8')).Formations;
  const gen = JSON.parse(fs.readFileSync(path.join(data, 'generated_formations.json'), 'utf8')).Formations;
  const i = gen.findIndex((f) => f.Name.startsWith(name));
  return i < 0 ? -1 : tests.length + i;
}
const W = 1707, H = 960; // the 960-high design at exactly 1x (the game fills any screen shape)
const PORT = 8690 + Math.floor(Math.random() * 100);
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const INIT = `(() => {
  let seed = 20261203; Math.random = () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; // the same run every time
  window.__vt = 1000; window.__rafQ = []; let id = 1;
  window.requestAnimationFrame = (cb) => { window.__rafQ.push([id, cb]); return id++; };
  window.cancelAnimationFrame = (k) => { window.__rafQ = window.__rafQ.filter((e) => e[0] !== k); };
  window.__step = (ms) => { window.__vt += ms; const q = window.__rafQ; window.__rafQ = []; for (const [, cb] of q) cb(window.__vt); };
  window.__sounds = [];
  (function hook() {
    if (!(window.gdjs && gdjs.HowlerSoundManager && gdjs.registerRuntimeScenePostEventsCallback)) return setTimeout(hook, 2);
    gdjs.registerRuntimeScenePostEventsCallback((s) => { window.__scene = s; });
    const P = gdjs.HowlerSoundManager.prototype;
    const log = (kind, name, vol, ch) => window.__sounds.push({ t: window.__vt, kind, name, vol, ch });
    for (const [fn, kind, vi, ci] of [['playSound', 'sound', 2, -1], ['playMusic', 'music', 2, -1],
        ['playSoundOnChannel', 'sound', 3, 1], ['playMusicOnChannel', 'music', 3, 1]]) {
      const orig = P[fn];
      P[fn] = function (...a) { log(kind, a[0], a[vi], ci >= 0 ? a[ci] : null); return orig.apply(this, a); };
    }
    const stop = P.stopSoundOnChannel; if (stop) P.stopSoundOnChannel = function (ch) { log('stop', null, 0, ch); return stop.apply(this, arguments); };
    const stopm = P.stopMusicOnChannel; if (stopm) P.stopMusicOnChannel = function (ch) { log('stopmusic', null, 0, ch); return stopm.apply(this, arguments); };
  })();
})();`;

(async () => {
  fs.mkdirSync(path.join(OUT, 'frames'), { recursive: true });
  for (const f of fs.readdirSync(path.join(OUT, 'frames'))) fs.unlinkSync(path.join(OUT, 'frames', f));
  const server = spawn('python3', ['-m', 'http.server', String(PORT), '--bind', '127.0.0.1'], { cwd: DOCS, stdio: 'ignore' });
  await wait(800);
  const browser = await chromium.launch();
  try {
    const page = await (await browser.newContext({ viewport: { width: W, height: H } })).newPage();
    await page.addInitScript(INIT);
    await page.route('**/data.js', async (route) => {
      const res = await route.fetch(); let body = await res.text();
      for (const [k, v] of Object.entries({ XPBase: 999999, AdsEnabled: 0, SaveProgress: 0, CloudStartGap: 380, TestFormation: formationIndex(SHOW[0]) }))
        body = body.replace(new RegExp('"name":"' + k + '","type":"number","value":[-0-9.]+'), '"name":"' + k + '","type":"number","value":' + v);
      await route.fulfill({ response: res, body });
    });
    await page.goto(`http://127.0.0.1:${PORT}/index.html`);
    const step = (n = 1) => page.evaluate(([n, ms]) => { for (let i = 0; i < n; i++) window.__step(ms); }, [n, 1000 / FPS]);
    const v = (n) => page.evaluate((n) => window.__scene ? window.__scene.getVariables().get(n).getAsString() : '', n);
    // Load in virtual time until Ready, then let the Bridge overlay go (it runs on real timers).
    for (let i = 0; i < 2000 && (await v('State')) !== 'Ready'; i++) { await step(2); await wait(5); }
    for (let i = 0; i < 300 && (await page.evaluate(() => !!document.getElementById('loading-overlay'))); i++) { await step(1); await wait(30); }
    await page.evaluate(() => { const g = window.__scene.getVariables(); g.get('TutorialDone').setNumber(1);
      window.__scene.getObjects('TipText').forEach((o) => o.hide()); });
    await step(10);
    const t0 = await page.evaluate(() => window.__vt);
    const events = [];
    const ahead = () => page.evaluate(() => { const s = window.__scene, t = s.getObjects('Tower')[0], l = s.getLayer('');
      const cs = s.getObjects('Cell').filter((c) => c.getX() > t.getX() + 26 && c.getY() >= 710).sort((a, b) => a.getX() - b.getX());
      return { tx: t.getX(), cx: l.getCameraX(), cy: l.getCameraY(), cell: cs.length ? [cs[0].getX() + 6, cs[0].getY() + 6] : null,
        state: s.getVariables().get('State').getAsString(), paused: s.getVariables().get('Paused').getAsNumber() }; });
    const toScreen = (s, wx, wy) => [W / 2 + (wx - s.cx), H / 2 + (wy - s.cy)];
    const total = Math.round(SECONDS * FPS);
    const order = SHOW.map(formationIndex).filter((i) => i >= 0);
    let spawned = -1;
    let down = false, started = false;
    for (let f = 0; f < total; f++) {
      const sec = f / FPS;
      const s = await ahead();
      const fc = await page.evaluate((order) => { const sc = window.__scene, n = sc.getVariables().get('FormationCount').getAsNumber();
        sc.getGame().getVariables().get('Tuning').getChild('TestFormation').setNumber(order[(n + 1) % order.length]); return n; }, order);
      if (fc !== spawned) { spawned = fc; events.push({ t: f / FPS, e: 'formation', n: fc }); }
      if (!started && sec >= 0.6) { await page.mouse.click(W / 2, 300); started = true; events.push({ t: sec, e: 'start' }); }
      // The gas: held a set distance behind the tower, closing in over the trailer (on screen, never the end of the run).
      if (started && s.state === 'Run') await page.evaluate(([tx, gap]) => window.__scene.getVariables().get('CloudX').setNumber(tx - gap),
        [s.tx, GAS_FROM - (GAS_FROM - GAS_TO) * Math.min(1, sec / SECONDS)]);
      if (started && s.state === 'Run' && !s.paused) {
        if (f % 3 === 0) {
          const [x, y] = s.cell ? toScreen(s, s.cell[0], s.cell[1]) : toScreen(s, s.tx + 260, 740);
          await page.mouse.move(x, y);
          if (!down) { await page.mouse.down(); down = true; }
        }
        // Powers: rockets and laser from 6 s, a level-up (new power) at 14 s, the drone after it.
        if (Math.abs(sec - 5.5) < 0.5 / FPS) await page.evaluate(() => { const g = window.__scene.getVariables();
          for (const [slot, k, n] of [[1, 'Salvo', 2], [2, 'Laser', 3]]) { g.get('Slot' + slot).setNumber(n); g.get('PowerLv_' + k).setNumber(1); g.get(k + '_Cool').setNumber(0); } });
        const keys = sec < 17 ? ['1', '2'] : ['1', '2', '3'];
        if (sec >= 6 && f % 90 === 0) {
          const key = keys[(f / 90) % keys.length];
          await page.evaluate(() => { const g = window.__scene.getVariables(); for (const k of ['Salvo', 'Laser', 'Mortar', 'Saw', 'Drill', 'Drone', 'Blower', 'Magnet', 'Shock', 'Slow', 'Ram', 'Overdrive'])
            if (g.has(k + '_Cool')) g.get(k + '_Cool').setNumber(0); });
          await page.keyboard.down(key); await step(2); await page.keyboard.up(key); events.push({ t: sec, e: 'key' + key });
        }
        if (Math.abs(sec - 14) < 0.5 / FPS) await page.evaluate(() => { const g = window.__scene.getVariables(); g.get('XP').setNumber(g.get('XPNext').getAsNumber()); });
      }
      if (s.paused && sec > 16.2 && sec < 17.5 && !events.some((e) => e.e === 'card')) {
        // Pick the first card (a new power) on the level-up panel (a short look first).
        if (down) { await page.mouse.up(); down = false; }
        const card = await page.evaluate(() => { const c = window.__scene.getObjects('PerkCard').filter((o) => o.isVisible() && o.getVariables().get('Row').getAsNumber() === 0)[0];
          return c ? [c.getX() + c.getWidth() / 2, c.getY() + c.getHeight() / 2] : null; });
        if (card) { const p = toScreen({ cx: await page.evaluate(() => window.__scene.getLayer('UI').getCameraX()), cy: 480 }, card[0], card[1]);
          await page.mouse.click(p[0], p[1]); events.push({ t: sec, e: 'card' }); }
      }
      await page.screenshot({ path: path.join(OUT, 'frames', 'f' + String(f).padStart(5, '0') + '.jpg'), type: 'jpeg', quality: 93 });
      await step(1);
      if (f % 60 === 0) console.log('frame', f, '/', total, s.state, 'paused', s.paused);
    }
    const sounds = await page.evaluate(() => window.__sounds);
    fs.writeFileSync(path.join(OUT, 'sounds.json'), JSON.stringify(sounds.map((x) => ({ ...x, t: (x.t - t0) / 1000 })).filter((x) => x.t >= 0)));
    fs.writeFileSync(path.join(OUT, 'events.json'), JSON.stringify(events));
  } finally {
    await browser.close(); server.kill();
  }
})();
