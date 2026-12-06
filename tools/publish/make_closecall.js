// A short "close calls" clip from the real game: the gas rolls right up to the tower twice, and each time the tower
// blasts its way out with its powers. Recorded in virtual time like make_trailer.js (same seeded run, same sound log).
//   node tools/publish/make_closecall.js [docs] [out_dir] [seconds=15] [fps=30] [width=540] [height=960] [--dry]
// 540 x 960 is the phone view (for the vertical cut); 1707 x 960 is the desktop view (the game zooms in 1.5x there).
// How the near misses are made: the gas is scripted. It surges (SURGE_SPEED) until it is right behind the tower, is
// held there for HOLD s (never nearer than MIN_GAP, so the run never ends), then the tower fires its rockets and laser
// and the gas falls back (ESCAPE_SPEED) while the tower pulls away. The tower keeps firing all the time. Each jam is logged in events.json
// (jam start, closest, escape), which make_closecall.py uses to place the captions.
// --dry: no screenshots, just the log (to tune the timing quickly).
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

const args = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const DRY = process.argv.includes('--dry');
const DOCS = path.resolve(args[0] || 'docs');
const OUT = path.resolve(args[1] || 'closecall');
const SECONDS = Number(args[2] || 15);
const FPS = Number(args[3] || 30);
const W = Number(args[4] || 540), H = Number(args[5] || 960);
const START_GAP = 150;      // CloudGap (world px between the gas and the tower's back) when the run starts
const GAS_SPEED = 80;       // px/s between the surges, about the tower's speed (85)
const SURGE_SPEED = 150;    // px/s while the gas surges up to the tower
const ESCAPE_SPEED = 30;    // px/s while the tower breaks out
const ESCAPE_TIME = 2.4;    // s
const MIN_GAP = 16;         // the closest the gas gets (CloudGap; the power key presses add ~8 px); 0 would end the run
const HOLD = 0.7;           // s at the closest before the tower fires its powers
const JAMS = [1.0, 6.4];    // when each surge starts (s)
const SHOW = ['gen_z1_shack_01', 'gen_z1_house_02', 'gen_z1_rubble_05', 'gen_z1_shack_03', 'gen_z1_house_20', 'gen_z1_barricade_07'];
function formationIndex(name) {
  const data = path.join(DOCS, '..', 'data');
  const tests = JSON.parse(fs.readFileSync(path.join(data, 'game_data.json'), 'utf8')).Formations;
  const gen = JSON.parse(fs.readFileSync(path.join(data, 'generated_formations.json'), 'utf8')).Formations;
  const i = gen.findIndex((f) => f.Name.startsWith(name));
  return i < 0 ? -1 : tests.length + i;
}
const PORT = 8790 + Math.floor(Math.random() * 100);
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
// The same init script as make_trailer.js (seeded random, virtual-time requestAnimationFrame, sound log).
const INIT = fs.readFileSync(path.join(__dirname, 'make_trailer.js'), 'utf8').match(/const INIT = `([\s\S]*?)`;/)[1];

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
      for (const [k, v] of Object.entries({ XPBase: 999999, AdsEnabled: 0, SaveProgress: 0, CloudStartGap: START_GAP, TestFormation: formationIndex(SHOW[0]) }))
        body = body.replace(new RegExp('"name":"' + k + '","type":"number","value":[-0-9.]+'), '"name":"' + k + '","type":"number","value":' + v);
      await route.fulfill({ response: res, body });
    });
    await page.goto(`http://127.0.0.1:${PORT}/index.html`);
    const step = (n = 1) => page.evaluate(([n, ms]) => { for (let i = 0; i < n; i++) window.__step(ms); }, [n, 1000 / FPS]);
    const v = (n) => page.evaluate((n) => window.__scene ? window.__scene.getVariables().get(n).getAsString() : '', n);
    for (let i = 0; i < 2000 && (await v('State')) !== 'Ready'; i++) { await step(2); await wait(5); }
    for (let i = 0; i < 300 && (await page.evaluate(() => !!document.getElementById('loading-overlay'))); i++) { await step(1); await wait(30); }
    await page.evaluate(() => { const g = window.__scene.getVariables(); g.get('TutorialDone').setNumber(1);
      window.__scene.getObjects('TipText').forEach((o) => o.hide()); });
    await step(10);
    const t0 = await page.evaluate(() => window.__vt);
    const events = [];
    const look = () => page.evaluate(() => { const s = window.__scene, t = s.getObjects('Tower')[0], l = s.getLayer(''), g = s.getVariables();
      const cs = s.getObjects('Cell').filter((c) => c.getX() > t.getX() + 26 && c.getY() >= 710).sort((a, b) => a.getX() - b.getX()); // the nearest block in the tower's path
      return { tx: t.getX(), cx: l.getCameraX(), cy: l.getCameraY(), cell: cs.length ? [cs[0].getX() + 6, cs[0].getY() + 6] : null,
        state: g.get('State').getAsString(), paused: g.get('Paused').getAsNumber(), gasX: g.get('CloudX').getAsNumber(), zoom: g.get('Zoom').getAsNumber() || 1 }; });
    const toScreen = (s, wx, wy) => [W / 2 + (wx - s.cx) * s.zoom, H / 2 + (wy - s.cy) * s.zoom]; // the base layer is zoomed on wide screens
    const order = SHOW.map(formationIndex).filter((i) => i >= 0);
    const total = Math.round(SECONDS * FPS);
    let down = false, started = false, gasX = null, lastTx = null, blocked = 0;
    let jam = 0, phase = 'drive', phaseAt = 0, escapeUntil = -1;
    const recharge = () => page.evaluate(() => { const g = window.__scene.getVariables();
      for (const [slot, k, n] of [[1, 'Salvo', 2], [2, 'Laser', 3]]) { g.get('Slot' + slot).setNumber(n); g.get('PowerLv_' + k).setNumber(1); g.get(k + '_Cool').setNumber(0); } });
    for (let f = 0; f < total; f++) {
      const sec = f / FPS;
      const s = await look();
      await page.evaluate((order) => { const sc = window.__scene, n = sc.getVariables().get('FormationCount').getAsNumber();
        sc.getGame().getVariables().get('Tuning').getChild('TestFormation').setNumber(order[(n + 1) % order.length]); }, order);
      if (!started && sec >= 0.4) { await page.mouse.click(W / 2, H * 0.35); started = true; events.push({ t: sec, e: 'start' }); await recharge();
        // A levelled-up tower, as mid-run (level-ups raise these): damage and fire rate level 4 and 3 of 5.
        await page.evaluate(() => { const g = window.__scene.getVariables(); g.get('Lv_Damage').setNumber(4); g.get('Lv_FireRate').setNumber(3); }); }
      const running = started && s.state === 'Run' && !s.paused;
      blocked = lastTx !== null && Math.abs(s.tx - lastTx) < 0.05 ? blocked + 1 : 0;
      lastTx = s.tx;
      const gap = s.tx - 22 - (gasX === null ? s.gasX : gasX);
      // Phases: drive -> jam (the gas surges) -> hold (at the closest) -> drive again with the gas falling back.
      if (phase === 'drive' && jam < JAMS.length && sec >= JAMS[jam]) { phase = 'jam'; phaseAt = sec; events.push({ t: sec, e: 'jam', n: jam }); }
      else if (phase === 'jam' && gap <= MIN_GAP + 4) { phase = 'hold'; phaseAt = sec; events.push({ t: sec, e: 'closest', n: jam }); }
      else if (phase === 'hold' && sec - phaseAt >= HOLD) {
        phase = 'drive'; escapeUntil = sec + ESCAPE_TIME; events.push({ t: sec, e: 'escape', n: jam }); jam++;
        await recharge();
        if (s.cell) await page.mouse.move(...toScreen(s, s.cell[0], s.cell[1]));
        for (const key of ['1', '2']) { await page.keyboard.down(key); await step(2); await page.keyboard.up(key); }
      }
      // The scripted gas (the game's own cloud events still run; this overrides CloudX each frame).
      if (running) {
        if (gasX === null) gasX = s.gasX;
        gasX += (phase === 'jam' ? SURGE_SPEED : sec < escapeUntil ? ESCAPE_SPEED : GAS_SPEED) / FPS;
        gasX = Math.min(gasX, s.tx - 22 - MIN_GAP);
        await page.evaluate((x) => window.__scene.getVariables().get('CloudX').setNumber(x), gasX);
      }
      const fire = running;
      if (fire && f % 3 === 0) {
        const [x, y] = s.cell ? toScreen(s, s.cell[0], s.cell[1]) : toScreen(s, s.tx + 260, 740);
        await page.mouse.move(x, y);
        if (!down) { await page.mouse.down(); down = true; }
      }
      if (!fire && down) { await page.mouse.up(); down = false; }
      if (!DRY) await page.screenshot({ path: path.join(OUT, 'frames', 'f' + String(f).padStart(5, '0') + '.jpg'), type: 'jpeg', quality: 93 });
      await step(1);
      if (process.env.CC_DEBUG && f % 15 === 0) console.log(await page.evaluate(() => { const sc = window.__scene, g = sc.getVariables(), t = sc.getObjects('Tower')[0];
        return JSON.stringify({ aim: g.get('AimHeld').getAsNumber(), shots: g.get('ShotsFired').getAsNumber(), front: sc.getObjects('Cell').filter((c) => c.getX() < t.getX() + 50 && c.getX() > t.getX() && c.getY() > 690).sort((a, b) => a.getX() - b.getX() || a.getY() - b.getY()).map((c) => [Math.round(c.getX() - t.getX()), c.getY(), c.getVariables().get('HP').getAsNumber()]).slice(0, 14) }); }), s.cell);
      if (f % 15 === 0) console.log(sec.toFixed(1), s.state, phase, 'used', await page.evaluate(() => ['Salvo','Laser'].map((k) => window.__scene.getVariables().has('Used_' + k) ? window.__scene.getVariables().get('Used_' + k).getAsNumber() : '-').join('/')), 'gap', Math.round(gap), 'blocked', blocked, 'tx', Math.round(s.tx));
    }
    const sounds = await page.evaluate(() => window.__sounds);
    fs.writeFileSync(path.join(OUT, 'sounds.json'), JSON.stringify(sounds.map((x) => ({ ...x, t: (x.t - t0) / 1000 })).filter((x) => x.t >= 0)));
    fs.writeFileSync(path.join(OUT, 'events.json'), JSON.stringify(events));
    console.log(JSON.stringify(events));
  } finally {
    await browser.close(); server.kill();
  }
})();
