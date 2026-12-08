// "What's new" clip frames from the real game in the phone view (540 x 960 at 2x = 1080 x 1920), recorded in virtual
// time like make_trailer.js: BOOST, SMASH combos, the three hazard blocks (gas can, tar, jam), the gas catching up,
// then the GARAGE with the tower skins. make_update.py cuts the TikTok (9:16) and Reddit (4:5) videos from it.
//   node tools/publish/make_update.js [docs] [out_dir] [fps=30]
// Writes out_dir/frames/f00000.jpg ..., out_dir/sounds.json and out_dir/events.json (times in s).
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

const DOCS = path.resolve(process.argv[2] || 'docs');
const OUT = path.resolve(process.argv[3] || 'update');
const FPS = Number(process.argv[4] || 30);
const W = 540, H = 960;
const PHONE_UA = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1';
const SHOW = ['gen_z1_house_00', 'gen_z2_house_01', 'gen_z3_house_02', 'gen_z2_house_05', 'gen_z3_house_05', 'gen_z3_bunker_04', 'gen_z3_car_01', 'gen_z4_house'];
function formationIndex(name) {
  const data = path.join(DOCS, '..', 'data');
  const tests = JSON.parse(fs.readFileSync(path.join(data, 'game_data.json'), 'utf8')).Formations;
  const gen = JSON.parse(fs.readFileSync(path.join(data, 'generated_formations.json'), 'utf8')).Formations;
  const i = gen.findIndex((f) => f.Name.startsWith(name));
  return i < 0 ? -1 : tests.length + i;
}
const PORT = 8790 + Math.floor(Math.random() * 100);
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
// Same virtual clock, seeded random and sound log as make_trailer.js.
const INIT = fs.readFileSync(path.join(__dirname, 'make_trailer.js'), 'utf8').match(/const INIT = `([\s\S]*?)`;/)[1];

(async () => {
  fs.mkdirSync(path.join(OUT, 'frames'), { recursive: true });
  for (const f of fs.readdirSync(path.join(OUT, 'frames'))) fs.unlinkSync(path.join(OUT, 'frames', f));
  const server = spawn('python3', ['-m', 'http.server', String(PORT), '--bind', '127.0.0.1'], { cwd: DOCS, stdio: 'ignore' });
  await wait(800);
  const browser = await chromium.launch();
  try {
    const ctx = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 2, userAgent: PHONE_UA });
    const page = await ctx.newPage();
    await page.addInitScript(INIT);
    await page.route('**/data.js', async (route) => {
      const res = await route.fetch(); let body = await res.text();
      for (const [k, v] of Object.entries({ XPBase: 999999, AdsEnabled: 0, SaveProgress: 0, CloudStartGap: 300, GasCatchUpRate: 0, EasyStart: 0,
        TarShare: 0, JamShare: 0, HazardAboveLaneChance: 1, HazardChance: 0, HazardMax: 1, TestFormation: formationIndex(SHOW[0]) }))
        body = body.replace(new RegExp('"name":"' + k + '","type":"number","value":[-0-9.]+'), '"name":"' + k + '","type":"number","value":' + v);
      await route.fulfill({ response: res, body });
    });
    await page.goto(`http://127.0.0.1:${PORT}/index.html`);
    const step = (n = 1) => page.evaluate(([n, ms]) => { for (let i = 0; i < n; i++) window.__step(ms); }, [n, 1000 / FPS]);
    const v = (n) => page.evaluate((n) => window.__scene ? window.__scene.getVariables().get(n).getAsString() : '', n);
    for (let i = 0; i < 2000 && (await v('State')) !== 'Ready'; i++) { await step(2); await wait(5); }
    for (let i = 0; i < 300 && (await page.evaluate(() => !!document.getElementById('loading-overlay'))); i++) { await step(1); await wait(30); }
    // A returning player: no tips (the captions explain), some gems for the garage.
    await page.evaluate(() => { const g = window.__scene.getVariables();
      for (const k of ['TutorialDone', 'BoostTaught', 'HazardTaught']) g.get(k).setNumber(1);
      g.get('TotalGems').setNumber(240); g.get('Lv_Damage').setNumber(3); g.get('Lv_FireRate').setNumber(3); window.__scene.getObjects('TipText').forEach((o) => o.hide()); });
    await step(10);
    const t0 = await page.evaluate(() => window.__vt);
    const events = [];
    const ev = (e, sec) => { if (!events.some((x) => x.e === e)) events.push({ t: sec, e }); };
    const order = SHOW.map(formationIndex).filter((i) => i >= 0);
    const state = () => page.evaluate((want) => { const s = window.__scene, g = s.getVariables(), n = (k) => g.get(k).getAsNumber(), t = s.getObjects('Tower')[0], l = s.getLayer('');
      const cells = s.getObjects('Cell');
      const lane = cells.filter((c) => c.getX() > t.getX() + 26 && c.getY() >= 710).sort((a, b) => a.getX() - b.getX());
      const haz = want ? cells.filter((c) => ['GasCan', 'Tar', 'Jam'].includes(c.getVariables().get('Material').getAsString()) && c.getX() > t.getX() + 30 && c.getX() < l.getCameraX() + 250)
        .sort((a, b) => a.getX() - b.getX()) : [];
      const pick = haz.length ? haz[0] : lane[0];
      return { tx: t.getX(), cx: l.getCameraX(), cy: l.getCameraY(), aim: pick ? [pick.getX() + 6, pick.getY() + 6] : null, haz: haz.length,
        state: g.get('State').getAsString(), over: n('OverTime'), fc: n('FormationCount'), gas: n('GasCansBroken'), tar: n('TarHits'), jam: n('JamHits'),
        combo: n('ComboLast'), boost: n('BoostOn'), garage: n('GarageOpen') }; }, want);
    let want = null, gap = 300, gapTarget = 300, down = false, started = false, spaceDown = false, endAt = null, nexts = 0, lastNext = 0;
    const setG = (obj) => page.evaluate((obj) => { const g = window.__scene.getVariables(); for (const [k, x] of Object.entries(obj)) g.get(k).setNumber(x); }, obj);
    const tune = (obj) => page.evaluate((obj) => { const t = window.__scene.getGame().getVariables().get('Tuning'); for (const [k, x] of Object.entries(obj)) t.getChild(k).setNumber(x); }, obj);
    const region = (k, x) => page.evaluate(([k, x]) => window.__scene.getGame().getVariables().get('Regions').getChildAt(0).getChild(k).setNumber(x), [k, x]);
    const uiClick = async (name) => { const p = await page.evaluate((name) => { const s = window.__scene, o = s.getObjects(name).filter((x) => x.isVisible())[0], l = s.getLayer('UI');
      return o ? [o.getX() + o.getWidth() / 2 - l.getCameraX() + 270, o.getY() + o.getHeight() / 2 - l.getCameraY() + 480] : null; }, name);
      if (p) { await page.mouse.click(p[0], p[1]); return true; } return false; };
    let f = 0, fc0 = -1;
    for (; f < 60 * FPS; f++) {
      const sec = f / FPS;
      // The buildings shown, in order; hazards only from the third one, and of the kind being shown next.
      // One hazard in each of the 3rd, 4th and 5th buildings: a gas can, tar, then jam (set before each one spawns).
      const fcNow = await page.evaluate(([order, fc0]) => { const sc = window.__scene, n = sc.getVariables().get('FormationCount').getAsNumber(), gv = sc.getGame().getVariables();
        gv.get('Tuning').getChild('TestFormation').setNumber(order[(n + 1) % order.length]);
        const kind = fc0 < 0 ? null : { [fc0 + 2]: [0, 0], [fc0 + 3]: [1, 0], [fc0 + 4]: [0, 1] }[n];
        gv.get('Regions').getChildAt(0).getChild('HazardChance').setNumber(kind ? 1 : 0);
        if (kind) { gv.get('Tuning').getChild('TarShare').setNumber(kind[0]); gv.get('Tuning').getChild('JamShare').setNumber(kind[1]); }
        return n; }, [order, fc0]);
      if (fc0 < 0) fc0 = fcNow;  // buildings already spawned before recording started
      const s = await state();
      if (!started && sec >= 1.6) { await page.mouse.move(400, 560); await page.mouse.down(); down = true; started = true; ev('start', sec); }
      if (started && s.state === 'Run') {
        // The gas: held behind the tower, lurching closer when a gas can breaks; at the end it closes in.
        gap += Math.max(-8, Math.min(4, gapTarget - gap));
        await page.evaluate(([tx, gap]) => window.__scene.getVariables().get('CloudX').setNumber(tx - 22 - gap), [s.tx, gap]);
        if (f % 2 === 0 && s.aim) await page.mouse.move(W / 2 + (s.aim[0] - s.cx), H / 2 + (s.aim[1] - s.cy));
        if (Math.abs(sec - 3.0) < 0.5 / FPS) { await setG({ Fuel: 250, FuelMax: 250 }); await page.keyboard.down('Space'); spaceDown = true; }
        if (s.boost && !events.some((x) => x.e === 'boost')) ev('boost', sec);
        if (spaceDown && sec >= 5.6) { await page.keyboard.up('Space'); spaceDown = false; }
        if (Math.abs(sec - 6.2) < 0.5 / FPS) await setG({ Slot1: 2, PowerLv_Salvo: 1, Salvo_Cool: 0, Slot2: 3, PowerLv_Laser: 1, Laser_Cool: 0 });
        for (const [at, key] of [[6.4, '1'], [7.6, '2'], [9.4, '1']]) if (Math.abs(sec - at) < 0.5 / FPS) {
          await setG({ Salvo_Cool: 0, Laser_Cool: 0 }); await page.keyboard.down(key); await step(2); await page.keyboard.up(key); ev('power' + key + '_' + at, sec); }
        if (s.combo > 0) ev('combo', sec);
        if (sec >= 10.4 && !want && !events.some((x) => x.e === 'jam')) { want = 'any'; ev('hazards', sec); }
        if (s.gas > 0 && !events.some((x) => x.e === 'gascan')) { ev('gascan', sec); gap -= 100; gapTarget = 300; }
        if (s.tar > 0) ev('tar', sec);
        if (s.jam > 0 && !events.some((x) => x.e === 'jam')) { ev('jam', sec); want = null; }
        const j = events.find((x) => x.e === 'jam');
        if (j && Math.abs(sec - (j.t + 0.8)) < 0.5 / FPS) { await page.keyboard.down('1'); await step(2); await page.keyboard.up('1'); ev('jampress', sec); }
        if (j && sec > j.t + 3.4 && !events.some((x) => x.e === 'catchup')) { ev('catchup', sec); gapTarget = -40; }
      }
      if (s.state === 'Over' || s.state === 'Lost' || s.state === 'Dying' || s.state === 'Down') {
        if (down) { await page.mouse.up(); down = false; }
        if (spaceDown) { await page.keyboard.up('Space'); spaceDown = false; }
        ev('over', sec);
      }
      if (s.state === 'Over' && s.over > 1.4 && !s.garage && !events.some((x) => x.e === 'garage')) { if (await uiClick('GarageButton')) ev('garage', sec); }
      if (s.garage && nexts < 4 && sec - lastNext > 1.1 && sec - (events.find((x) => x.e === 'garage') || { t: 1e9 }).t > 1.0) {
        if (await uiClick('GarageNextButton')) { nexts++; lastNext = sec; events.push({ t: sec, e: 'next' }); } }
      if (nexts >= 4 && endAt === null) endAt = sec + 1.4;
      await page.screenshot({ path: path.join(OUT, 'frames', 'f' + String(f).padStart(5, '0') + '.jpg'), type: 'jpeg', quality: 92 });
      await step(1);
      if (f % 60 === 0) console.log('frame', f, s.state, 'gas', s.gas, 'tar', s.tar, 'jam', s.jam, 'want', want, 'haz', s.haz, 'fc', s.fc);
      if (endAt !== null && sec >= endAt) break;
    }
    const sounds = await page.evaluate(() => window.__sounds);
    fs.writeFileSync(path.join(OUT, 'sounds.json'), JSON.stringify(sounds.map((x) => ({ ...x, t: (x.t - t0) / 1000 })).filter((x) => x.t >= 0)));
    fs.writeFileSync(path.join(OUT, 'events.json'), JSON.stringify(events));
    console.log('frames', f + 1, JSON.stringify(events));
  } finally {
    await browser.close(); server.kill();
  }
})();
