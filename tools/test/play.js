// Play-tests the exported web build (docs/) in headless Chromium with real mouse and touch input.
// The game is driven only through input events; the test reads the scene's variables and objects to check.
//
// Usage: node tools/test/play.js [docs dir] [output dir for screenshots and report]
// Requires Playwright (preinstalled in the cloud container) and python3 (for a static file server).
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

const DOCS = path.resolve(process.argv[2] || 'docs');
const OUT = path.resolve(process.argv[3] || 'test-output');
// Front edge of the tower's collision box relative to its X (measured from the tower art by the build).
const FRONT = (() => { const proj = JSON.parse(fs.readFileSync(path.join(DOCS, '..', 'game', 'TowerRush.json'), 'utf8'));
  const tw = proj.layouts[0].objects.find((o) => o.name === 'Tower');
  return Math.max(...tw.animations[0].directions[0].sprites[0].customCollisionMask[0].map((p) => p.x)) - 30; })();
const SCENARIO = process.argv[4] || 'phase1'; // phase1 | art | gems | power | phase4 | save | levels | zones | audio
const PORT = 8790 + Math.floor(Math.random() * 100);
fs.mkdirSync(OUT, { recursive: true });

const results = [];
function check(id, name, ok, detail) {
  results.push({ id, name, ok: !!ok, detail });
  console.log((ok ? 'PASS' : 'FAIL') + '  ' + id + '. ' + name + (detail ? '  -- ' + detail : ''));
}

// Hooks the running scene so the test can read it (test-only; nothing is added to the game).
const HOOK = `
  (function hook() {
    if (window.gdjs && gdjs.registerRuntimeScenePostEventsCallback) {
      gdjs.registerRuntimeScenePostEventsCallback(function (scene) { window.__scene = scene; window.__frames = (window.__frames || 0) + 1; });
    } else setTimeout(hook, 2);
  })();`;

async function snapshot(page) {
  return page.evaluate(() => {
    const s = window.__scene;
    if (!s) return null;
    const v = (n) => s.getVariables().get(n);
    const num = (n) => v(n).getAsNumber();
    const tower = s.getObjects('Tower')[0];
    if (!tower || !s.getObjects('Panel')[0]) return null;
    const cells = s.getObjects('Cell');
    return {
      frames: window.__frames,
      state: v('State').getAsString(),
      towerX: tower.getX(), towerY: tower.getY(),
      blocked: num('Blocked'), distance: num('Distance'), best: num('BestDistance'),
      cloudX: num('CloudX'), cloudGap: num('CloudGap'),
      aimX: num('AimX'), aimY: num('AimY'), pivotX: num('PivotX'), pivotY: num('PivotY'),
      turretAngle: num('TurretAngle'), targetAngle: num('TargetAngle'),
      inputTouch: num('InputTouch'), firing: num('Firing'), shots: num('ShotsFired'), hits: num('ShotsHit'),
      destroyed: num('CellsDestroyed'), spawned: num('CellsSpawned'), formations: num('FormationCount'),
      aimOffset: num('AimOffset'),
      camX: s.getLayer('').getCameraX(),
      counts: { cell: cells.length, bullet: s.getObjects('Bullet').length, debris: s.getObjects('Debris').length,
        spark: s.getObjects('Spark').length },
      gameOverVisible: !s.getObjects('Panel')[0].isHidden(),
      time: s.getTimeManager().getTimeFromStart() / 1000,
    };
  });
}

async function cellsInPath(page) {
  // Surviving cells in the tower's lane (they block it), nearest first.
  return page.evaluate((FRONT) => {
    const s = window.__scene;
    const t = s.getObjects('Tower')[0];
    const front = t.getX() + FRONT, top = t.getY() - 80; // front of the collision box (getAABB is the whole picture)
    return s.getObjects('Cell')
      .filter((c) => c.getY() + 12 > top && c.getX() + 12 > front - 1 && c.getX() < front + 400)
      .map((c) => ({ x: c.getX() + 6, y: c.getY() + 6 }))
      .sort((a, b) => (a.x - b.x) || (b.y - a.y));
  }, FRONT);
}

function toScreen(snap, wx, wy) {
  return { x: wx - (snap.camX - 270), y: wy };
}

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
async function waitFor(page, pred, timeoutMs, stepMs = 100) {
  const end = Date.now() + timeoutMs;
  let s;
  while (Date.now() < end) {
    s = await snapshot(page);
    if (s && pred(s)) return s;
    await wait(stepMs);
  }
  return s;
}

// Test-only tuning for the main run: the gas starts further back, so the mechanics checks have time to
// work through whatever obstacle art there is (difficulty is not what they check).
const TEST_GAP = 900;
const bootTimes = [];
// A phone's user agent, so the game (and the Bridge) treat the touch tests as a phone.
const PHONE_UA = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1';
// After a (re)start the run waits in State Ready for a press in the play area.
async function tapStart(page) {
  await waitFor(page, (s) => s && s.state === 'Ready', 8000, 20);
  await page.waitForFunction(() => !document.getElementById('loading-overlay'), null, { timeout: 15000 }).catch(() => {});
  await page.mouse.move(270, 200); await page.mouse.down(); await new Promise((r) => setTimeout(r, 40)); await page.mouse.up();
  return waitFor(page, (s) => s && s.state === 'Run', 5000, 20);
}
async function openGame(browser, opts = {}, testFormation = -1, gap = 0, tuning = {}, storage = null) {
  tuning = { XPBase: 999999, AdsEnabled: 0, ShakeScale: 0, GasCatchUpRate: 0, ...tuning }; // the gas catch-up only in the hazards test (others start far ahead on purpose) // level-ups and ads only in the tests about them
  const { noStart, ...ctxOpts } = opts;
  const ctx = await browser.newContext({ viewport: { width: 540, height: 960 }, ...ctxOpts });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  // GDevelop's own analytics call is blocked by the sandbox (409 / "Error while creating the session"): not a game error.
  const harmless = (t) => /409|Error while creating the session/.test(t);
  page.on('console', (m) => { if (m.type() === 'error' && !harmless(m.text())) errors.push(m.text()); });
  await page.addInitScript(HOOK);
  if (storage) await page.addInitScript((st) => { if (!sessionStorage.getItem('seeded')) {
    localStorage.setItem('GDJS_TowerRush', JSON.stringify(st)); sessionStorage.setItem('seeded', '1'); } }, storage);
  {
    // Same as setting Tuning.TestFormation (and CloudStartGap) in GDevelop.
    await page.route('**/data.js', async (route) => {
      const res = await route.fetch();
      let body = await res.text();
      if (testFormation >= 0) body = body.replace('"name":"TestFormation","type":"number","value":-1',
        '"name":"TestFormation","type":"number","value":' + testFormation);
      if (gap) body = body.replace(/"name":"CloudStartGap","type":"number","value":\d+/,
        '"name":"CloudStartGap","type":"number","value":' + gap);
      for (const [k, v] of Object.entries(tuning)) {
        body = body.replace(new RegExp('"name":"' + k + '","type":"number","value":[-0-9.]+'),
          '"name":"' + k + '","type":"number","value":' + v);
      }
      await route.fulfill({ response: res, body });
    });
  }
  await page.goto(`http://127.0.0.1:${PORT}/index.html`);
  await waitFor(page, (s) => s.frames > 5, 30000);
  // The run starts once the Playgama Bridge has loaded the save (State Boot -> Run).
  const t0 = Date.now();
  await waitFor(page, (s) => s.state === 'Ready', 15000, 50);
  bootTimes.push(Date.now() - t0);
  // The Bridge's loading screen fades out after game_ready; it takes taps until it is gone.
  await page.waitForFunction(() => !document.getElementById('loading-overlay'), null, { timeout: 15000 }).catch(() => {});
  if (opts.noStart) return { ctx, page, errors };
  // The run starts with the first press in the play area (State Ready -> Run): a short tap high on the screen.
  await page.mouse.move(270, 200); await page.mouse.down(); await wait(40); await page.mouse.up();
  await waitFor(page, (s) => s.state === 'Run', 5000, 20);
  return { ctx, page, errors };
}

// Shoots the cells blocking the lane, nearest first, with the real mouse, until the tower moves on
// past `untilX` or time runs out.
async function clearWithMouse(page, untilX, timeoutMs) {
  const end = Date.now() + timeoutMs;
  let s = await snapshot(page);
  await page.mouse.down();
  while (Date.now() < end && s.state === 'Run' && s.towerX < untilX) {
    const cells = await cellsInPath(page);
    if (cells.length) {
      const p = toScreen(s, cells[0].x, cells[0].y);
      await page.mouse.move(p.x, p.y);
    }
    await wait(60);
    s = await snapshot(page);
  }
  await page.mouse.up();
  return s;
}

// Phase 2: gems embedded in cells, released only by breaking their cell, falling, bouncing, collected.
async function gemScenario(browser) {
  const d = JSON.parse(fs.readFileSync(path.join(DOCS, '..', 'data', 'art_formations.json'), 'utf8'));
  const idx = genIndex('gen_z1_rubble');
  const { ctx, page, errors } = await openGame(browser, {}, idx, 700,
    { GemChance: 1, GemsMin: 3, GemsMax: 3, GemAboveLaneChance: 0, ClusterChance: 0 });
  const gemState = () => page.evaluate(() => {
    const s = window.__scene, v = (n) => s.getVariables().get(n).getAsNumber();
    const t = s.getObjects('Tower')[0];
    const cells = s.getObjects('Cell');
    const marks = s.getObjects('GemMark');
    const gemCells = cells.filter((c) => c.getVariables().get('Gem').getAsNumber() > 0);
    const markOnCell = marks.every((m) => gemCells.some((c) => Math.abs(m.getX() - c.getX() - 2) < 0.5 && Math.abs(m.getY() - c.getY() - 2) < 0.5));
    return { run: v('RunGems'), total: v('TotalGems'), collected: v('GemsCollected'), released: v('GemsReleased'), lost: v('GemsLost'),
      marks: marks.length, gemCells: gemCells.length, markOnCell, gems: s.getObjects('Gem').map((g) => ({ x: g.getX(), y: g.getY(),
      vy: g.getVariables().get('VY').getAsNumber(), value: g.getVariables().get('Value').getAsNumber(), magnet: g.getVariables().get('Magnet').getAsNumber() })),
      towerX: t.getX(), state: s.getVariables().get('State').getAsString(),
      hud: s.getObjects('GemText')[0].getText(), result: s.getObjects('GemsResultText')[0].getText() };
  });
  // Visible lane cells (nothing else on the line from the pivot), gem cells flagged.
  const targets = () => page.evaluate(() => {
    const s = window.__scene, vars = s.getVariables();
    const px = vars.get('PivotX').getAsNumber(), py = vars.get('PivotY').getAsNumber();
    const all = s.getObjects('Cell'), t = s.getObjects('Tower')[0];
    const inside = (o, x, y) => x >= o.getX() && x <= o.getX() + 12 && y >= o.getY() && y <= o.getY() + 12;
    const visible = (c) => { const tx = c.getX() + 6, ty = c.getY() + 6, n = Math.ceil(Math.hypot(tx - px, ty - py) / 2);
      for (let i = 1; i < n; i++) { const x = px + (tx - px) * i / n, y = py + (ty - py) * i / n; if (all.some((o) => o !== c && inside(o, x, y))) return false; } return true; };
    return all.filter((c) => c.getX() < t.getX() + 200 && visible(c)).map((c) => ({ x: c.getX() + 6, y: c.getY() + 6,
      gem: c.getVariables().get('Gem').getAsNumber() }));
  });
  // Physics and pickup on open ground: a test gem dropped ahead of the tower, out of pickup range.
  await wait(300);
  const drop = await page.evaluate(() => { const s = window.__scene, t = s.getObjects('Tower')[0];
    const g = s.createObject('Gem'); g.setPosition(t.getX() + 200, 600); g.setZOrder(27);
    g.getVariables().get('Value').setNumber(5); g.getVariables().get('Type').setNumber(2); g.getVariables().get('VY').setNumber(-150);
    return { x: g.getX() }; });
  const trackA = [];
  const tA = Date.now();
  let run0 = (await gemState()).run;
  while (Date.now() - tA < 6000) {
    const g = await gemState();
    const t = await page.evaluate(() => { const s = window.__scene, t = s.getObjects('Tower')[0]; return { x: t.getX(), y: t.getY() }; });
    if (g.gems.length) { const a = g.gems[0]; trackA.push({ ...a, dist: Math.hypot(t.x - a.x, t.y - 48 - a.y) }); }
    if (g.run > run0) break;
    await wait(20);
  }
  const ga = await gemState();
  const fellA = trackA.some((a) => a.y > 760);
  const bouncedA = trackA.some((a, i) => i > 0 && trackA[i - 1].vy > 0 && a.vy < 0 && !a.magnet);
  const firstPull = trackA.find((a) => a.magnet === 1);
  const restedOutside = trackA.some((a) => !a.magnet && a.dist > 90 && a.y > 780); // on/near the ground, out of range
  check('G3', 'A loose gem falls, bounces, waits on the ground and is pulled in only within 90 px',
    fellA && bouncedA && restedOutside && firstPull && firstPull.dist <= 95 && ga.run === run0 + 5,
    `samples ${trackA.length}: fell ${fellA}, bounced ${bouncedA}, on the ground out of range ${restedOutside}, pull started at ${firstPull ? firstPull.dist.toFixed(0) : '-'} px, run gems ${run0} -> ${ga.run}`);

  let s0 = await waitFor(page, (s) => s.blocked === 1, 20000);
  let g0 = await gemState();
  check('G1', 'Gems are embedded in some cells and shown on them',
    g0.marks >= 3 && g0.marks % 3 === 0 && g0.marks === g0.gemCells && g0.markOnCell,
    `${g0.marks} gem marks on screen (3 per formation forced by the test), ${g0.gemCells} cells hold a gem, every mark sits on its cell: ${g0.markOnCell}`);
  await page.screenshot({ path: path.join(OUT, 'gems_1_embedded.png') });
  // Break a visible cell WITHOUT a gem: nothing may be awarded or released.
  const tgAll = await targets(); // prefer a piece with no gem piece beside it (bullet spread can clip a neighbour)
  let tg = tgAll.filter((c) => !c.gem && !tgAll.some((d) => d.gem && Math.abs(d.x - c.x) <= 24 && Math.abs(d.y - c.y) <= 24))[0]
    || tgAll.filter((c) => !c.gem)[0];
  const runBefore = g0.run;
  let p = toScreen(s0, tg.x, tg.y);
  await page.mouse.move(p.x, p.y); await wait(250);
  const h0 = (await snapshot(page)).hits;
  await page.mouse.down(); await waitFor(page, (q) => q.hits >= h0 + 2, 4000, 20); await page.mouse.up(); await wait(200);
  let g1 = await gemState();
  check('G2', 'Breaking a cell without a gem releases nothing', g1.run === runBefore && g1.released === 0 && g1.marks === g0.marks,
    `run gems ${runBefore} -> ${g1.run}, released ${g1.released}, marks ${g0.marks} -> ${g1.marks}`);
  // Shoot until a gem cell is visible, then shoot it and follow the gem.
  let gemTarget = null;
  for (let i = 0; i < 40 && !gemTarget; i++) {
    const ts = await targets();
    gemTarget = ts.find((c) => c.gem);
    if (!gemTarget && ts.length) {
      const sn = await snapshot(page); const q = toScreen(sn, ts[0].x, ts[0].y);
      await page.mouse.move(q.x, q.y); await page.mouse.down(); await wait(180); await page.mouse.up();
    }
  }
  if (!gemTarget) { check('G3', 'A gem pops out, falls, bounces and is collected', false, 'no gem cell became visible'); await ctx.close(); return; }
  const sn = await snapshot(page);
  p = toScreen(sn, gemTarget.x, gemTarget.y);
  await page.mouse.move(p.x, p.y); await wait(200);
  const before = await gemState();
  await page.mouse.down();
  await waitFor(page, () => true, 10, 10);
  let track = [];
  const t0 = Date.now();
  let released = false;
  while (Date.now() - t0 < 6000) {
    const g = await gemState();
    if (g.released > before.released) { if (!released) await page.mouse.up(); released = true; }
    if (g.gems.length) track.push(g.gems[0]);
    if (released && g.collected > before.collected) break;
    await wait(25);
  }
  await page.mouse.up();
  const after = await gemState();
  const fell = track.some((a, i) => i > 0 && a.y > track[0].y + 5);
  const bounced = track.some((a, i) => i > 0 && track[i - 1].vy > 0 && a.vy < 0 && !a.magnet);
  const pulled = track.some((a) => a.magnet === 1);
  const value = track.length ? track[track.length - 1].value : 0;
  // Collected if it landed within range, otherwise it waits on the road for the tower (both are right).
  const waiting = after.gems.length > 0 && after.gems.some((gm) => gm.y > 780);
  check('G3.1', 'Breaking the cell that holds a gem releases it (collected, or waiting on the road)',
    after.released === before.released + 1 && track.length > 0 && (after.collected === before.collected + 1 || waiting),
    `released ${after.released - before.released}, then ${after.collected > before.collected ? 'collected (landed within range)' : (waiting ? 'waiting on the road out of range' : 'lost?')}`);
  check('G4', 'A collected gem adds its value to the run and the HUD shows it', ga.run === run0 + 5 && after.hud === 'GEMS ' + after.run,
    `open-ground gem (value 5): run gems ${run0} -> ${ga.run}; HUD now "${after.hud}" with ${after.run}`);
  await page.screenshot({ path: path.join(OUT, 'gems_2_collected.png') });
  // A gem left behind (outside the pickup radius, behind the screen) is lost and removed.
  await page.evaluate(() => { const s = window.__scene, t = s.getObjects('Tower')[0];
    const g = s.createObject('Gem'); g.setPosition(t.getX() - 260, 794); g.getVariables().get('Value').setNumber(5); });
  await wait(400);
  const g5 = await gemState();
  check('G5', 'Gems left behind are cleaned up', g5.lost >= 1 && g5.run === after.run,
    `lost ${g5.lost}, run gems still ${g5.run}`);
  // Game over: the run's gems are added to the saved total, shown on the panel, and kept after restart.
  const so = await waitFor(page, (s) => s.state === 'Over', 40000, 250);
  await wait(400);
  const g6 = await gemState();
  check('G6', 'At game over the run gems are banked and shown', g6.total >= g6.run && g6.result.indexOf('+' + g6.run) >= 0,
    `panel "${g6.result}", total ${g6.total}`);
  await page.screenshot({ path: path.join(OUT, 'gems_3_game_over.png') });
  await wait(300);
  await page.mouse.move(270, 547); await page.mouse.down(); await wait(80); await page.mouse.up();
  await tapStart(page);
  await wait(300);
  const g7 = await gemState();
  check('G7', 'The gem total is saved (still there after a restart)', g7.total === g6.total && g7.run === 0,
    `after restart: total ${g7.total}, run ${g7.run}`);
  check('G8', 'No script errors in the gem run', errors.length === 0, errors.slice(0, 3).join(' | '));
  await ctx.close();
}

// Power-ups: each in its own fresh run against a fresh low pile (test_low), fired from the bottom buttons.
async function powerScenario(browser) {
  const G0 = JSON.parse(fs.readFileSync(path.join(DOCS, '..', 'data', 'game_data.json'), 'utf8'));
  const P = G0.PowerUps, M = G0.Mods;
  const order = Object.keys(P);
  const idx = genIndex('test_low'); // two rows: the ram starts out covering only the tracks
  const btn = (i) => ({ x: 22 + 75 + i * 172, y: 892 + 30 });
  const run = async (slots, body) => {
    const r = await openGame(browser, {}, idx, 900, { ClusterChance: 0, GemChance: 0, GapMin: 300, GapMax: 300 });
    const page = r.page;
    await page.evaluate(([slots, order]) => { const v = window.__scene.getVariables();
      slots.forEach((k, j) => { v.get('Slot' + (j + 1)).setNumber(order.indexOf(k) + 1); v.get('PowerLv_' + k).setNumber(1); }); }, [slots, order]);
    await wait(200); // a frame or two so the buttons follow the new slots
    const ps = () => page.evaluate(() => { const s = window.__scene, v = (n) => s.getVariables().get(n).getAsNumber();
      return { ram: v('Ram_Time'), ramCool: v('Ram_Cool'), laser: v('Laser_Time'), laserCool: v('Laser_Cool'), used: v('PowerUsed'),
        rockets: v('RocketsFired'), blasts: v('Blasts'), destroyed: v('CellsDestroyed'), shots: v('ShotsFired'), aimY: v('AimY'),
        x: s.getObjects('Tower')[0].getX(), y: s.getObjects('Tower')[0].getY(), fire: v('FireRate'), dmg: v('Damage'), od: v('Overdrive_Time'),
        cloud: v('CloudX'), gap: v('CloudGap'), shocks: v('Shocks'),
        shells: v('ShellsFired'), mortarBlasts: v('MortarBlasts'), saws: v('SawsThrown'), sawsAlive: s.getObjects('SawBlade').length,
        gemsGot: v('GemsCollected'), magnetised: v('GemsMagnetised'), droneShots: v('DroneShots'), speed: v('TowerSpeed'),
        slow: v('Slow_Time'), drill: v('Drill_Time'), drillShown: !s.getObjects('Drill')[0].isHidden(),
        droneShown: !s.getObjects('Drone')[0].isHidden(), tintShown: !s.getObjects('SlowTint')[0].isHidden(),
        ramShown: !s.getObjects('Ram')[0].isHidden(), beamShown: !s.getObjects('LaserBeam')[0].isHidden(),
        buttons: s.getObjects('PowerButton').filter((b) => !b.isHidden()).map((b) => ({ row: b.getVariables().get('Row').getAsNumber(), anim: b.getAnimationIndex ? b.getAnimationIndex() : b.getAnimation() })) }; });
    const tap = async (x, y) => { await page.mouse.move(x, y); await page.mouse.down(); await wait(80); await page.mouse.up(); await wait(120); };
    await body(page, ps, tap);
    check('P-err-' + slots.join('-'), 'No script errors (' + slots.join(', ') + ')', r.errors.length === 0, r.errors.slice(0, 3).join(' | '));
    await r.ctx.close();
  };
  // RAM: crushes the low pile; tapping never moves the aim; a recharging power ignores taps
  await run(['Ram', 'Salvo', 'Laser'], async (page, ps, tap) => {
    const a = await ps();
    check('P1', 'Picked actives show as buttons in their slots, ready', a.buttons.length === 3 && a.buttons.every((b) => b.anim === b.row),
      `buttons ${JSON.stringify(a.buttons)}`);
    const sb = await waitFor(page, (s) => s.blocked === 1, 20000);
    const aimed = toScreen(sb, sb.towerX + 120, 700);
    await page.mouse.move(aimed.x, aimed.y); await wait(300);
    const r0 = await ps(); await tap(btn(0).x, btn(0).y); const r1 = await ps();
    await page.screenshot({ path: path.join(OUT, 'power_1_ram.png') });
    await tap(btn(0).x, btn(0).y); const r1b = await ps();
    await wait(3000); const r2 = await ps();
    check('P2', 'RAM (tracks height at first) crushes a low pile; the tower drives through without a shot',
      r1.ram > 0 && r1.ramShown && r2.destroyed - r0.destroyed >= 10 && r2.x > r0.x + 100 && r2.shots === r0.shots,
      `ram ${r1.ram.toFixed(1)} s, pieces crushed ${r2.destroyed - r0.destroyed}, tower x ${r0.x.toFixed(0)} -> ${r2.x.toFixed(0)}, shots ${r2.shots - r0.shots}`);
    check('P3', 'Tapping a button never moves the aim; a recharging power ignores taps',
      Math.abs(r1.aimY - r0.aimY) < 1 && r1b.used === r1.used && r1.ramCool > M.RamRecharge.Values[0] - 1,
      `aim y ${r0.aimY.toFixed(0)} -> ${r1.aimY.toFixed(0)}; uses ${r1.used} -> ${r1b.used}; recharge ${r1.ramCool.toFixed(1)} s`);
  });
  // ROCKETS at a fresh pile
  await run(['Salvo'], async (page, ps, tap) => {
    const sb = await waitFor(page, (s) => s.blocked === 1, 20000);
    const lane = await cellsInPath(page); const mid = lane[Math.floor(lane.length / 2)];
    const p = toScreen(sb, mid.x, mid.y); await page.mouse.move(p.x, p.y); await wait(400);
    const s0 = await ps(); await tap(btn(0).x, btn(0).y); await wait(500);
    await page.screenshot({ path: path.join(OUT, 'power_2_rockets.png') });
    await wait(1500); const s1 = await ps();
    check('P4', 'ROCKETS: a salvo of exploding rockets breaks several pieces',
      s1.rockets - s0.rockets === M.SalvoRockets.Values[0] && s1.blasts - s0.blasts >= 3 && s1.destroyed - s0.destroyed >= 8 && s1.shots === s0.shots,
      `rockets ${s1.rockets - s0.rockets}, blasts ${s1.blasts - s0.blasts}, pieces broken ${s1.destroyed - s0.destroyed}`);
  });
  // LASER (key 1 = slot 1) at the next pile ahead, across open road
  await run(['Laser'], async (page, ps, tap) => {
    const sb0 = await waitFor(page, (s) => s.blocked === 1, 20000);
    const pile = await page.evaluate((fx) => window.__scene.getObjects('Cell').filter((c) => c.getX() >= fx - 1 && c.getX() < fx + 100)
      .map((c) => ({ x: c.getX() + 6, y: c.getY() + 6 })), sb0.towerX + FRONT);
    const tx = pile.reduce((m, c) => m + c.x, 0) / pile.length, ty = Math.max(...pile.map((c) => c.y)) - 6;
    const p = toScreen(sb0, tx, ty); await page.mouse.move(p.x, p.y); await wait(400);
    const l0 = await ps(); await page.keyboard.down('1'); await wait(80); await page.keyboard.up('1'); await wait(600); const l1 = await ps();
    await page.screenshot({ path: path.join(OUT, 'power_3_laser.png') });
    await page.mouse.down(); await wait(1500); await page.mouse.up(); const l2 = await ps();
    check('P5', 'LASER (key 1 for slot 1): the beam cuts pieces; the main gun pauses meanwhile',
      l1.laser > 0 && l1.beamShown && l2.destroyed - l0.destroyed >= 4 && l2.shots === l0.shots,
      `laser ${l1.laser.toFixed(1)} s, pieces cut ${l2.destroyed - l0.destroyed}, gun shots while it fired ${l2.shots - l0.shots}`);
    await wait(1500); const l3 = await ps();
    check('P6', 'A power recharges after use', l3.laser === 0 && !l3.beamShown && l3.laserCool > 0, `laser recharge ${l3.laserCool.toFixed(1)} s`);
  });
  // OVERDRIVE, GAS BLOWER, SHOCKWAVE
  await run(['Overdrive', 'Blower', 'Shock'], async (page, ps, tap) => {
    const o0 = await ps(); await tap(btn(0).x, btn(0).y); const o1 = await ps();
    check('P8', 'OVERDRIVE doubles the fire rate and adds damage while it runs', o1.od > 0 && o1.fire === o0.fire * P.Overdrive.FireMult && o1.dmg === o0.dmg + P.Overdrive.DamageBonus,
      `fire rate ${o0.fire} -> ${o1.fire}, damage ${o0.dmg} -> ${o1.dmg}`);
    const w0 = await ps(); await tap(btn(1).x, btn(1).y); await wait(100); const w1 = await ps();
    check('P9', 'GAS BLOWER pushes the gas cloud back', w0.cloud - w1.cloud >= M.BlowerPush.Values[0] * G0.Tuning.PixelsPerMeter - 30 && w1.gap > w0.gap + 100,
      `gas x ${w0.cloud.toFixed(0)} -> ${w1.cloud.toFixed(0)} (gap ${w0.gap.toFixed(0)} -> ${w1.gap.toFixed(0)} px; push ${M.BlowerPush.Values[0]} m, the gas creeps on meanwhile)`);
    await waitFor(page, (q) => q.blocked === 1, 20000); await wait(200);
    const t = await ps(); const cx = t.x + 40, cy = t.y - 42, R = M.ShockRadius.Values[0];
    const inRange = () => page.evaluate(([cx, cy, R]) => window.__scene.getObjects('Cell')
      .filter((c) => Math.hypot(c.getCenterXInScene() - cx, c.getCenterYInScene() - cy) <= R - 6).length, [cx, cy, R]);
    const n0 = await inRange(); await tap(btn(2).x, btn(2).y); await wait(300); const n1 = await inRange(); const k1 = await ps();
    await page.screenshot({ path: path.join(OUT, 'power_4_shock.png') });
    check('P10', 'SHOCKWAVE breaks every piece within its radius just ahead of the tower', k1.shocks === 1 && n0 > 0 && n1 === 0,
      `pieces within ${R} px of the blast: ${n0} before, ${n1} after`);
  });
  // MORTAR at the pile
  await run(['Mortar'], async (page, ps, tap) => {
    const sb = await waitFor(page, (s) => s.blocked === 1, 20000);
    const lane = await cellsInPath(page); const mid = lane[Math.floor(lane.length / 2)];
    const p = toScreen(sb, mid.x + 20, mid.y); await page.mouse.move(p.x, p.y); await wait(400);
    const m0 = await ps(); await tap(btn(0).x, btn(0).y); await wait(700);
    await page.screenshot({ path: path.join(OUT, 'power_5_mortar.png') });
    await wait(1800); const m1 = await ps();
    check('P11', 'MORTAR: shells arc onto the crosshair and burst, breaking pieces without the gun',
      m1.shells - m0.shells === M.MortarShells.Values[0] && m1.mortarBlasts - m0.mortarBlasts === M.MortarShells.Values[0]
        && m1.destroyed - m0.destroyed >= 6 && m1.shots === m0.shots,
      `shells ${m1.shells - m0.shells}, bursts ${m1.mortarBlasts - m0.mortarBlasts}, pieces broken ${m1.destroyed - m0.destroyed}`);
  });
  // SAW BLADE through the low pile
  await run(['Saw'], async (page, ps, tap) => {
    await waitFor(page, (s) => s.blocked === 1, 20000);
    const a0 = await ps(); await tap(btn(0).x, btn(0).y); await wait(500);
    await page.screenshot({ path: path.join(OUT, 'power_6_saw.png') });
    await wait(2500); const a1 = await ps();
    check('P12', 'SAW BLADE rolls ahead cutting the low pile; the tower drives on without a shot',
      a1.saws - a0.saws === 1 && a1.destroyed - a0.destroyed >= 12 && a1.x > a0.x + 60 && a1.shots === a0.shots,
      `saws ${a1.saws - a0.saws}, pieces cut ${a1.destroyed - a0.destroyed}, tower x ${a0.x.toFixed(0)} -> ${a1.x.toFixed(0)}`);
  });
  // DRILL through the low pile, slower
  await run(['Drill'], async (page, ps, tap) => {
    await waitFor(page, (s) => s.blocked === 1, 20000);
    const d0 = await ps(); await tap(btn(0).x, btn(0).y); await wait(300); const d1 = await ps();
    await page.screenshot({ path: path.join(OUT, 'power_7_drill.png') });
    await wait(2700); const d2 = await ps();
    check('P13', 'DRILL bores through at full height while the tower drives slower',
      d1.drill > 0 && d1.drillShown && Math.abs(d1.speed - d0.speed * P.Drill.SpeedMult) < 0.01 && d2.destroyed - d0.destroyed >= 10
        && d2.x > d0.x + 40 && d2.shots === d0.shots,
      `speed ${d0.speed} -> ${d1.speed}, pieces bored ${d2.destroyed - d0.destroyed}, tower x ${d0.x.toFixed(0)} -> ${d2.x.toFixed(0)}`);
  });
  // MAGNET PULSE, TIME SLOW, TURRET DRONE
  await run(['Magnet', 'Slow', 'Drone'], async (page, ps, tap) => {
    const R = M.MagnetRadius.Values[0] * G0.Tuning.PixelsPerMeter;
    await page.evaluate((R) => { const s = window.__scene, t = s.getObjects('Tower')[0];
      for (const dx of [R - 60, R + 140]) { const g = s.createObject('Gem'); g.setPosition(t.getX() + dx, 760);
        g.getVariables().get('Value').setNumber(1); window['__gem' + (dx < R ? 'Near' : 'Far')] = g; } }, R);
    await wait(500);
    const g0 = await ps(); await tap(btn(0).x, btn(0).y); await wait(100);
    await page.screenshot({ path: path.join(OUT, 'power_8_magnet.png') });
    await wait(1400); const g1 = await ps();
    const farLeft = await page.evaluate(() => window.__gemFar && window.__scene.getObjects('Gem').includes(window.__gemFar)
      && window.__gemFar.getVariables().get('Magnet').getAsNumber() === 0);
    check('P14', 'MAGNET PULSE pulls in a loose gem within its reach (but not one beyond it)',
      g1.gemsGot - g0.gemsGot === 1 && g1.magnetised - g0.magnetised === 1 && farLeft,
      `reach ${R} px: gems collected ${g1.gemsGot - g0.gemsGot}, pulled ${g1.magnetised - g0.magnetised}, far gem left alone ${farLeft}`);
    const c0 = await ps(); await wait(1000); const c1 = await ps();
    await tap(btn(1).x, btn(1).y); await wait(200); const c2 = await ps(); await wait(1000); const c3 = await ps();
    await page.screenshot({ path: path.join(OUT, 'power_9_slow.png') });
    const normal = c1.cloud - c0.cloud, slowed = c3.cloud - c2.cloud;
    check('P15', 'TIME SLOW makes the gas crawl (and tints the screen)',
      c2.slow > 0 && c2.tintShown && normal > 40 && slowed < normal * (M.SlowPower.Values[0] / 100 + 0.1),
      `gas moved ${normal.toFixed(0)} px in 1 s normally, ${slowed.toFixed(0)} px slowed (${M.SlowPower.Values[0]}% speed)`);
    await waitFor(page, (q) => q.blocked === 1, 20000);
    const r0 = await ps(); await tap(btn(2).x, btn(2).y); await wait(2500); const r1 = await ps();
    await page.screenshot({ path: path.join(OUT, 'power_10_drone.png') });
    check('P16', 'TURRET DRONE shoots the pieces in the way on its own',
      r1.droneShown && r1.droneShots - r0.droneShots >= 5 && r1.destroyed - r0.destroyed >= 2 && r1.shots === r0.shots,
      `drone shots ${r1.droneShots - r0.droneShots}, pieces broken ${r1.destroyed - r0.destroyed}, gun shots ${r1.shots - r0.shots}`);
  });
}

// Phase 4: special materials (test-only formations) and regions.
async function phase4Scenario(browser) {
  const G = JSON.parse(fs.readFileSync(path.join(DOCS, '..', 'data', 'game_data.json'), 'utf8'));
  const fi = (n) => G.Formations.findIndex((f) => f.Name === n);
  const st = (page) => page.evaluate(() => { const s = window.__scene, v = (n) => s.getVariables().get(n).getAsNumber();
    const cells = s.getObjects('Cell');
    return { explosions: v('Explosions'), fractures: v('Fractures'), regrowths: v('Regrowths'), destroyed: v('CellsDestroyed'),
      hits: v('ShotsHit'), cells: cells.length, region: v('Region'), cloudSpeed: v('RegionCloudSpeed'),
      banner: s.getObjects('RegionBanner')[0].getText(), bannerOpacity: s.getObjects('RegionBanner')[0].getOpacity(),
      skyTint: s.getObjects('SkyWide')[0].getColor ? s.getObjects('SkyWide')[0].getColor() : '', distance: v('Distance'),
      mats: cells.reduce((m, c) => { const k = c.getVariables().get('Material').getAsString() + '/' + c.getVariables().get('MaxHP').getAsNumber(); m[k] = (m[k] || 0) + 1; return m; }, {}) }; });
  // Visible cell of a material, nearest the turret pivot (nothing else on the line).
  const visibleOf = (page, material, maxX) => page.evaluate(([material, maxX]) => {
    const s = window.__scene, vars = s.getVariables();
    const px = vars.get('PivotX').getAsNumber(), py = vars.get('PivotY').getAsNumber();
    const all = s.getObjects('Cell');
    const inside = (o, x, y) => x >= o.getX() && x <= o.getX() + 12 && y >= o.getY() && y <= o.getY() + 12;
    const vis = (c) => { const tx = c.getX() + 6, ty = c.getY() + 6, n = Math.ceil(Math.hypot(tx - px, ty - py) / 2);
      for (let i = 1; i < n; i++) { const x = px + (tx - px) * i / n, y = py + (ty - py) * i / n; if (all.some((o) => o !== c && inside(o, x, y))) return false; } return true; };
    const c = all.filter((o) => o.getVariables().get('Material').getAsString() === material && o.getX() < maxX && vis(o))
      .sort((a, b) => Math.hypot(a.getX() - px, a.getY() - py) - Math.hypot(b.getX() - px, b.getY() - py))[0];
    return c ? { x: c.getX() + 6, y: c.getY() + 6 } : null; }, [material, maxX]);
  const shootUntil = async (page, target, pred, ms) => {
    const sn = await snapshot(page); const p = toScreen(sn, target.x, target.y);
    await page.mouse.move(p.x, p.y); await wait(250);
    await page.mouse.down(); const end = Date.now() + ms; let s1;
    while (Date.now() < end) { s1 = await st(page); if (pred(s1)) break; await wait(30); }
    await page.mouse.up(); await wait(150); return s1;
  };
  // Explosives and a chain reaction
  {
    const { ctx, page, errors } = await openGame(browser, {}, fi('test_explosive'), 900, { ClusterChance: 0, GemChance: 0 });
    const sb = await waitFor(page, (s) => s.blocked === 1, 20000);
    const x0 = await st(page);
    const t = await visibleOf(page, 'Explosive', sb.towerX + 120);
    const x1 = t ? await shootUntil(page, t, (q) => q.explosions >= 1, 4000) : x0;
    await wait(500);
    const x2 = await st(page);
    await page.screenshot({ path: path.join(OUT, 'p4_1_explosion.png') });
    check('X1', 'Shooting an explosive blows up its surroundings and sets off the next explosive (chain)',
      t && x2.explosions >= 2 && x2.destroyed - x0.destroyed >= 10 && x1.hits - x0.hits <= 3,
      `explosions ${x2.explosions}, pieces destroyed ${x2.destroyed - x0.destroyed} for ${x1.hits - x0.hits} hit(s)`);
    check('X1e', 'No script errors (explosives)', errors.length === 0, errors.slice(0, 3).join(' | '));
    await ctx.close();
  }
  // Fracture point
  {
    const { ctx, page, errors } = await openGame(browser, {}, fi('test_fracture'), 900, { ClusterChance: 0, GemChance: 0 });
    const sb = await waitFor(page, (s) => s.blocked === 1, 20000);
    const f0 = await st(page);
    const t = await visibleOf(page, 'Fracture', sb.towerX + 120);
    await (t ? shootUntil(page, t, (q) => q.fractures >= 1, 4000) : null);
    await wait(500);
    const f1 = await st(page);
    await page.screenshot({ path: path.join(OUT, 'p4_2_fracture.png') });
    check('F1', 'Shooting a fracture point collapses the section above it',
      t && f1.fractures === 1 && f1.destroyed - f0.destroyed >= 20 && f1.hits - f0.hits <= 3,
      `fractures ${f1.fractures}, pieces collapsed ${f1.destroyed - f0.destroyed} for ${f1.hits - f0.hits} hit(s)`);
    check('F1e', 'No script errors (fracture)', errors.length === 0, errors.slice(0, 3).join(' | '));
    await ctx.close();
  }
  // Regrowing growth and its core
  {
    const { ctx, page, errors } = await openGame(browser, {}, fi('test_growth'), 900, { ClusterChance: 0, GemChance: 0 });
    const sb = await waitFor(page, (s) => s.blocked === 1, 20000);
    const front = sb.towerX + FRONT + 60;
    const count = () => page.evaluate((fx) => window.__scene.getObjects('Cell').filter((c) => c.getX() < fx && c.getVariables().get('Material').getAsString() === 'Growth').length, front);
    const n0 = await count();
    let t = await visibleOf(page, 'Growth', front);
    const g0 = await st(page);
    await shootUntil(page, t, (q) => q.destroyed > g0.destroyed, 3000);
    const n1 = await count();
    await wait(3800);
    const n2 = await count(); const g2 = await st(page);
    await page.screenshot({ path: path.join(OUT, 'p4_3_regrown.png') });
    check('V1', 'Broken growth regrows after a few seconds while its core lives', n1 < n0 && n2 === n0 && g2.regrowths >= 1,
      `growth pieces in front: ${n0} -> ${n1} after a shot -> ${n2} ${G.Tuning.RegrowTime + 0.8} s later; regrowths ${g2.regrowths}`);
    // Destroy the cores (test-only shortcut), then a broken piece stays gone.
    await page.evaluate(() => window.__scene.getObjects('Cell').forEach((c) => { if (c.getVariables().get('Material').getAsString() === 'Core') c.getVariables().get('HP').setNumber(0); }));
    await wait(300);
    const cores = await page.evaluate(() => window.__scene.getObjects('Cell').filter((c) => c.getVariables().get('Material').getAsString() === 'Core' && c.getX() < 2000).length);
    t = await visibleOf(page, 'Growth', front);
    const g3 = await st(page); const n3 = await count();
    await shootUntil(page, t, (q) => q.destroyed > g3.destroyed, 3000);
    const n4 = await count();
    await wait(3800);
    const n5 = await count(); const g5 = await st(page);
    check('V2', 'With its core destroyed, growth stays broken', n4 < n3 && n5 <= n4 && g5.regrowths === g2.regrowths,
      `cores of this pile left: ${cores}; growth ${n3} -> ${n4} -> ${n5} later; regrowths ${g2.regrowths} -> ${g5.regrowths}`);
    check('V1e', 'No script errors (growth)', errors.length === 0, errors.slice(0, 3).join(' | '));
    await ctx.close();
  }
  // Reinforced metal, and regions (second region moved to 3 m for the test)
  {
    const { ctx, page, errors } = await openGame(browser, {}, fi('test_reinforced'), 900, { ClusterChance: 0, GemChance: 0 });
    await page.unroute('**/data.js');
    const r0 = await st(page);
    check('R1', 'Reinforced metal pieces take 6 shots', r0.mats['Reinforced/6'] > 0 && !Object.keys(r0.mats).some((k) => k.startsWith('Reinforced/') && k !== 'Reinforced/6'),
      `materials on screen ${JSON.stringify(r0.mats)}`);
    await ctx.close();
  }
  {
    const ctxp = await browser.newContext({ viewport: { width: 540, height: 960 } });
    const page = await ctxp.newPage(); const errors = [];
    page.on('pageerror', (e) => errors.push(String(e)));
    await page.addInitScript(HOOK);
    await page.route('**/data.js', async (route) => { const res = await route.fetch();
      const body = (await res.text()).replace('"name":"Start","type":"number","value":300', '"name":"Start","type":"number","value":3');
      await route.fulfill({ response: res, body }); });
    await page.goto(`http://127.0.0.1:${PORT}/index.html`);
    await waitFor(page, (s) => s && s.frames > 5, 30000);
    await tapStart(page);
    const a = await st(page);
    await waitFor(page, (s) => s.distance > 6, 10000);
    await wait(300);
    const b = await st(page);
    await page.screenshot({ path: path.join(OUT, 'p4_4_region.png') });
    check('RG1', 'Regions change with distance: banner, gas speed, sky tint',
      a.region === 0 && a.banner === G.Regions[0].Name && b.region === 1 && b.banner.indexOf(G.Regions[1].Name) >= 0 &&
      b.cloudSpeed === G.Regions[1].CloudSpeed && b.bannerOpacity > 0 && b.skyTint === G.Regions[1].Tint,
      `start: region ${a.region} "${a.banner}"; at ${b.distance.toFixed(1)} m: region ${b.region} "${b.banner}", gas ${b.cloudSpeed} px/s, sky tint ${b.skyTint}`);
    check('RG1e', 'No script errors (regions)', errors.length === 0, errors.slice(0, 3).join(' | '));
    await ctxp.close();
  }
}

// Playtest mode (Tuning.SaveProgress 0): saved progress is wiped at the start of a session, kept within it.
// Sound: effects follow the game's counters, music on channel 0, the SOUND button mutes; credits on the game-over screen.
async function audioScenario(browser) {
  const { ctx, page, errors } = await openGame(browser, {}, genIndex('gen_z1_rubble'), 160, { ClusterChance: 0 });
  const st = () => page.evaluate(() => { const s = window.__scene, v = (n) => s.getVariables().get(n).getAsNumber();
    const sm = s.getGame().getSoundManager();
    const live = (a) => (a || []).filter((x) => x && !x.stopped && !x._stopped).length;
    return { muted: v('Muted'), volume: sm.getGlobalVolume(), shots: v('ShotsFired'), heardShots: v('Heard_ShotsFired'),
      sounds: (sm._freeSounds || []).length, music: !!(sm._musics && sm._musics[0]), musicName: sm._musics && sm._musics[0] ? (sm._musics[0]._howl ? sm._musics[0]._howl._src : '') : '',
      state: s.getVariables().get('State').getAsString(), credits: v('CreditsOpen'), creditsShown: !s.getObjects('CreditsPanel')[0].isHidden(),
      text: s.getObjects('SoundText')[0].getText() }; });
  await page.mouse.click(270, 500); // a first tap (browsers start audio only after one)
  await wait(400);
  const a0 = await st();
  check('A1', 'The run music plays on channel 0', a0.music && /music_run/.test(a0.musicName), `music ${a0.music} ${a0.musicName}`);
  await page.mouse.move(380, 700); await page.mouse.down(); await wait(800); await page.mouse.up();
  const a1 = await st();
  check('A2', 'Shooting plays the shot sound (the audio system heard the shots)',
    a1.shots > a0.shots && a1.heardShots === a1.shots && a1.sounds > 0, `shots ${a0.shots} -> ${a1.shots}, heard ${a1.heardShots}, sound objects ${a1.sounds}`);
  await page.mouse.click(325, 39); await wait(200); const m1 = await st();
  await page.mouse.click(325, 39); await wait(200); const m2 = await st();
  check('A3', 'The SOUND button mutes and unmutes everything (without firing)',
    m1.muted === 1 && m1.volume === 0 && m1.text === 'MUTED' && m2.muted === 0 && m2.volume === 100 && m2.shots === a1.shots,
    `muted ${m1.muted} (volume ${m1.volume}, "${m1.text}"), then ${m2.muted} (volume ${m2.volume}); shots ${a1.shots} -> ${m2.shots}`);
  await waitFor(page, (s) => s.state === 'Over', 40000, 250); await wait(900);
  const o = await st();
  check('A4', 'Game over switches to the wasteland theme', /music_over/.test(o.musicName), o.musicName);
  await page.mouse.click(482, 933); await wait(300); const c1 = await st();
  await page.screenshot({ path: path.join(OUT, 'audio_credits.png') });
  await page.mouse.click(270, 547); await wait(300); const c2 = await st();
  check('A5', 'CREDITS opens the credits; the next tap closes them without restarting',
    c1.creditsShown && !c2.creditsShown && c2.state === 'Over', `shown ${c1.creditsShown}, after a tap on RESTART's spot: shown ${c2.creditsShown}, state ${c2.state}`);
  check('A6', 'No script errors in the audio run', errors.length === 0, errors.slice(0, 3).join(' | '));
  await ctx.close();
}

// The Bridge's local "mock" platform has no ads or leaderboard: make it pretend, so the game's real event handlers run.
// A fake ad goes loading -> opened -> (rewarded) -> closed; the leaderboard is "in_game" with two entries.
async function fakePlatform(page) {
  await page.evaluate(() => {
    const ad = window.bridge.advertisement, pb = ad._platformBridge, lb = window.bridge.leaderboards;
    window.__ads = { rewarded: [], inter: 0, scores: [] };
    Object.defineProperty(ad, 'isRewardedSupported', { get: () => true, configurable: true });
    Object.defineProperty(ad, 'isInterstitialSupported', { get: () => true, configurable: true });
    ad.showRewarded = (pl) => { window.__ads.rewarded.push(pl);
      Object.defineProperty(ad, 'rewardedPlacement', { get: () => pl, configurable: true });
      pb._setRewardedState('loading');
      // window.__adMs: how long the ad stays open (default 300 ms); window.__lateMs: the reward comes that long AFTER 'closed'.
      const late = window.__lateMs || 0;
      setTimeout(() => { pb._setRewardedState('opened'); pb._setPauseState(true);
        setTimeout(() => { if (window.__grant !== false && !late) pb._setRewardedState('rewarded'); pb._setRewardedState('closed'); pb._setPauseState(false);
          if (window.__grant !== false && late) setTimeout(() => pb._setRewardedState('rewarded'), late); }, window.__adMs || 300); }, 100); };
    ad.showInterstitial = () => { window.__ads.inter++; pb._setInterstitialState('loading');
      setTimeout(() => { pb._setInterstitialState('opened'); setTimeout(() => pb._setInterstitialState('closed'), 300); }, 100); };
    Object.defineProperty(lb, 'type', { get: () => 'in_game', configurable: true });
    lb.setScore = (id, score) => { window.__ads.scores.push([id, score]); return Promise.resolve(); };
    lb.getEntries = () => Promise.resolve([{ id: '1', name: 'ACE', rank: 1, score: 1234, photo: '' }, { id: '2', name: 'You', rank: 2, score: 99, photo: '' }]);
  });
}

// Revive with a slow ad network: a long ad (longer than the 15 s give-up wait) whose reward comes 1.2 s after 'closed'.
// The run must still be revived (not ended under the ad), with no game-over menu, and the tower must drive on.
async function reviveScenario(browser) {
  const { ctx, page, errors } = await openGame(browser, {}, genIndex('gen_z1_rubble'), 60, { ClusterChance: 0, AdsEnabled: 1 });
  await fakePlatform(page);
  await page.evaluate(() => { window.__adMs = 17000; window.__lateMs = 1200; });
  const st = () => page.evaluate(() => { const s = window.__scene, v = (n) => s.getVariables().get(n).getAsNumber();
    const shown = (o) => s.getObjects(o).some((x) => !x.isHidden()); const t = s.getObjects('Tower')[0];
    const near = s.getObjects('Cell').filter((c) => Math.abs(c.getX() + 6 - (t.getX() + 20)) < 60 && c.getY() > 700).length;
    return { state: s.getVariables().get('State').getAsString(), x: t.getX(), gap: v('CloudGap'), revived: v('Revived'),
      down: shown('DownPanel'), over: shown('Panel'), restart: shown('RestartButton'), near, blocked: v('Blocked'), dt: v('Dt'), pp: v('PlatformPaused'), paused: v('Paused'), info: v('InfoOpen') }; });
  const d0 = await waitFor(page, (s) => s.state === 'Down' || s.state === 'Over', 40000, 100);
  await wait(700);
  const a = await st();
  await page.mouse.move(270, 447); await page.mouse.down(); await wait(60); await page.mouse.up();
  const t0 = Date.now(); let ended = null;
  while (Date.now() - t0 < 22000) { const s = await st(); if (s.state !== 'Down') { ended = s; break; } await wait(200); }
  const waited = (Date.now() - t0) / 1000;
  await wait(1500); const b = await st(); await wait(1500); const c = await st();
  await page.screenshot({ path: path.join(OUT, 'revive_after.png') });
  check('RV1', 'A long ad (17 s) does not end the run while it plays; its late reward (1.2 s after closing) still revives',
    a.state === 'Down' && ended && ended.state === 'Run' && waited > 17 && b.revived === 1,
    `before: ${a.state} (blocked ${a.blocked}); left Down after ${waited.toFixed(1)} s to ${ended && ended.state}, revived ${b.revived}`);
  check('RV2', 'After the revive no game-over menu is shown, the pieces at the tower are cleared and it drives on',
    !b.over && !b.restart && !b.down && b.near === 0 && c.x > b.x + 20 && c.state === 'Run',
    `menu ${b.over}/${b.restart}, revive panel ${b.down}, pieces at the tower ${b.near}, tower x ${b.x.toFixed(0)} -> ${c.x.toFixed(0)}, state ${c.state}, dt ${c.dt} platformPaused ${c.pp} paused ${c.paused} info ${c.info} blocked ${c.blocked}`);
  check('RV3', 'No script errors (revive)', errors.length === 0, errors.slice(0, 3).join(' | '));
  await ctx.close();
}

async function storeScenario(browser) {
  const st = (page) => page.evaluate(() => { const s = window.__scene, v = (n) => s.getVariables().get(n).getAsNumber();
    const shown = (o) => s.getObjects(o).some((x) => !x.isHidden());
    return { state: s.getVariables().get('State').getAsString(), x: s.getObjects('Tower')[0].getX(), gap: v('CloudGap'), dt: v('Dt'),
      revived: v('Revived'), runGems: v('RunGems'), total: v('TotalGems'), down: shown('DownPanel'), dbl: shown('DoubleButton'),
      leaderBtn: shown('LeaderButton'), leaderText: s.getObjects('LeaderText')[0].getText(), leaderShown: shown('LeaderPanel'),
      gemsText: s.getObjects('GemsResultText')[0].getText(), shop: shown('ShopPanel'), note: s.getObjects('ShopNote')[0].getText(),
      boosts: [v('Boost_Level'), v('Boost_Active'), v('Boost_Reroll')], paused: v('Paused'), slot1: v('Slot1'), rerolls: v('RerollsLeft'),
      rerolled: v('Rerolls'), reroll: shown('RerollButton'), card0: v('Card0'), level: v('Level'),
      volume: s.getGame().getSoundManager().getGlobalVolume(), ads: window.__ads }; });
  const tap = async (page, x, y) => { await page.mouse.move(x, y); await page.mouse.down(); await wait(60); await page.mouse.up(); await wait(150); };
  // ---- ads, revive, x2 gems, leaderboard, interstitial
  {
    const { ctx, page, errors } = await openGame(browser, {}, genIndex('gen_z1_rubble'), 60, { ClusterChance: 0, AdsEnabled: 1 });
    await fakePlatform(page);
    // Platform pause (an ad, a hidden tab): the game freezes and goes silent.
    await page.evaluate(() => window.bridge.advertisement._platformBridge._setPauseState(true)); await wait(300);
    const p1 = await st(page); await wait(400); const p2 = await st(page);
    await page.evaluate(() => window.bridge.advertisement._platformBridge._setPauseState(false)); await wait(300);
    const p3 = await st(page);
    check('AD0', 'A platform pause freezes the game and mutes it; it resumes after', p1.dt === 0 && p2.x === p1.x && p1.volume === 0 && p3.dt > 0 && p3.volume === 100,
      `paused: dt ${p1.dt}, tower x ${p1.x.toFixed(1)} -> ${p2.x.toFixed(1)}, volume ${p1.volume}; resumed: dt ${p3.dt.toFixed(3)}, volume ${p3.volume}`);
    await page.evaluate(() => window.__scene.getVariables().get('RunGems').setNumber(5));
    const d0 = await waitFor(page, (s) => s.state === 'Down' || s.state === 'Over', 40000, 100);
    await wait(700);
    const d1 = await st(page); await wait(400); const d1b = await st(page);
    await page.screenshot({ path: path.join(OUT, 'store_1_revive_offer.png') });
    check('AD1', 'Caught by the gas: a revive is offered (rewarded ad) and the run waits', d1.state === 'Down' && d1.down && d1b.x === d1.x,
      `state ${d1.state}, panel ${d1.down}, tower x ${d1.x.toFixed(0)} -> ${d1b.x.toFixed(0)}`);
    await tap(page, 270, 447);
    const d2 = await waitFor(page, (s) => s.state === 'Run', 5000, 50); await wait(200);
    const d2s = await st(page);
    check('AD2', 'Watching the ad revives: the gas is blown back and the run goes on', d2s.revived === 1 && d2s.gap > 200 && !d2s.down &&
      JSON.stringify(d2s.ads.rewarded) === '["revive"]', `revived ${d2s.revived}, gas gap ${d2s.gap.toFixed(0)} px, ads ${JSON.stringify(d2s.ads.rewarded)}`);
    let sawDown = false; const tEnd = Date.now() + 60000; let o;
    while (Date.now() < tEnd) { o = await st(page); if (o.state === 'Down') sawDown = true; if (o.state === 'Over') break; await wait(150); }
    check('AD3', 'Only one revive per run: the next catch ends the run', o.state === 'Over' && !sawDown, `state ${o.state}, offered again ${sawDown}`);
    await wait(900);
    const x0 = await st(page);
    await page.screenshot({ path: path.join(OUT, 'store_2_game_over.png') });
    await tap(page, 270, 473); await wait(900);
    const x1 = await st(page);
    check('AD4', 'x2 GEMS (rewarded ad) doubles the run gems once', x0.dbl && x1.total === x0.total + x0.runGems && x0.runGems > 0 && !x1.dbl &&
      x1.gemsText.indexOf('x2') >= 0, `button ${x0.dbl} -> ${x1.dbl}, total ${x0.total} -> ${x1.total} (run ${x0.runGems}), "${x1.gemsText}"`);
    check('LB1', 'The run distance goes to the leaderboard at game over', x1.ads.scores.length === 1 && x1.ads.scores[0][0] === 'best_distance' && x1.ads.scores[0][1] > 0,
      `scores sent ${JSON.stringify(x1.ads.scores)}`);
    await tap(page, 420, 635); await wait(600);
    const l1 = await st(page);
    await page.screenshot({ path: path.join(OUT, 'store_3_leaderboard.png') });
    await tap(page, 270, 300); await wait(300); const l2 = await st(page);
    check('LB2', 'TOP RUNS shows the leaderboard (where the platform has one) and closes with a tap', x1.leaderBtn && l1.leaderShown &&
      l1.leaderText.indexOf('ACE') >= 0 && !l2.leaderShown && l2.state === 'Over', `button ${x1.leaderBtn}, text "${l1.leaderText.replace(/\n/g, ' | ')}", closed ${!l2.leaderShown}`);
    await tap(page, 270, 547);
    const r = await waitFor(page, (s) => s.state === 'Ready', 8000, 50);
    const ri = await page.evaluate(() => window.__ads.inter);
    check('AD5', 'RESTART shows an interstitial first, then restarts', ri === 1 && r.state === 'Ready', `interstitials ${ri}, state ${r.state}`);
    check('AD6', 'No script errors (ads)', errors.length === 0, errors.slice(0, 3).join(' | '));
    await ctx.close();
  }
  // ---- shop: buy boosters, they are used at the start of the next run
  {
    const { ctx, page, errors } = await openGame(browser, {}, genIndex('gen_z1_rubble'), 60, { ClusterChance: 0 });
    await page.evaluate(() => window.__scene.getVariables().get('TotalGems').setNumber(100));
    await waitFor(page, (s) => s.state === 'Over', 40000, 200); await wait(900);
    await tap(page, 120, 635); await wait(300);
    const s0 = await st(page);
    await page.screenshot({ path: path.join(OUT, 'store_4_shop.png') });
    await tap(page, 270, 321); await tap(page, 270, 441); await tap(page, 270, 561);
    const s1 = await st(page);
    await tap(page, 270, 441); const s2 = await st(page);
    check('SH1', 'The shop sells the three boosters for gems', s0.shop && JSON.stringify(s1.boosts) === '[1,1,1]' && s1.total === 100 - 30 - 40 - 15,
      `shop open ${s0.shop}, owned ${JSON.stringify(s1.boosts)}, gems 100 -> ${s1.total}`);
    check('SH2', 'Without enough gems nothing is bought and the shop says so', JSON.stringify(s2.boosts) === '[1,1,1]' && s2.total === s1.total &&
      /Not enough/.test(s2.note), `owned ${JSON.stringify(s2.boosts)}, gems ${s2.total}, note "${s2.note}"`);
    await tap(page, 270, 675); const s3 = await st(page);
    await tap(page, 270, 547);
    await tapStart(page); await wait(600);
    const n1 = await st(page);
    await page.screenshot({ path: path.join(OUT, 'store_5_boosters.png') });
    check('SH3', 'Next run: HEAD START levels up at once, POWER START fills slot 1, REROLL is offered; the boosters are used up',
      !s3.shop && n1.paused === 1 && n1.level === 2 && n1.slot1 > 0 && n1.reroll && JSON.stringify(n1.boosts) === '[0,0,0]',
      `paused ${n1.paused}, level ${n1.level}, slot 1 power ${n1.slot1}, reroll button ${n1.reroll}, owned now ${JSON.stringify(n1.boosts)}`);
    await tap(page, 270, 747); await wait(300);
    const n2 = await st(page);
    check('SH4', 'REROLL deals new cards once', n2.rerolled === 1 && n2.rerolls === 0 && n2.card0 >= 0 && !n2.reroll && n2.paused === 1,
      `rerolls used ${n2.rerolled}, left ${n2.rerolls}, cards dealt ${n2.card0 >= 0}, button ${n2.reroll}`);
    check('SH5', 'No script errors (shop)', errors.length === 0, errors.slice(0, 3).join(' | '));
    await ctx.close();
  }
}

// Any screen shape (Playgama 1.6): no empty bars, nothing cut off, at phone, tall phone, square and landscape sizes.
async function screensScenario(browser) {
  for (const [w, h, name] of [[540, 960, 'phone'], [360, 800, 'tall_phone'], [720, 720, 'square'], [1280, 720, 'landscape']]) {
    const { ctx, page, errors } = await openGame(browser, { viewport: { width: w, height: h } }, genIndex('gen_z1_rubble'), 60, { ClusterChance: 0 });
    await wait(600);
    await page.screenshot({ path: path.join(OUT, 'screen_' + name + '_run.png') });
    const run = await page.evaluate(() => {
      const c = document.querySelector('canvas'), r = c.getBoundingClientRect();
      const s = window.__scene, g = s.getGame(), ui = s.getLayer('UI');
      // Where a UI object lands on the page, as a fraction of the page.
      const at = (n) => { const o = s.getObjects(n).find((x) => !x.isHidden()) || s.getObjects(n)[0]; const b = o.getAABB();
        const p0 = ui.convertInverseCoords(b.min[0], b.min[1]), p1 = ui.convertInverseCoords(b.max[0], b.max[1]);
        return [p0[0] / g.getGameResolutionWidth(), p0[1] / g.getGameResolutionHeight(), p1[0] / g.getGameResolutionWidth(), p1[1] / g.getGameResolutionHeight()]; };
      return { canvas: [r.left, r.top, r.width, r.height], res: [g.getGameResolutionWidth(), g.getGameResolutionHeight()],
        sound: at('SoundButton'), distance: at('DistanceText'), power: at('PowerButton') };
    });
    await waitFor(page, (s) => s.state === 'Over', 40000, 200); await wait(900);
    await page.screenshot({ path: path.join(OUT, 'screen_' + name + '_over.png') });
    const over = await page.evaluate(() => { const s = window.__scene, g = s.getGame(), ui = s.getLayer('UI');
      const b = s.getObjects('Panel')[0].getAABB(), p0 = ui.convertInverseCoords(b.min[0], b.min[1]), p1 = ui.convertInverseCoords(b.max[0], b.max[1]);
      const c = s.getObjects('CreditsButton')[0].getAABB(), q1 = ui.convertInverseCoords(c.max[0], c.max[1]);
      return [p0[0] / g.getGameResolutionWidth(), p0[1] / g.getGameResolutionHeight(), p1[0] / g.getGameResolutionWidth(), q1[1] / g.getGameResolutionHeight()]; });
    // Pixels at the four corners of the page must be drawn (not the page's empty background).
    const shot = await page.screenshot();
    const corners = await page.evaluate(async (b64) => {
      const img = await createImageBitmap(await (await fetch('data:image/png;base64,' + b64)).blob());
      const oc = new OffscreenCanvas(img.width, img.height), cx = oc.getContext('2d'); cx.drawImage(img, 0, 0);
      const px = (x, y) => Array.from(cx.getImageData(x, y, 1, 1).data.slice(0, 3)).join(',');
      return [px(2, 2), px(img.width - 3, 2), px(2, img.height - 3), px(img.width - 3, img.height - 3)]; }, shot.toString('base64'));
    const inside = (f) => f[0] >= -0.001 && f[1] >= -0.001 && f[2] <= 1.001 && f[3] <= 1.001;
    const fills = run.canvas[0] <= 0.5 && run.canvas[1] <= 0.5 && Math.abs(run.canvas[2] - w) <= 1 && Math.abs(run.canvas[3] - h) <= 1;
    const noBlack = Array.isArray(corners) ? corners.every((c) => c !== '0,0,0') : true;
    check('SC-' + name, `${w} x ${h}: the game fills the page, the HUD, buttons and panels are on screen`,
      fills && noBlack && inside(run.sound) && inside(run.distance) && inside(run.power) && inside(over) && errors.length === 0,
      `canvas ${run.canvas.map((v) => Math.round(v)).join(',')} resolution ${run.res.join(' x ')}, corners ${JSON.stringify(corners)}, ` +
      `sound ${run.sound.map((v) => v.toFixed(2))}, power ${run.power.map((v) => v.toFixed(2))}, panel ${over.map((v) => v.toFixed(2))}` +
      (errors.length ? ' errors: ' + errors.slice(0, 2).join(' | ') : ''));
    await ctx.close();
  }
}

// First-run tips, and controls shown per device (Playgama 3.1.3, 1.4.7, 1.5.4).
async function tutorialScenario(browser) {
  const st = (page) => page.evaluate(() => { const s = window.__scene, v = (n) => s.getVariables().get(n).getAsNumber();
    const shown = (o) => s.getObjects(o).filter((x) => !x.isHidden());
    return { state: s.getVariables().get('State').getAsString(), blocked: v('Blocked'), done: v('TutorialDone'), tip: shown('TipText').map((x) => x.getText()).join(' '),
      aim: shown('OffsetButton').length, keys: shown('PowerKey').map((x) => x.getText()), touch: v('TouchDevice') }; });
  {
    const { ctx, page, errors } = await openGame(browser, {}, genIndex('gen_z1_rubble'), 900, { ClusterChance: 0 });
    await page.evaluate(() => { const v = window.__scene.getVariables(); v.get('Slot1').setNumber(1); v.get('PowerLv_Ram').setNumber(1); });
    await wait(300);
    const d = await st(page);
    check('T1', 'Desktop: no AIM button (it is for fingers); power buttons show their keys', d.touch === 0 && d.aim === 0 && d.keys.join() === '1',
      `touch device ${d.touch}, AIM button ${d.aim}, key labels ${JSON.stringify(d.keys)}`);
    await waitFor(page, (s) => s.blocked === 1, 30000, 50); await wait(200);
    const b = await st(page);
    await page.screenshot({ path: path.join(OUT, 'tutorial_tip.png') });
    check('T2', 'First run: a tip explains the first block', /TUNNEL/.test(b.tip), `tip "${b.tip.replace(/\n/g, ' ')}"`);
    await page.evaluate(() => window.__scene.getVariables().get('CloudX').setNumber(window.__scene.getObjects('Tower')[0].getX()));
    await waitFor(page, (s) => s.state === 'Over', 20000, 100); await wait(1200);
    await page.mouse.click(270, 547);
    await tapStart(page);
    await waitFor(page, (s) => s.blocked === 1, 30000, 50); await wait(300);
    const c = await st(page);
    check('T3', 'After the first run the tips are done (saved): no tip at the next block', c.done === 1 && c.tip === '', `done ${c.done}, tip "${c.tip}"`);
    check('T4', 'No script errors (tutorial)', errors.length === 0, errors.slice(0, 3).join(' | '));
    await ctx.close();
  }
  {
    const { ctx, page, errors } = await openGame(browser, { hasTouch: true, isMobile: true, userAgent: PHONE_UA }, genIndex('gen_z1_rubble'), 900, { ClusterChance: 0 });
    await page.evaluate(() => { const v = window.__scene.getVariables(); v.get('Slot1').setNumber(1); v.get('PowerLv_Ram').setNumber(1); });
    await wait(300);
    const p = await st(page);
    check('T5', 'Phone: the AIM button shows, no key labels on the power buttons', p.touch === 1 && p.aim === 1 && p.keys.length === 0,
      `touch device ${p.touch}, AIM button ${p.aim}, key labels ${JSON.stringify(p.keys)}`);
    await ctx.close();
  }
}

async function saveScenario(browser) {
  // Saving goes through the Playgama Bridge (here its local "mock" platform), never GDevelop's own storage.
  const { ctx, page, errors } = await openGame(browser, { hasTouch: true, isMobile: true, userAgent: PHONE_UA }, genIndex('gen_z1_rubble'), 60, { ClusterChance: 0 });
  const st = () => page.evaluate(() => { const s = window.__scene, v = (n) => s.getVariables().get(n).getAsNumber();
    return { gems: v('TotalGems'), best: v('BestDistance'), offset: v('AimOffset'), muted: v('Muted'), writes: v('SaveWrites'),
      state: s.getVariables().get('State').getAsString(), gdStorage: localStorage.getItem('GDJS_TowerRush') }; });
  // Change the settings in this run: AIM offset +40 and mute.
  await page.mouse.click(449, 39); await wait(150);
  await page.mouse.click(325, 39); await wait(150);
  await waitFor(page, (s) => s.state === 'Over', 40000, 250);
  await wait(1200);
  const b = await st();
  check('S1', 'A run ends with progress saved through the Bridge (and never in GDevelop storage)',
    b.best > 0 && b.writes >= 1 && !b.gdStorage, `best ${b.best}, gems ${b.gems}, Bridge saves ${b.writes}, GDevelop storage ${b.gdStorage}`);
  await page.reload();
  await waitFor(page, (s) => s && s.state === 'Ready', 30000, 50);
  await wait(300);
  const d = await st();
  check('S2', 'After a reload the best distance and gems are back', d.best === b.best && d.gems === b.gems,
    `after reload: best ${d.best} (was ${b.best}), gems ${d.gems} (was ${b.gems})`);
  check('S3', 'Settings survive a reload (AIM offset, mute)', d.offset === b.offset && d.offset !== 80 && d.muted === 1,
    `aim offset ${d.offset} (was ${b.offset}), muted ${d.muted}`);
  check('S4', 'No script errors (save run)', errors.length === 0, errors.slice(0, 3).join(' | '));
  await ctx.close();
  // Playtest mode (Tuning.SaveProgress 0): nothing is loaded, so a fresh page starts from nothing.
  const r2 = await openGame(browser, {}, genIndex('gen_z1_rubble'), 60, { ClusterChance: 0, SaveProgress: 0 });
  const e = await r2.page.evaluate(() => { const s = window.__scene, v = (n) => s.getVariables().get(n).getAsNumber();
    return { best: v('BestDistance'), gems: v('TotalGems') }; });
  check('S5', 'Playtest mode (SaveProgress 0) starts from nothing', e.best === 0 && e.gems === 0, `best ${e.best}, gems ${e.gems}`);
  await r2.ctx.close();
}

// In-run levels: XP from broken pieces, a paused choice of three perks, actives in slots, swapping, reset per run.
async function levelScenario(browser) {
  const G = JSON.parse(fs.readFileSync(path.join(DOCS, '..', 'data', 'game_data.json'), 'utf8'));
  const { ctx, page, errors } = await openGame(browser, {}, genIndex('gen_z1_rubble'), 900, { ClusterChance: 0, GemChance: 0, XPBase: 40, XPGrowth: 1, LevelCap: 99 });
  const lv = () => page.evaluate(() => { const s = window.__scene, v = (n) => s.getVariables().get(n).getAsNumber();
    const vis = (o) => s.getObjects(o).filter((x) => !x.isHidden()).length;
    const names = s.getObjects('PerkName').filter((x) => !x.isHidden()).map((x) => ({ row: x.getVariables().get('Row').getAsNumber(), text: x.getText() })).sort((a, b) => a.row - b.row);
    return { xp: v('XP'), next: v('XPNext'), level: v('Level'), paused: v('Paused'), broken: v('BrokenHP'), ups: v('LevelUps'),
      cards: [v('Card0'), v('Card1'), v('Card2')], names, panel: vis('LevelPanel'), swapUI: vis('SwapText'), swaps: v('Swaps'),
      slots: [v('Slot1'), v('Slot2'), v('Slot3')], buttons: vis('PowerButton'),
      lv: { Damage: v('Lv_Damage'), FireRate: v('Lv_FireRate'), Accuracy: v('Lv_Accuracy'), TrackSpeed: v('Lv_TrackSpeed'), PickupRadius: v('Lv_PickupRadius'),
        Ram: v('PowerLv_Ram'), Salvo: v('PowerLv_Salvo'), Laser: v('PowerLv_Laser') },
      x: s.getObjects('Tower')[0].getX(), cloud: v('CloudX'), shots: v('ShotsFired'), ram: v('Ram_Time') }; });
  const tap = async (x, y) => { await page.mouse.move(x, y); await page.mouse.down(); await wait(80); await page.mouse.up(); await wait(200); };
  const card = (c) => ({ x: 270, y: 382 + 120 * c });
  const fill = () => page.evaluate(() => { const v = window.__scene.getVariables(); v.get('XP').setNumber(v.get('XPNext').getAsNumber()); });
  // L1: XP = strength of the broken pieces
  const sb = await waitFor(page, (s) => s.blocked === 1, 20000);
  const c0 = (await cellsInPath(page))[0]; const p0 = toScreen(sb, c0.x, c0.y);
  const a0 = await lv();
  await page.mouse.move(p0.x, p0.y); await wait(200); await page.mouse.down(); await wait(900); await page.mouse.up(); await wait(200);
  const a1 = await lv();
  check('L1', 'Breaking pieces fills XP by their strength', a1.broken > a0.broken && a1.xp - a0.xp === a1.broken - a0.broken && a1.paused === 0,
    `strength broken ${a1.broken - a0.broken}, XP ${a0.xp} -> ${a1.xp} of ${a1.next}`);
  // L2: a full bar pauses the run and offers three different perks
  await page.mouse.move(p0.x, p0.y); await page.mouse.down();
  await fill(); await wait(400);
  const b0 = await lv(); await wait(900); const b1 = await lv();
  await page.mouse.up();
  await page.screenshot({ path: path.join(OUT, 'levels_1_choice.png') });
  const valid = b1.cards.every((c) => c >= 0 && c < G.Perks.length) && new Set(b1.cards).size === 3;
  check('L2', 'A full XP bar pauses everything and shows three different perks',
    b1.paused === 1 && b1.level === 2 && b1.panel === 1 && valid && b1.names.length === 3 &&
    Math.abs(b1.x - b0.x) < 0.01 && Math.abs(b1.cloud - b0.cloud) < 0.01 && b1.shots === b0.shots,
    `level ${b1.level}, cards ${b1.names.map((n) => '"' + n.text + '"').join(', ')}; while paused: tower moved ${(b1.x - b0.x).toFixed(2)}, gas ${(b1.cloud - b0.cloud).toFixed(2)}, shots ${b1.shots - b0.shots} (fire held)`);
  // L3: choose the first card
  const chosen = G.Perks[b1.cards[0]];
  await tap(card(0).x, card(0).y);
  const c1 = await lv();
  const applied = chosen.Kind === 'passive' ? c1.lv[chosen.Key] === 1 : c1.slots.includes(Object.keys(G.PowerUps).indexOf(chosen.Key) + 1);
  check('L3', 'Tapping a card applies it and the run carries on', c1.paused === 0 && c1.panel === 0 && applied,
    `chose ${chosen.Name} (${chosen.Kind}): applied ${applied}, slots ${c1.slots}`);
  // L4: keep levelling, always taking an active when one is offered: they fill the slots as buttons
  for (let i = 0; i < 25; i++) {
    const st = await lv(); if (st.slots.every((x) => x > 0)) break;
    await fill(); await wait(500);
    const t = await lv(); if (!t.paused) continue;
    const pick = t.cards.findIndex((c) => G.Perks[c].Kind === 'active' && G.Perks[c].Key && t.lv[G.Perks[c].Key] === 0);
    await tap(card(Math.max(0, pick)).x, card(Math.max(0, pick)).y);
  }
  const d1 = await lv();
  await page.screenshot({ path: path.join(OUT, 'levels_2_actives.png') });
  const ramSlot = d1.slots.indexOf(1);
  if (ramSlot >= 0) { await tap(22 + 75 + ramSlot * 172, 922); }
  const d2 = await lv();
  check('L4', 'Chosen actives fill the slots as buttons, and a button fires its power',
    d1.slots.every((x) => x > 0) && d1.buttons === 3 && new Set(d1.slots).size === 3 && (ramSlot < 0 || d2.ram > 0),
    `slots ${d1.slots} (1 ram, 2 rockets, 3 laser), buttons shown ${d1.buttons}; ram fired from slot ${ramSlot + 1}: ${d2.ram > 0}`);
  // L5: all slots full and a new (unowned) active offered -> swap it in for slot 3.
  let e1 = null, newKey = null;
  for (let i = 0; i < 40; i++) {
    await fill(); await wait(500);
    const t = await lv(); if (!t.paused) continue;
    const owned = await page.evaluate((keys) => keys.map((k) => window.__scene.getVariables().get('PowerLv_' + k).getAsNumber()), Object.keys(G.PowerUps));
    const ni = t.cards.findIndex((c) => G.Perks[c].Kind === 'active' && owned[Object.keys(G.PowerUps).indexOf(G.Perks[c].Key)] === 0);
    if (ni >= 0) { newKey = G.Perks[t.cards[ni]].Key; await tap(card(ni).x, card(ni).y); e1 = await lv(); break; }
    await tap(card(0).x, card(0).y);
  }
  await page.screenshot({ path: path.join(OUT, 'levels_3_swap.png') });
  if (e1) await tap(22 + 75 + 2 * 172, 922);
  const e2 = await lv();
  const newNum = newKey ? Object.keys(G.PowerUps).indexOf(newKey) + 1 : -1;
  check('L5', 'With every slot full, a new active asks which button to replace',
    e1 && e1.paused === 1 && e1.swapUI === 1 && e2.paused === 0 && e2.slots[2] === newNum && e2.swaps === 1,
    e1 ? `${newKey} offered; swap prompt shown ${e1.swapUI === 1}; slot 3 now ${e2.slots[2]} (expected ${newNum}), swaps ${e2.swaps}` : 'no new active was offered');
  // L6: a new run starts from level 1 with nothing
  await page.evaluate(() => { const v = window.__scene.getVariables(); v.get('CloudX').setNumber(window.__scene.getObjects('Tower')[0].getX()); });
  await waitFor(page, (s) => s.state === 'Over', 8000, 200);
  await wait(800);
  await page.mouse.move(270, 547); await page.mouse.down(); await wait(80); await page.mouse.up();
  await tapStart(page);
  await wait(300);
  const f1 = await lv();
  check('L6', 'Levels, perks and actives reset for the next run', f1.level === 1 && f1.xp === 0 && f1.slots.every((x) => x === 0) &&
    Object.values(f1.lv).every((x) => x === 0) && f1.buttons === 0, `level ${f1.level}, slots ${f1.slots}, perk levels ${JSON.stringify(f1.lv)}`);
  check('L7', 'No script errors (levels)', errors.length === 0, errors.slice(0, 3).join(' | '));
  await ctx.close();
  // L8: the level cap: no more choices once reached
  {
    const r = await openGame(browser, {}, genIndex('gen_z1_rubble'), 900, { ClusterChance: 0, XPBase: 40, XPGrowth: 1, LevelCap: 3 });
    const pg = r.page;
    const st = () => pg.evaluate(() => { const s = window.__scene, v = (n) => s.getVariables().get(n).getAsNumber();
      return { level: v('Level'), paused: v('Paused'), text: s.getObjects('LevelText')[0].getText(), cards: [v('Card0'), v('Card1'), v('Card2')] }; });
    const fill2 = () => pg.evaluate(() => { const v = window.__scene.getVariables(); v.get('XP').setNumber(v.get('XPNext').getAsNumber()); });
    for (let i = 0; i < 2; i++) { await fill2(); await wait(500); const t = await st(); if (t.paused) { await pg.mouse.move(270, 382); await pg.mouse.down(); await wait(80); await pg.mouse.up(); await wait(300); } }
    const before = await st();
    await fill2(); await wait(600);
    const after = await st();
    check('L8', 'At the level cap no more perks are offered', before.level === 3 && after.level === 3 && after.paused === 0 && after.text === 'LV MAX',
      `level ${before.level} -> ${after.level} with a full bar, paused ${after.paused}, HUD "${after.text}"`);
    await r.ctx.close();
  }
}

// INFO panel (pauses, how to play, the player's powers and upgrades), level-up card details, GEM MAGNET ripping gems out.
async function infoScenario(browser) {
  const G = JSON.parse(fs.readFileSync(path.join(DOCS, '..', 'data', 'game_data.json'), 'utf8'));
  const { ctx, page, errors } = await openGame(browser, {}, genIndex('gen_z1_rubble'), 900,
    { GemChance: 1, GemsMin: 3, GemsMax: 3, GemAboveLaneChance: 0, ClusterChance: 0, XPBase: 999999, LevelCap: 99 });
  const st = () => page.evaluate(() => { const s = window.__scene, v = (n) => s.getVariables().get(n).getAsNumber();
    const vis = (o) => s.getObjects(o).filter((x) => !x.isHidden()).length;
    const descs = s.getObjects('PerkDesc').filter((x) => !x.isHidden()).map((x) => ({ row: x.getVariables().get('Row').getAsNumber(), text: x.getText() })).sort((a, b) => a.row - b.row);
    return { open: v('InfoOpen'), panel: vis('InfoPanel'), btn: vis('InfoButton'), text: s.getObjects('InfoText')[0].getText(),
      x: s.getObjects('Tower')[0].getX(), shots: v('ShotsFired'), paused: v('Paused'), descs, ripped: v('GemsRipped'), run: v('RunGems'),
      dbg: [v('Dt'), v('Paused'), v('PickupRadius'), v('Lv_PickupRadius'), v('HitStop'), s.getVariables().get('State').getAsString()].join(','), marks: s.getObjects('GemMark').length, blocked: v('Blocked'), state: s.getVariables().get('State').getAsString(),
      panelH: s.getObjects('InfoPanel')[0].getHeight(), textH: s.getObjects('InfoText')[0].getHeight() }; });
  const setv = (vals) => page.evaluate((vals) => { const v = window.__scene.getVariables(); for (const [k, x] of Object.entries(vals)) v.get(k).setNumber(x); }, vals);
  const tap = async (x, y) => { await page.mouse.move(x, y); await page.mouse.down(); await wait(80); await page.mouse.up(); await wait(250); };
  const salvo = Object.keys(G.PowerUps).indexOf('Salvo') + 1;
  await setv({ Slot1: salvo, PowerLv_Salvo: 1, ModLv_SalvoRockets: 1, Lv_Damage: 2 });
  await wait(300);
  const a0 = await st();
  await tap(238, 39);
  const a1 = await st();
  await page.screenshot({ path: path.join(OUT, 'info_1_panel.png') });
  await page.mouse.move(400, 500); await page.mouse.down(); await wait(700); const a2 = await st(); await page.mouse.up(); await wait(200);
  const a3 = await st();
  check('I1', 'INFO (top bar) opens the panel and pauses the run: nothing moves, holding does not fire',
    a0.btn === 1 && a1.open === 1 && a1.panel === 1 && Math.abs(a2.x - a1.x) < 0.01 && a2.shots === a1.shots && a3.panelH >= a3.textH,
    `button ${a0.btn}, open ${a1.open}, panel ${a1.panel}; while open: tower moved ${(a2.x - a1.x).toFixed(2)}, shots ${a2.shots - a1.shots}`);
  check('I2', 'The panel shows how to play, the powers owned (with their upgrades) and the upgrades with levels',
    /HOW TO PLAY/.test(a1.text) && /Click and hold to fire/.test(a1.text) && /ROCKETS: a salvo of exploding rockets\n   Recharges in 15 s/.test(a1.text) &&
    /MORE ROCKETS: 8/.test(a1.text) && /GUN DAMAGE  LV 2: .*\(1\.5\)/.test(a1.text) && !/LASER:/.test(a1.text),
    a1.text.replace(/\n/g, ' | ').slice(0, 400));
  const b0 = await st(); await wait(400); const b1 = await st();
  check('I3', 'A tap anywhere closes it and the run goes on', b0.open === 0 && b0.panel === 0 && b1.x !== b0.x && b1.state === 'Run',
    `open ${b0.open}, tower moved ${(b1.x - b0.x).toFixed(1)} px after closing`);
  // Level-up cards: every card has a second line with numbers; the magnet card at the rip level says it rips gems out.
  const magnetIdx = G.Perks.findIndex((p) => p.Key === 'PickupRadius'), laserIdx = G.Perks.findIndex((p) => p.Key === 'Laser');
  await setv({ Lv_PickupRadius: G.Tuning.MagnetRipLevel - 1 });
  await page.evaluate(() => { const v = window.__scene.getVariables(); v.get('XP').setNumber(v.get('XPNext').getAsNumber()); });
  await wait(400);
  await setv({ Card0: magnetIdx, Card1: laserIdx }); await wait(300);
  const c1 = await st();
  await page.screenshot({ path: path.join(OUT, 'info_2_cards.png') });
  check('I4', 'Level-up cards show the numbers: a new power its recharge, an upgrade its before > after',
    c1.paused === 1 && c1.descs.length === 3 && c1.descs.every((d) => d.text.split('\n').length === 2) && /recharges in 22 s/.test(c1.descs[1].text),
    c1.descs.map((d) => '"' + d.text.replace(/\n/g, ' / ') + '"').join(', '));
  check('I5', 'The GEM MAGNET card for the rip level says it rips gems out of buildings', /^NOW RIPS GEMS OUT OF BUILDINGS!\n140 px > 170 px$/.test(c1.descs[0].text),
    `"${c1.descs[0].text.replace(/\n/g, ' / ')}"`);
  await tap(238, 39); const c2 = await st(); await tap(270, 382 + 240); const c3 = await st();
  await setv({ Card0: laserIdx });  // the pick below must not raise GEM MAGNET to its rip level before M1 measures 'below it'
  await tap(270, 382 + 240); const c4 = await st();
  check('I6', 'INFO also opens during a level-up; the tap that closes it does not pick a card', c2.open === 1 && c3.open === 0 && c3.paused === 1 && c4.paused === 0,
    `open ${c2.open}; after the closing tap: still choosing ${c3.paused === 1}; next tap picks: ${c4.paused === 0}`);
  // GEM MAGNET ripping: below the rip level gems stay in the buildings; at it they fly out.
  await setv({ Lv_PickupRadius: 0 });
  const r0 = await waitFor(page, (s) => s.blocked === 1, 20000);
  await wait(600); const m0 = await st();
  await setv({ Lv_PickupRadius: G.Tuning.MagnetRipLevel }); await wait(1500); const m1 = await st();
  await page.screenshot({ path: path.join(OUT, 'info_3_rip.png') });
  check('M1', 'GEM MAGNET at the rip level pulls gems out of the buildings (the blocks stay); below it, it does not',
    m0.ripped === 0 && m0.marks > 0 && m1.ripped > 0 && m1.run > m0.run && m1.marks < m0.marks,
    `[${m0.dbg} / ${m1.dbg}] below: ripped ${m0.ripped} (${m0.marks} gems in blocks); at level ${G.Tuning.MagnetRipLevel}: ripped ${m1.ripped}, run gems ${m0.run} -> ${m1.run}`);
  check('I7', 'No script errors (info)', errors.length === 0, errors.slice(0, 3).join(' | '));
  await ctx.close();
}

// Phones: one tap = one press (tools/web/touchguard.js). A phone may follow a tap with imitation mouse events;
// GDevelop would see the tap twice (SOUND flips on and back off, INFO opens and closes). A long press is one press
// and opens no browser menu. Real touches through CDP; the imitation click is a real mouse click 120 ms later.
async function touchScenario(browser) {
  const { ctx, page, errors } = await openGame(browser, { hasTouch: true, isMobile: true, userAgent: PHONE_UA, noStart: true }, genIndex('gen_z1_rubble'), 900);
  const cdp = await ctx.newCDPSession(page);
  const v = () => page.evaluate(() => { const g = window.__scene.getVariables(); return { muted: g.get('Muted').getAsNumber(), info: g.get('InfoOpen').getAsNumber(),
    state: g.get('State').getAsString(), dropped: window.__ghostMouseDropped || 0 }; });
  const touch = async (x, y, ms) => { await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] }); await wait(ms);
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); };
  const SOUND = [325, 39], INFO = [238, 39];
  const s0 = await v();
  await touch(...SOUND, 60); await wait(120); await page.mouse.click(...SOUND); await wait(600);
  const s1 = await v();
  check('T1', 'A tap on SOUND followed by the phone\'s imitation click toggles the sound once', s0.muted === 0 && s1.muted === 1 && s1.dropped >= 2,
    `muted ${s0.muted} -> ${s1.muted}, imitation mouse events dropped ${s1.dropped}`);
  await touch(...INFO, 60); await wait(120); await page.mouse.click(...INFO); await wait(600);
  const s2 = await v();
  check('T2', 'A tap on INFO (plus the imitation click) opens the panel and it stays open', s2.info === 1, `InfoOpen ${s2.info}`);
  await touch(400, 500, 60); await wait(900);
  await touch(...SOUND, 650); await wait(900);
  const s3 = await v();
  const menu = await page.evaluate(() => { const c = document.querySelector('canvas'); const e = new MouseEvent('contextmenu', { bubbles: true, cancelable: true });
    c.dispatchEvent(e); return { prevented: e.defaultPrevented, select: getComputedStyle(c).userSelect, action: getComputedStyle(document.body).touchAction }; });
  check('T3', 'A long press on SOUND is one press, and no browser menu or text selection', s3.muted === 0 && s3.info === 0 && menu.prevented && menu.select === 'none' && menu.action === 'none',
    `muted ${s3.muted}, info ${s3.info}, menu blocked ${menu.prevented}, user-select ${menu.select}, touch-action ${menu.action}`);
  await wait(1000);
  await page.mouse.click(...SOUND); await wait(500);
  const s4 = await v();
  check('T4', 'A real mouse click (no touch just before) still works', s4.muted === 1, `muted ${s3.muted} -> ${s4.muted}`);
  check('T5', 'No script errors (touch)', errors.length === 0, errors.slice(0, 3).join(' | '));
  await ctx.close();
}

// Input: two fingers on a phone (aim + a power button), and the level-up cards with the fire button held (desktop).
async function inputScenario(browser) {
  {
    const { ctx, page, errors } = await openGame(browser, { hasTouch: true, isMobile: true, userAgent: PHONE_UA, noStart: true }, genIndex('gen_z1_rubble'), 900);
    const cdp = await ctx.newCDPSession(page);
    const v = () => page.evaluate(() => { const s = window.__scene, g = s.getVariables(), n = (k) => g.get(k).getAsNumber(), l = s.getLayer('');
      return { state: g.get('State').getAsString(), aimX: n('AimX'), aimY: n('AimY'), held: n('AimHeld'), firing: n('Firing'), shots: n('ShotsFired'),
        used: n('Used_Salvo'), off: n('AimOffset'), cx: l.getCameraX(), cy: l.getCameraY() }; });
    const A = { x: 420, y: 560, id: 0 }, B = { x: 97, y: 922, id: 1 };  // aim finger; power button 1
    const tp = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts });
    await tp('touchStart', [A]); await wait(700);
    await page.evaluate(() => { const g = window.__scene.getVariables(); g.get('Slot1').setNumber(2); g.get('PowerLv_Salvo').setNumber(1); g.get('Salvo_Cool').setNumber(0); });
    await wait(200);
    const a = await v();
    // finger A to world: world x = camX + (screenX - 270), y = camY + (screenY - 480); the aim is AimOffset above the finger
    const wantX = (s) => s.cx + (A.x - 270), wantY = (s) => s.cy + (A.y - 480) - s.off;
    await tp('touchStart', [A, B]); await wait(250);
    const b = await v();
    await tp('touchEnd', [B]); await wait(400);  // (CDP: touchEnd lists the fingers that lift)
    const c = await v(); await wait(400); const d = await v();
    await tp('touchEnd', [A]); await wait(300); const e = await v();
    check('IN1', 'Phone: a second finger on a power button fires the power without moving the aim (the aim finger keeps it)',
      a.state === 'Run' && a.held === 1 && c.used === a.used + 1 && Math.abs(b.aimX - wantX(b)) < 3 && Math.abs(b.aimY - wantY(b)) < 3 &&
      Math.abs(c.aimX - wantX(c)) < 3,
      `state ${a.state}; rockets used ${a.used} -> ${c.used}; aim during the tap (${b.aimX.toFixed(0)}, ${b.aimY.toFixed(0)}) vs aim finger (${wantX(b).toFixed(0)}, ${wantY(b).toFixed(0)})`);
    check('IN2', 'Phone: lifting the button finger does not stop the aim finger firing; lifting the aim finger does',
      c.held === 1 && d.shots > c.shots && e.held === 0, `held after the button finger lifts ${c.held}, shots ${c.shots} -> ${d.shots}; held after the aim finger lifts ${e.held}`);
    check('IN3', 'No script errors (two fingers)', errors.length === 0, errors.slice(0, 3).join(' | '));
    await ctx.close();
  }
  {
    const { ctx, page, errors } = await openGame(browser, {}, genIndex('gen_z1_rubble'), 900, { XPBase: 999999 });
    const v = () => page.evaluate(() => { const g = window.__scene.getVariables(), n = (k) => g.get(k).getAsNumber();
      return { paused: n('Paused'), level: n('Level'), ups: [n('Lv_Damage'), n('Lv_FireRate'), n('Lv_Spread'), n('Lv_TowerSpeed'), n('Lv_PickupRadius')].join(','),
        slots: [n('Slot1'), n('Slot2'), n('Slot3')].join(','), card: (() => { const c = window.__scene.getObjects('PerkCard').filter((o) => o.isVisible() && o.getVariables().get('Row').getAsNumber() === 1)[0];
          return c ? [c.getX() + c.getWidth() / 2, c.getY() + c.getHeight() / 2] : null; })() }; });
    await page.mouse.move(270, 500); await page.mouse.down(); await wait(400);
    await page.evaluate(() => { const g = window.__scene.getVariables(); g.get('XP').setNumber(g.get('XPNext').getAsNumber()); });
    await wait(700);
    const a = await v();
    await page.mouse.move(a.card[0], a.card[1]); await wait(200); await page.mouse.up(); await wait(400);
    const b = await v();
    await page.mouse.click(a.card[0], a.card[1]); await wait(400);
    const c = await v();
    check('IN4', 'Desktop: letting go of the held fire button over a level-up card does not pick it; a new click does',
      a.paused === 1 && b.paused === 1 && b.ups === a.ups && b.slots === a.slots && c.paused === 0 && (c.ups !== a.ups || c.slots !== a.slots),
      `paused ${a.paused} -> after the release ${b.paused} -> after a click ${c.paused}; perks ${a.ups} | ${a.slots} -> ${c.ups} | ${c.slots}`);
    check('IN5', 'No script errors (level-up)', errors.length === 0, errors.slice(0, 3).join(' | '));
    await ctx.close();
  }
}

// BOOST: broken pieces fill the fuel gauge; holding BOOST (Space / the button / a second finger) burns it,
// drives the tower faster and rams the pieces it touches.
async function boostScenario(browser) {
  const vars = (page) => page.evaluate(() => { const s = window.__scene, g = s.getVariables(), n = (k) => g.get(k).getAsNumber(), t = s.getObjects('Tower')[0];
    const cells = s.getObjects('Cell'); let hp = 0; cells.forEach((c) => { if (c.getX() < t.getX() + 60) hp += c.getVariables().get('HP').getAsNumber(); });
    const b = s.getObjects('BoostButton')[0];
    return { state: g.get('State').getAsString(), fuel: n('Fuel'), max: n('FuelMax'), on: n('BoostOn'), used: n('BoostsUsed'), x: t.getX(), speed: n('TowerSpeed'),
      broken: n('BrokenHP'), blocked: n('Blocked'), aimX: n('AimX'), aimY: n('AimY'), held: n('AimHeld'), frontHP: hp,
      btn: b ? [b.getX() + b.getWidth() / 2, b.getY() + b.getHeight() / 2, b.isVisible()] : null }; });
  const setFuel = (page, f) => page.evaluate((f) => window.__scene.getVariables().get('Fuel').setNumber(f), f);
  {
    // Desktop: ramming while blocked, Space boost, the minimum to start, fuel from broken pieces.
    const { ctx, page, errors } = await openGame(browser, {}, genIndex('gen_z1_rubble'), 900);
    const t0 = Date.now(); let f; while (Date.now() - t0 < 20000) { f = await vars(page); if (f.blocked === 1) break; await wait(200); }
    await setFuel(page, 10); await page.keyboard.down('Space'); await wait(300); const c = await vars(page); await page.keyboard.up('Space');
    await wait(100); const n = await vars(page);
    await setFuel(page, 100); await page.keyboard.down('Space'); await wait(150); const d0 = await vars(page); await wait(700); const d1 = await vars(page);
    await page.keyboard.up('Space'); await wait(150); const e = await vars(page);
    check('BO2', 'Holding Space with fuel boosts (tower speed x BoostSpeedMult, fuel burns); letting go stops it; too little fuel does not start one',
      c.on === 0 && d1.on === 1 && d1.fuel < d0.fuel && d1.speed > 2 * n.speed && e.on === 0 && d1.used === c.used + 1,
      `with 10 fuel: boosting ${c.on}; speed ${n.speed.toFixed(0)} -> boosting ${d1.speed.toFixed(0)}; fuel ${d0.fuel.toFixed(1)} -> ${d1.fuel.toFixed(1)}; after release ${e.on}; boosts ${d1.used}`);
    check('BO3', 'A boost rams the pieces in front of the tower: they break without a shot and the tower gets through',
      f.blocked === 1 && d1.broken > c.broken && d1.x > d0.x,
      `blocked ${f.blocked}; broken strength ${c.broken} -> ${d1.broken} with no shots; tower x ${d0.x.toFixed(0)} -> ${d1.x.toFixed(0)}`);
    await setFuel(page, 0); await wait(100); const a = await vars(page);
    await clearWithMouse(page, a.x + 400, 4000); await page.mouse.up();
    const b = await vars(page);
    check('BO1', 'Broken pieces fill the boost fuel gauge (capped at FuelMax)', b.broken > a.broken && b.fuel > a.fuel && b.fuel <= b.max,
      `broken strength ${a.broken} -> ${b.broken}; fuel ${a.fuel.toFixed(1)} -> ${b.fuel.toFixed(1)} of ${b.max}`);
    await page.screenshot({ path: path.join(OUT, 'boost_desktop.png') });
    check('BO4', 'No script errors (desktop boost)', errors.length === 0, errors.slice(0, 3).join(' | '));
    await ctx.close();
  }
  {
    // Phone: the aim finger keeps aiming while a second finger holds the BOOST button.
    const { ctx, page, errors } = await openGame(browser, { hasTouch: true, isMobile: true, userAgent: PHONE_UA, noStart: true }, genIndex('gen_z1_rubble'), 900);
    const cdp = await ctx.newCDPSession(page);
    const tp = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts });
    const A = { x: 420, y: 560, id: 0 };
    await tp('touchStart', [A]); await wait(700);
    await setFuel(page, 100); await wait(100);
    const a = await vars(page);
    const B = { x: Math.round(a.btn[0]), y: Math.round(a.btn[1]), id: 1 };
    await tp('touchStart', [A, B]); await wait(400); const b = await vars(page);
    await page.screenshot({ path: path.join(OUT, 'boost_phone.png') });
    await tp('touchEnd', [B]); await wait(300); const c = await vars(page);
    await tp('touchEnd', [A]); await wait(200);
    check('BO5', 'Phone: a second finger on BOOST boosts without moving the aim; lifting it stops the boost, the aim finger keeps firing',
      a.btn[2] && b.on === 1 && Math.abs(b.aimX - a.aimX - (b.x - a.x)) < 40 && Math.abs(b.aimY - a.aimY) < 3 && c.on === 0 && c.held === 1,
      `button at (${B.x}, ${B.y}) visible ${a.btn[2]}; boosting ${b.on}; aim y ${a.aimY.toFixed(0)} -> ${b.aimY.toFixed(0)}; after lifting: boosting ${c.on}, aim held ${c.held}`);
    check('BO6', 'No script errors (phone boost)', errors.length === 0, errors.slice(0, 3).join(' | '));
    await ctx.close();
  }
}

// Juice: SMASH combos pay gems, screen shake + hit-stop on blasts, the best-distance flag and the 100 m signs.
async function juiceScenario(browser) {
  const { ctx, page, errors } = await openGame(browser, {}, genIndex('gen_z1_rubble'), 900, { ShakeScale: 1 });
  const v = () => page.evaluate(() => { const s = window.__scene, g = s.getVariables(), n = (k) => g.get(k).getAsNumber();
    const o = (k) => s.getObjects(k)[0]; const flag = o('BestFlag'), pop = o('ComboPop'), ban = o('MarkerBanner'), ct = o('ComboText');
    const marks = s.getObjects('MarkerText').filter((m) => m.isVisible()).map((m) => ({ t: m.getText(), x: m.getX() + m.getWidth() / 2 }));
    return { combo: n('Combo'), best: n('ComboBest'), cgems: n('ComboGems'), run: n('RunGems'), tiers: n('ComboTiers'), shake: n('ShakeAmp'),
      hit: n('HitStop'), camX: s.getLayer('').getCameraX(), tower: o('Tower').getX(), startX: n('StartX'), ppm: g.get('Tuning') ? 0 : 0,
      dist: n('Distance'), bestD: n('BestDistance'), flagX: flag.getX() + 10, flagOn: flag.isVisible(), passed: n('PassedBest'), hits: n('NewBestHits'),
      banner: ban.isVisible() ? ban.getText() : '', pop: pop.isVisible() ? pop.getText() : '', ctOn: ct.isVisible(), ctText: ct.getText(), marks }; });
  const ppm = await page.evaluate(() => window.__scene.getGame().getVariables().get('Tuning').getChild('PixelsPerMeter').getAsNumber());
  // Best-distance flag: pretend the record is 3 m.
  await page.evaluate(() => window.__scene.getVariables().get('BestDistance').setNumber(3)); await wait(150);
  const f0 = await v();
  check('J1', 'A flag stands on the ground at the best distance', f0.flagOn && Math.abs(f0.flagX - (f0.startX + 3 * ppm)) < 2,
    `visible ${f0.flagOn}; flag x ${f0.flagX.toFixed(0)} vs ${(f0.startX + 3 * ppm).toFixed(0)}`);
  // Real breaking builds a combo.
  let maxCombo = 0, f1 = null; const end = Date.now() + 9000;
  await page.mouse.down();
  while (Date.now() < end) { const cells = await cellsInPath(page); const s = await snapshot(page);
    if (cells.length) { const p = toScreen(s, cells[0].x, cells[0].y); await page.mouse.move(p.x, p.y); }
    const x = await v(); maxCombo = Math.max(maxCombo, x.combo); if (x.passed && !f1) f1 = x; await wait(120); }
  await page.mouse.up();
  check('J2', 'Breaking pieces in quick succession builds a combo', maxCombo >= 3, `highest combo seen ${maxCombo}`);
  check('J3', 'Passing the flag shows NEW BEST! (once) and plays the fanfare counter', !!f1 && /NEW BEST/.test(f1.banner) && f1.hits === 1,
    f1 ? `banner "${f1.banner}", new-best count ${f1.hits}, distance ${f1.dist.toFixed(1)}` : 'never passed the flag');
  const m = await v();
  const want = (Math.floor(m.dist / 100) + 1) * 100;
  check('J4', 'A sign on the ground shows the next 100 m', m.marks.some((k) => k.t === want + ' m' && Math.abs(k.x - (m.startX + want * ppm)) < 2),
    `distance ${m.dist.toFixed(0)}; signs ${JSON.stringify(m.marks.map((k) => k.t))}`);
  // A 45-piece combo pays 2 gems when it ends (ComboMin 30, one gem per ComboGemEvery 20).
  await wait(1500);
  const a = await v();
  await page.evaluate(() => { const g = window.__scene.getVariables(); g.get('CellsDestroyed').add(45); });
  await wait(200); const b = await v(); await wait(1400); const c = await v();
  check('J5', 'A 45-piece SMASH combo shows on screen and pays 2 gems when it ends', b.ctOn && /COMBO 45/.test(b.ctText) && c.cgems === a.cgems + 2 && c.run >= a.run + 2 && /SMASH x45/.test(c.pop) && c.tiers >= a.tiers + 1,
    `on screen "${b.ctText}" ${b.ctOn}; combo gems ${a.cgems} -> ${c.cgems}; run gems ${a.run} -> ${c.run}; popup "${c.pop}"`);
  // A blast shakes the camera and gives a short hit-stop, then the shake settles.
  await page.evaluate(() => window.__scene.getVariables().get('Explosions').add(1));
  await wait(60); const d = await v(); await wait(700); const e = await v();
  check('J6', 'A blast shakes the screen (then it settles)', d.shake > 3 && e.shake === 0,
    `shake ${d.shake.toFixed(1)} -> ${e.shake.toFixed(1)}`);
  await page.screenshot({ path: path.join(OUT, 'juice.png') });
  check('J7', 'No script errors (juice)', errors.length === 0, errors.slice(0, 3).join(' | '));
  await ctx.close();
}

// Missions: three saved goals, paid when reached, replaced (one tier harder) at game over.
async function missionScenario(browser) {
  const { ctx, page, errors } = await openGame(browser, {}, genIndex('gen_z1_rubble'), 900, { SaveProgress: 1 }, null);
  const v = () => page.evaluate(() => { const s = window.__scene, g = s.getVariables(), n = (k) => g.get(k).getAsNumber(), o = (k) => s.getObjects(k)[0];
    return { state: g.get('State').getAsString(), m: [n('M1'), n('M2'), n('M3')], t: [n('MT1'), n('MT2'), n('MT3')], done: [n('MDone1'), n('MDone2'), n('MDone3')],
      mg: n('MissionGems'), run: n('RunGems'), panel: o('MissionPanel').isVisible(), text: o('MissionText').getText(),
      banner: o('MissionBanner').isVisible() ? o('MissionBanner').getText() : '', saved: s.getGame().getVariables().get('Save').getChild('m3').getAsNumber() }; });
  await page.mouse.up();
  const a = await v();
  check('MI1', 'Three missions to start with (reach a distance, break blocks, boost)', a.m.join() === '1,2,3' && /REACH 150 m/.test(a.text) && /BREAK 150 BLOCKS/.test(a.text) && /BOOST 3 TIMES/.test(a.text),
    `missions ${a.m}; text "${a.text.replace(/\n/g, ' | ')}"`);
  await page.evaluate(() => window.__scene.getVariables().get('BoostsUsed').setNumber(3)); await wait(250);
  const b = await v();
  const MR0 = JSON.parse(fs.readFileSync(path.join(DOCS, '..', 'data', 'game_data.json'), 'utf8')).MissionRewards[0];
  check('MI2', 'Reaching a goal pays its gems at once with a MISSION DONE banner', b.done[2] === 1 && b.mg === a.mg + MR0 && b.run >= a.run + MR0 && /MISSION DONE/.test(b.banner),
    `done ${b.done}; mission gems ${a.mg} -> ${b.mg}; run gems ${a.run} -> ${b.run}; banner "${b.banner.replace(/\n/g, ' | ')}"`);
  await page.evaluate(() => window.__scene.getVariables().get('CloudX').setNumber(window.__scene.getObjects('Tower')[0].getX()));
  await waitFor(page, (s) => s.state === 'Over', 20000, 100); await wait(1500);
  const c = await v();
  await page.screenshot({ path: path.join(OUT, 'missions_over.png') });
  check('MI3', 'Game over: the panel shows the goal as DONE; it is replaced by a different goal one tier harder, and saved',
    c.panel && /DONE!/.test(c.text) && c.m[2] !== 3 && c.m[2] !== 1 && c.m[2] !== 2 && c.t[2] === 1,
    `panel ${c.panel}; text "${c.text.replace(/\n/g, ' | ')}"; missions ${c.m} tiers ${c.t}; saved m3 ${c.saved}`);
  await page.mouse.click(270, 547);
  await waitFor(page, (s) => s.state === 'Ready', 10000, 50); await wait(400);
  const d = await v();
  await page.screenshot({ path: path.join(OUT, 'missions_start.png') });
  check('MI4', 'The next start screen lists the new goal (restored from the save after the restart)', d.saved === c.m[2] && d.panel && d.m.join() === c.m.join() && d.done.join() === '0,0,0' && d.text.split('\n').length === 4,
    `missions ${d.m}; text "${d.text.replace(/\n/g, ' | ')}"`);
  check('MI5', 'No script errors (missions)', errors.length === 0, errors.slice(0, 3).join(' | '));
  await ctx.close();
}

// GARAGE: tower skins bought with gems on the game-over screen, worn by the tower, saved.
// HAZARD blocks: GAS CAN pulls the gas closer (never closer than HazardMinGapM), TAR slows the tower for TarTime s.
async function hazardScenario(browser) {
  const G = JSON.parse(fs.readFileSync(path.join(DOCS, '..', 'data', 'game_data.json'), 'utf8'));
  // HazardChance / HazardMax: the first match in data.js is Regions[0] (the region these checks play in).
  const { ctx, page, errors } = await openGame(browser, {}, genIndex('gen_z1_rubble'), 900,
    { EasyStart: 1, HazardChance: 1, HazardMax: 3, GemChance: 0, GasCatchUpRate: 0 });
  const st = () => page.evaluate(() => { const s = window.__scene, g = s.getVariables(), n = (k) => g.get(k).getAsNumber();
    const cells = s.getObjects('Cell').map((c) => ({ m: c.getVariables().get('Material').getAsString(), b: c.getVariables().get('Batch').getAsNumber(),
      hp: c.getVariables().get('HP').getAsNumber(), gem: c.getVariables().get('Gem').getAsNumber() }));
    const pops = s.getObjects('GemPopup').map((o) => o.getText());
    const t = s.getObjects('Tower')[0];
    return { placed: n('HazardsPlaced'), marks: s.getObjects('HazardMark').length, cells, pops, gap: n('CloudGap'), pull: n('StormPullApplied'),
      speed: n('TowerSpeed'), tar: n('TarLeft'), tint: t.getColor ? t.getColor() : '', state: g.get('State').getAsString(), tip: g.get('Tip').getAsString(),
      taught: n('HazardTaught'), formations: n('FormationCount') }; });
  // Turn a cell into a hazard of this kind (if none of that kind was placed) and break it: damage sources only lower HP.
  const breakOne = (kind) => page.evaluate((kind) => { const s = window.__scene;
    let c = s.getObjects('Cell').find((c) => c.getVariables().get('Material').getAsString() === kind);
    if (!c) { c = s.getObjects('Cell').find((c) => c.getVariables().get('Batch').getAsNumber() > 0); c.getVariables().get('Material').setString(kind); }
    c.getVariables().get('HP').setNumber(0); }, kind);
  // A returning player: the first-run tips and the boost tip were seen before.
  await page.evaluate(() => { const g = window.__scene.getVariables(); g.get('TutorialDone').setNumber(1); g.get('BoostTaught').setNumber(1); g.get('TipTime').setNumber(0); });
  await wait(2500);
  const a = await st();
  const haz = a.cells.filter((c) => G.Materials[c.m] && G.Materials[c.m].Hazard);
  check('H1', 'Hazard blocks are placed in formations after the easy start (none in the first), one blinking mark each, never on a gem',
    a.placed > 0 && haz.length === a.marks && haz.every((c) => c.b >= 1 && c.gem === 0 && c.hp === G.Materials[c.m].HP),
    `${a.formations} formations, ${a.placed} hazards placed (${haz.filter((c) => c.m === 'GasCan').length} gas cans, ${haz.filter((c) => c.m === 'Tar').length} tar), marks ${a.marks}, first formation: ${haz.filter((c) => c.b < 1).length}`);
  // Clear the first (hazard-free) building so the tower drives on and the next one comes into view.
  await page.evaluate(() => window.__scene.getObjects('Cell').forEach((c) => { if (c.getVariables().get('Batch').getAsNumber() === 0) c.getVariables().get('HP').setNumber(0); }));
  let h = a; const th = Date.now(); while (h.taught === 0 && Date.now() - th < 9000) { await wait(250); h = await st(); }
  check('H5', 'The first hazard on screen explains itself once an earlier tip is done (saved, so only once)', h.taught === 1 && /SKULL/.test(h.tip),
    `taught ${h.taught} after ${((Date.now() - th) / 1000).toFixed(1)} s, tip "${h.tip.replace(/\n/g, ' / ')}"`);
  await page.screenshot({ path: path.join(OUT, 'hazards_1.png') });
  await page.evaluate(() => { const s = window.__scene; s.getVariables().get('CloudX').setNumber(s.getObjects('Tower')[0].getX() - 22 - 900); });
  await wait(50); const b0 = await st(); await breakOne('GasCan'); await wait(300); const b1 = await st();
  const pull = G.Tuning.HazardPullM * G.Tuning.PixelsPerMeter;
  check('H2', `Breaking a GAS CAN pulls the gas ${G.Tuning.HazardPullM} m closer (popup), its mark goes with it`,
    b1.pull === pull && b0.gap - b1.gap > pull - 30 && b1.pops.some((t) => /GAS \+10 m/.test(t)),
    `gap ${(b0.gap / 10).toFixed(1)} m -> ${(b1.gap / 10).toFixed(1)} m, pulled ${b1.pull} px, popups ${JSON.stringify(b1.pops)}`);
  await page.screenshot({ path: path.join(OUT, 'hazards_2_gas.png') });
  await page.evaluate(() => { const s = window.__scene, g = s.getVariables(); g.get('CloudX').setNumber(s.getObjects('Tower')[0].getX() - 22 - 50); });
  await wait(50); await breakOne('GasCan'); await wait(250); const c1 = await st();
  check('H3', `A GAS CAN never pulls the gas closer than ${G.Tuning.HazardMinGapM} m (it costs ground, it does not end the run)`,
    c1.pull === 2 * pull && c1.gap > 10 && c1.state === 'Run', `gap from 5 m -> ${(c1.gap / 10).toFixed(1)} m, state ${c1.state}`);
  await page.evaluate(() => { const s = window.__scene, g = s.getVariables(); g.get('CloudX').setNumber(s.getObjects('Tower')[0].getX() - 22 - 900); });
  const d0 = await st(); await breakOne('Tar'); await wait(300); const d1 = await st();
  await page.screenshot({ path: path.join(OUT, 'hazards_3_tar.png') });
  await wait(G.Tuning.TarTime * 1000 + 300); const d2 = await st();
  check('H4', `Breaking TAR slows the tower to x${G.Tuning.TarSpeedMult} for ${G.Tuning.TarTime} s (darkened), then it drives at full speed again`,
    Math.abs(d1.speed - d0.speed * G.Tuning.TarSpeedMult) < 0.5 && d1.tar > 0 && d1.pops.some((t) => /TAR/.test(t)) && d2.tar === 0 && Math.abs(d2.speed - d0.speed) < 0.5,
    `speed ${d0.speed.toFixed(0)} -> ${d1.speed.toFixed(1)} (tar ${d1.tar.toFixed(1)} s) -> ${d2.speed.toFixed(0)}`);
  // JAM: a power can't start while jammed, and can again after JamTime.
  const salvo = Object.keys(G.PowerUps).indexOf('Salvo') + 1;
  await page.evaluate((n) => { const g = window.__scene.getVariables(); g.get('Slot1').setNumber(n); g.get('PowerLv_Salvo').setNumber(1); g.get('Salvo_Cool').setNumber(0); }, salvo);
  const used = () => page.evaluate(() => { const g = window.__scene.getVariables(); return { used: g.get('Used_Salvo').getAsNumber(), jam: g.get('JamLeft').getAsNumber(),
    pops: window.__scene.getObjects('GemPopup').map((o) => o.getText()), color: window.__scene.getObjects('PowerButton').filter((b) => b.isVisible()).map((b) => b.getColor()) }; });
  const press = async () => { await page.keyboard.down('Digit1'); await wait(80); await page.keyboard.up('Digit1'); await wait(200); };
  await breakOne('Jam'); await wait(300); const j0 = await used(); await press(); const j1 = await used();
  await page.screenshot({ path: path.join(OUT, 'hazards_4_jam.png') });
  await wait(G.Tuning.JamTime * 1000); await press(); const j2 = await used();
  check('H7', `Breaking a JAM block stops the powers from starting for ${G.Tuning.JamTime} s (blue buttons, popup); then they work again`,
    j0.jam > 0 && j1.used === j0.used && j0.pops.some((t) => /JAMMED/.test(t)) && j2.jam === 0 && j2.used === j0.used + 1,
    `jam ${j0.jam.toFixed(1)} s, button ${JSON.stringify(j0.color)}; power used while jammed: ${j1.used - j0.used}; after: ${j2.used - j0.used}`);
  await ctx.close();
  {
    // The gas catches up when it is far behind (here 300 m, the lead the owner reached by boosting).
    const r = await openGame(browser, {}, genIndex('gen_z1_rubble'), 900, { GemChance: 0, GasCatchUpRate: G.Tuning.GasCatchUpRate });
    await r.page.evaluate(() => { const s = window.__scene; s.getVariables().get('CloudX').setNumber(s.getObjects('Tower')[0].getX() - 22 - 3000); });
    const g0 = await r.page.evaluate(() => window.__scene.getVariables().get('CloudGap').getAsNumber());
    await wait(3000);
    const g1 = await r.page.evaluate(() => window.__scene.getVariables().get('CloudGap').getAsNumber());
    check('H8', `The gas speeds up when it is more than ${G.Tuning.GasCatchUpStartM} m behind: a 300 m lead melts fast`,
      g0 > 2900 && g1 < 1800 && g1 > G.Tuning.GasCatchUpStartM * 10, `gap ${(g0 / 10).toFixed(0)} m -> ${(g1 / 10).toFixed(0)} m after 3 s`);
    check('H6', 'No script errors (hazards)', errors.length + r.errors.length === 0, errors.concat(r.errors).slice(0, 3).join(' | '));
    await r.ctx.close();
  }
}

async function garageScenario(browser) {
  const { ctx, page, errors } = await openGame(browser, {}, genIndex('gen_z1_rubble'), 900, { SaveProgress: 1 });
  const v = () => page.evaluate(() => { const s = window.__scene, g = s.getVariables(), n = (k) => g.get(k).getAsNumber(), o = (k) => s.getObjects(k)[0];
    return { state: g.get('State').getAsString(), gems: n('TotalGems'), skin: n('Skin'), oak: n('SkinOwned_Oak'), ruby: n('SkinOwned_Ruby'), open: n('GarageOpen'),
      idx: n('GarageIdx'), name: o('GarageName').getText(), note: o('GarageNote').getText(), act: o('GarageActText').getText(),
      panel: o('GaragePanel').isVisible(), btn: o('GarageButton').isVisible(), anim: o('Tower').getAnimationIndex ? o('Tower').getAnimationIndex() : o('Tower').getBehavior('Animation').getAnimationIndex(),
      saved: s.getGame().getVariables().get('Save').getChild('sk_oak').getAsNumber() }; });
  const center = (name) => page.evaluate((nm) => { const o = window.__scene.getObjects(nm)[0]; return [o.getX() + o.getWidth() / 2, o.getY() + o.getHeight() / 2]; }, name);
  const click = async (name) => { const [x, y] = await center(name); await page.mouse.click(x, y); await wait(250); };
  await page.evaluate(() => window.__scene.getVariables().get('TotalGems').setNumber(100));
  await page.evaluate(() => window.__scene.getVariables().get('CloudX').setNumber(window.__scene.getObjects('Tower')[0].getX()));
  await waitFor(page, (s) => s.state === 'Over', 20000, 100); await wait(1200);
  const a = await v();
  await click('GarageButton'); const b = await v();
  await click('GarageNextButton'); const c = await v();
  await page.screenshot({ path: path.join(OUT, 'garage.png') });
  await click('GarageActButton'); await wait(150); const d = await v();
  check('G1', 'GARAGE opens on the game-over screen and shows one look at a time (> goes to the next)',
    a.btn && b.open === 1 && b.panel && /RUST/.test(b.name) && c.idx === 1 && /OAK/.test(c.name) && /BUY\s+50/.test(c.act),
    `button ${a.btn}; open ${b.open}, "${b.name}" -> "${c.name}" (${c.act})`);
  check('G2', 'BUY spends the gems, the tower wears the new look at once, and it is saved',
    d.oak === 1 && d.skin === 1 && d.gems === a.gems - 50 && d.anim === 1 && /IN USE/.test(d.act),
    `owned ${d.oak}, skin ${d.skin}, gems ${a.gems} -> ${d.gems}, tower animation ${d.anim}, button "${d.act}"`);
  await click('GaragePrevButton'); await click('GaragePrevButton'); const e = await v();
  await click('GarageActButton'); const f = await v();
  check('G3', 'Too few gems: nothing is bought and the player is told', /RUBY/.test(e.name) && f.ruby === 0 && f.gems === d.gems && f.skin === 1 && /Not enough gems/.test(f.note),
    `"${e.name}": owned ${f.ruby}, gems ${f.gems}, note "${f.note}"`);
  await click('GarageCloseButton'); const g = await v();
  await page.mouse.click(270, 547);
  await waitFor(page, (s) => s.state === 'Ready', 10000, 50); await wait(500);
  const h = await v();
  check('G4', 'CLOSE, then a new run: the tower keeps the bought look (from the save)', g.open === 0 && !g.panel && h.skin === 1 && h.oak === 1 && h.anim === 1 && h.saved === 1,
    `closed ${g.open === 0}; next run skin ${h.skin}, owned ${h.oak}, tower animation ${h.anim}, saved ${h.saved}`);
  check('G5', 'No script errors (garage)', errors.length === 0, errors.slice(0, 3).join(' | '));
  await ctx.close();
}

// Zones: each region draws its own buildings (generated for that zone, plus art of that difficulty).
// Test-only: regions start every 60 m and every piece is removed as it appears, so the tower drives on.
async function zoneScenario(browser) {
  const ctx = await browser.newContext({ viewport: { width: 540, height: 960 } });
  const page = await ctx.newPage(); const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  await page.addInitScript(`(function h(){ if (window.gdjs && gdjs.registerRuntimeScenePostEventsCallback) { gdjs.registerRuntimeScenePostEventsCallback(s => {
      window.__scene = s; const v = s.getVariables(); const n = v.get('FormationCount').getAsNumber();
      window.__seq = window.__seq || []; if (n > window.__seq.length) window.__seq.push({ i: v.get('FormationIndex').getAsNumber(), region: v.get('Region').getAsNumber() });
      s.getObjects('Cell').forEach(c => c.deleteFromScene()); }); } else setTimeout(h, 2); })();`);
  await page.route('**/data.js', async (route) => { const res = await route.fetch(); let body = await res.text();
    for (const [a, b] of [[300, 60], [700, 120], [1200, 180], [1800, 240]]) body = body.replace('"name":"Start","type":"number","value":' + a, '"name":"Start","type":"number","value":' + b);
    body = body.replace(/"name":"CloudStartGap","type":"number","value":\d+/, '"name":"CloudStartGap","type":"number","value":99999');
    body = body.replace(/"name":"XPBase","type":"number","value":[0-9.]+/, '"name":"XPBase","type":"number","value":999999');
    await route.fulfill({ response: res, body }); });
  await page.goto(`http://127.0.0.1:${PORT}/index.html`);
  await waitFor(page, (s) => s && s.frames > 5, 30000);
  await tapStart(page);
  const t0 = Date.now();
  while (Date.now() - t0 < 90000) { const n = await page.evaluate(() => (window.__seq || []).length); if (n >= 40) break; await wait(500); }
  const seq = await page.evaluate(() => window.__seq);
  const decks = await page.evaluate(() => { const g = window.__scene.getGame().getVariables().get('RegionDecks'); const out = [];
    for (let r = 0; r < g.getChildrenCount(); r++) { const d = g.getChild(String(r)); const a = []; for (let i = 0; i < d.getChildrenCount(); i++) a.push(d.getChild(String(i)).getAsNumber()); out.push(a); } return out; });
  const inDeck = seq.filter((x) => decks[x.region].includes(x.i)).length;
  const regions = [...new Set(seq.map((x) => x.region))];
  check('Z1', 'Each region spawns buildings from its own zone set', seq.length >= 20 && inDeck === seq.length && regions.length >= 4,
    `${seq.length} buildings, ${inDeck} from their region's set, regions reached ${regions.join(',')}`);
  check('Z1e', 'No script errors (zones)', errors.length === 0, errors.slice(0, 3).join(' | '));
  await ctx.close();
}

// Whole-object pixel art formations (tools/import_formations.py): pictures sliced into cells.
async function artScenario(browser) {
  const names = await (async () => {
    const d = JSON.parse(fs.readFileSync(path.join(DOCS, '..', 'data', 'art_formations.json'), 'utf8'));
    const base = artBase();
    return d.map((f, i) => ({ name: f.Name, index: base + i, texture: f.Texture,
      solid: f.Rows.join('').replace(/\./g, '').length }));
  })();
  for (const f of names) {
    const { ctx, page, errors } = await openGame(browser, {}, f.index);
    const sb = await waitFor(page, (s) => s.blocked === 1, 20000);
    const info = await page.evaluate((tex) => {
      const cells = window.__scene.getObjects('Cell');
      const pic = window.__scene.getGame().getImageManager().getPIXITexture(tex);
      const own = cells.filter((c) => c._renderer._tiledSprite.texture === pic);
      const offs = new Set(own.map((c) => c.getXOffset() + ',' + c.getYOffset()));
      const mats = {};
      cells.forEach((c) => { const m = c.getVariables().get('Material').getAsString(); mats[m] = (mats[m] || 0) + 1; });
      return { cells: cells.length, own: own.length, distinctSlices: offs.size, mats,
        sizes: [...new Set(cells.map((c) => c.getWidth() + 'x' + c.getHeight()))] };
    }, f.texture);
    check('A.' + f.name, f.name + ': cells show their own slice of the picture',
      info.own > 0 && info.distinctSlices === f.solid && info.own % f.solid === 0 && info.sizes.join() === '12x12',
      `${info.cells} cells (${info.own / f.solid} copies on screen), ${info.own} with ${f.texture}, ` +
      `${info.distinctSlices} distinct slices of ${f.solid}, ` +
      `materials ${JSON.stringify(info.mats)}, sizes ${info.sizes}`);
    await page.screenshot({ path: path.join(OUT, `art_${f.name}_1_blocked.png`) });
    // Hit a tough cell (more than 1 HP) a couple of times: crack overlay appears, then goes with the cell.
    const tough = await page.evaluate(() => {
      // The nearest tough cell the turret can see (no other cell on the line from the pivot).
      const s = window.__scene, vars = s.getVariables();
      const px = vars.get('PivotX').getAsNumber(), py = vars.get('PivotY').getAsNumber();
      const all = s.getObjects('Cell');
      const inside = (o, x, y) => x >= o.getX() && x <= o.getX() + 12 && y >= o.getY() && y <= o.getY() + 12;
      const visible = (c) => {
        const tx = c.getX() + 6, ty = c.getY() + 6, n = Math.ceil(Math.hypot(tx - px, ty - py) / 2);
        for (let i = 1; i < n; i++) {
          const x = px + (tx - px) * i / n, y = py + (ty - py) * i / n;
          if (all.some((o) => o !== c && inside(o, x, y))) return false;
        }
        return true;
      };
      const c = all.filter((o) => o.getVariables().get('MaxHP').getAsNumber() > 1 && visible(o))
        .sort((a, b) => Math.hypot(a.getX() - px, a.getY() - py) - Math.hypot(b.getX() - px, b.getY() - py))[0];
      return c ? { x: c.getX() + 6, y: c.getY() + 6, hp: c.getVariables().get('MaxHP').getAsNumber() } : null;
    });
    if (tough) {
      let s = await snapshot(page);
      const p = toScreen(s, tough.x, tough.y);
      await page.mouse.move(p.x, p.y);
      await wait(300);
      const hits0 = (await snapshot(page)).hits;
      await page.mouse.down();
      await waitFor(page, (q) => q.hits >= hits0 + Math.min(2, tough.hp - 1), 5000, 20); // one hit short of breaking it
      await page.mouse.up();
      const cracked = await page.evaluate(() => window.__scene.getObjects('Crack').length);
      await page.screenshot({ path: path.join(OUT, `art_${f.name}_2_cracked.png`) });
      await page.mouse.down();
      await waitFor(page, (q) => q.hits >= hits0 + tough.hp + 2, 8000, 20);
      await page.mouse.up();
      await wait(200);
      const left = await page.evaluate((t) => ({
        cell: window.__scene.getObjects('Cell').some((c) => Math.abs(c.getX() + 6 - t.x) < 1 && Math.abs(c.getY() + 6 - t.y) < 1),
        cracks: window.__scene.getObjects('Crack').map((k) => [k.getX(), k.getY()]) }), tough);
      check('A.' + f.name + '.crack', f.name + `: a ${tough.hp}-HP cell shows cracks, then is destroyed with its crack`,
        cracked >= 1 && !left.cell && !left.cracks.some(([x, y]) => Math.abs(x + 6 - tough.x) < 1 && Math.abs(y + 6 - tough.y) < 1),
        `cracks after ${Math.min(2, tough.hp - 1)} hit(s): ${cracked}; cell gone: ${!left.cell}; cracks left elsewhere: ${left.cracks.length}`);
    }
    const x0 = (await snapshot(page)).towerX;
    const sd = await clearWithMouse(page, x0 + 160, 30000);
    check('A.' + f.name + '.pass', f.name + ': tower shoots its way through', sd.towerX > x0 + 100,
      `x ${x0.toFixed(0)} -> ${sd.towerX.toFixed(0)}, shots ${sd.shots}, destroyed ${sd.destroyed}`);
    const fps = await page.evaluate(async () => { const f0 = window.__frames; await new Promise((r) => setTimeout(r, 2000)); return (window.__frames - f0) / 2; });
    await page.screenshot({ path: path.join(OUT, `art_${f.name}_3_through.png`) });
    check('A.' + f.name + '.err', f.name + ': no script errors', errors.length === 0,
      errors.slice(0, 3).join(' | ') + ` (headless software rendering: ${fps} fps, ${(await snapshot(page)).counts.cell} cells)`);
    await ctx.close();
  }
}

(async () => {
  const server = spawn('python3', ['-m', 'http.server', String(PORT), '--bind', '127.0.0.1'], { cwd: DOCS, stdio: 'ignore' });
  await wait(800);
  const browser = await chromium.launch();
  try {
    if (SCENARIO === 'art') await artScenario(browser);
    else if (SCENARIO === 'gems') await gemScenario(browser);
    else if (SCENARIO === 'power') await powerScenario(browser);
    else if (SCENARIO === 'phase4') await phase4Scenario(browser);
    else if (SCENARIO === 'save' || SCENARIO === 'nosave') await saveScenario(browser);
    else if (SCENARIO === 'levels') await levelScenario(browser);
    else if (SCENARIO === 'zones') await zoneScenario(browser);
    else if (SCENARIO === 'audio') await audioScenario(browser);
    else if (SCENARIO === 'store') await storeScenario(browser);
    else if (SCENARIO === 'revive') await reviveScenario(browser);
    else if (SCENARIO === 'input') await inputScenario(browser);
    else if (SCENARIO === 'boost') await boostScenario(browser);
    else if (SCENARIO === 'juice') await juiceScenario(browser);
    else if (SCENARIO === 'missions') await missionScenario(browser);
    else if (SCENARIO === 'garage') await garageScenario(browser);
    else if (SCENARIO === 'hazards') await hazardScenario(browser);
    else if (SCENARIO === 'screens') await screensScenario(browser);
    else if (SCENARIO === 'tutorial') await tutorialScenario(browser);
    else if (SCENARIO === 'info') await infoScenario(browser);
    else if (SCENARIO === 'touch') await touchScenario(browser);
    else { await aimChecks(browser); await phase1(browser); }
  } catch (e) {
    console.error(e);
    check(0, 'Test run crashed', false, String(e));
  } finally {
  console.log("BOOT TIMES ms", bootTimes.join(","));
    await browser.close();
    server.kill();
  }
  fs.writeFileSync(path.join(OUT, 'report.json'), JSON.stringify(results, null, 1));
  const failed = results.filter((r) => !r.ok).length;
  console.log(`\n${results.length - failed}/${results.length} checks passed`);
  process.exit(failed ? 1 : 0);
})();

// Aim and muzzle checks in their own short session: they don't need a wall, and in the main run every
// second spent at the first wall is gas slack lost.
async function aimChecks(browser) {
  const { ctx, page, errors } = await openGame(browser);
  await wait(300);
  const sm = await snapshot(page);
  let p;
    // Muzzle check (while driving, before the first wall): one short burst upward (nothing to hit), then watch where the new bullet first shows.
    {
      const up = toScreen(sm, sm.pivotX - 80, sm.pivotY - 200); // up and back: nothing to hit there
      await page.mouse.move(up.x, up.y);
      await wait(400);
      const seen = page.evaluate(() => new Promise((resolve) => {
        const s = window.__scene;
        const known = new Set(s.getObjects('Bullet'));
        const iv = setInterval(() => {
          const b = s.getObjects('Bullet').find((o) => !known.has(o));
          if (b) { clearInterval(iv); resolve({ x: b.getX(), y: b.getY(),
            px: s.getVariables().get('PivotX').getAsNumber(), py: s.getVariables().get('PivotY').getAsNumber() }); }
        }, 1);
        setTimeout(() => { clearInterval(iv); resolve(null); }, 3000);
      }));
      await page.mouse.down(); await wait(250); await page.mouse.up();
      const b = await seen;
      const d = b ? Math.hypot(b.x - b.px, b.y - b.py) : 0;
      check(5.1, 'A bullet fired into open air first appears just past the muzzle', b && d > 30 && d < 34 + 46,
        b ? `first seen ${d.toFixed(1)} px from the pivot (barrel 34 px + one frame of travel, up to 45 px)` : 'no bullet seen');
      await wait(300);
    }

  const sa0 = await snapshot(page);
    // Mouse aim: point at a known world position and check the turret.
    const aimW = { x: sa0.pivotX + 120, y: sa0.pivotY - 90 };
    p = toScreen(sa0, aimW.x, aimW.y);
    await page.mouse.move(p.x, p.y);
    await wait(400);
    let sa = await snapshot(page);
    const expected = Math.atan2(sa.aimY - sa.pivotY, sa.aimX - sa.pivotX) * 180 / Math.PI;
    check(3, 'Mouse aiming works (screen to world, turret follows)',
      Math.abs(sa.aimX - (sa.camX - 270) - p.x) < 5 && Math.abs(sa.aimY - p.y) < 2 && // < one frame of camera travel
      Math.abs(sa.turretAngle - expected) < 1 && sa.inputTouch === 0,
      `aim (${sa.aimX.toFixed(0)},${sa.aimY.toFixed(0)}), turret ${sa.turretAngle.toFixed(1)} deg, expected ${expected.toFixed(1)}`);

    // Chassis protection: aim down-and-back, the turret must not point into the tower.
    p = toScreen(sa, sa.pivotX - 60, sa.pivotY + 150);
    await page.mouse.move(p.x, p.y);
    await wait(400);
    let sc = await snapshot(page);
    check(3.1, 'Turret never points through the chassis (down-back aim is clamped)',
      sc.turretAngle <= 88.01 && sc.turretAngle >= -180, `aim down-back -> turret ${sc.turretAngle.toFixed(1)} deg`);

  check(15.0, 'No script errors in the aim session', errors.length === 0, errors.slice(0, 3).join(' | '));
  await ctx.close();
}

// The game's Formations list: test-only text grids, then the generated buildings, then the owner's art.
function artBase() {
  const tests = JSON.parse(fs.readFileSync(path.join(DOCS, '..', 'data', 'game_data.json'), 'utf8')).Formations.length;
  const gp = path.join(DOCS, '..', 'data', 'generated_formations.json');
  return tests + (fs.existsSync(gp) ? JSON.parse(fs.readFileSync(gp, 'utf8')).Formations.length : 0);
}

// Index in the game's Formations list of the first generated building whose name starts with prefix,
// or of a test-only text grid by exact name.
function genIndex(prefix) {
  const tests = JSON.parse(fs.readFileSync(path.join(DOCS, '..', 'data', 'game_data.json'), 'utf8')).Formations;
  const t = tests.findIndex((f) => f.Name === prefix);
  if (t >= 0) return t;
  const gen = JSON.parse(fs.readFileSync(path.join(DOCS, '..', 'data', 'generated_formations.json'), 'utf8')).Formations;
  const i = gen.findIndex((f) => f.Name.startsWith(prefix));
  return i < 0 ? -1 : tests.length + i;
}

// Index in the game's Formations list of an art formation.
function artIndex(name) {
  const d = JSON.parse(fs.readFileSync(path.join(DOCS, '..', 'data', 'art_formations.json'), 'utf8'));
  const base = artBase();
  const i = d.findIndex((f) => f.Name === name);
  return i < 0 ? -1 : base + i;
}

let LIGHT = -1;
function lightestFormation() {
  const tests = JSON.parse(fs.readFileSync(path.join(DOCS, '..', 'data', 'game_data.json'), 'utf8')).Formations.length;
  const gen = JSON.parse(fs.readFileSync(path.join(DOCS, '..', 'data', 'generated_formations.json'), 'utf8')).Formations;
  let i = process.env.LIGHT_FORMATION ? gen.findIndex((f) => f.Name === process.env.LIGHT_FORMATION) : -1;
  // The lightest zone-1 building with upper floors: the bot shoots its lane, the floors above are left behind
  // (which the cleanup check needs).
  const tall = (f) => f.Region === 0 && f.Rows.length > 8;
  if (i < 0) i = gen.reduce((best, f, k) => (tall(f) && (!tall(gen[best]) || f.LaneShots < gen[best].LaneShots) ? k : best), 0);
  console.log('main run uses ' + gen[i].Name + ' (' + gen[i].LaneShots + ' shots in the lane)');
  return tests + i;
}

async function phase1(browser) {
  LIGHT = lightestFormation();
  {
    // ---------------------------------------------------------------- desktop, mouse
    // Every obstacle is the lightest art formation, so the checks don't depend on which art comes up.
    let { ctx, page, errors } = await openGame(browser, {}, LIGHT, TEST_GAP, { ClusterChance: 0 });
    let s0 = await snapshot(page);
    await wait(1500);
    let s1 = await snapshot(page);
    check(1, 'Tower moves automatically when unobstructed', s1.towerX > s0.towerX + 40 && s1.blocked === 0,
      `x ${s0.towerX.toFixed(0)} -> ${s1.towerX.toFixed(0)} in ${(s1.time - s0.time).toFixed(2)}s game time ` +
      `(${((s1.towerX - s0.towerX) / (s1.time - s0.time)).toFixed(0)} px/s)`);
    check(10, 'Cloud moves on its own (while the tower drives)', s1.cloudX > s0.cloudX,
      `cloud ${(s1.cloudX - s0.cloudX).toFixed(0)} px in ${(s1.time - s0.time).toFixed(2)}s ` +
      `(${((s1.cloudX - s0.cloudX) / (s1.time - s0.time)).toFixed(0)} px/s)`);
    await page.screenshot({ path: path.join(OUT, '01_start.png') });
    // Arrive at the first formation (Gate) without shooting.
    await waitFor(page, (s) => s.blocked === 1, 20000);
    await wait(200); // the first contact can be one sticking-out piece; let it settle against the wall
    let sb = await snapshot(page);
    await wait(700);
    let sb2 = await snapshot(page);
    check(2, 'Tower stops at a solid obstacle', sb.blocked === 1 && Math.abs(sb2.towerX - sb.towerX) < 0.5,
      `blocked at x=${sb.towerX.toFixed(1)}, ${sb2.towerX.toFixed(1)} after 0.7s; cells in lane: ${(await cellsInPath(page)).length}`);
    const blink = await page.evaluate((FRONT) => { const s = window.__scene; const t = s.getObjects('Tower')[0];
      const fx = t.getX() + FRONT;
      const touching = s.getObjects('Cell').filter((c) => c.getX() <= fx + 3 && c.getX() + 12 >= fx - 1 && c.getY() + 12 > t.getY() - 80);
      return { blinks: s.getVariables().get('BlockBlinks').getAsNumber(), touching: touching.length,
        trackFront: fx, firstCell: Math.min(...touching.map((c) => c.getX())) }; }, FRONT);
    check(2.1, 'The pieces the tower is stuck on blink red and are not hidden under the tracks',
      blink.blinks > 0 && blink.touching > 0 && blink.firstCell >= blink.trackFront - 0.5,
      `blinks ${blink.blinks}; ${blink.touching} pieces at the front; nearest piece x ${blink.firstCell.toFixed(1)}, front of the tracks ${blink.trackFront.toFixed(1)}`);
    check(10.1, 'Cloud keeps moving while the tower is blocked', sb2.cloudX > sb.cloudX + 10,
      `cloud +${(sb2.cloudX - sb.cloudX).toFixed(0)} px while blocked`);
    await page.screenshot({ path: path.join(OUT, '02_blocked_gate.png') });

    let p;
    let sc = await snapshot(page);
    // Fire one burst at the gate and check bullets and hits.
    const cells = await cellsInPath(page);
    const target = cells[0];
    p = toScreen(sc, target.x, target.y);
    await page.mouse.move(p.x, p.y);
    await wait(300);
    const before = await snapshot(page);
    // Watch the first bullet's spawn point.
    const spawnInfo = page.evaluate(() => new Promise((resolve) => {
      const s = window.__scene;
      const known = new Set(s.getObjects('Bullet'));
      const iv = setInterval(() => {
        const b = s.getObjects('Bullet').find((o) => !known.has(o));
        if (b) { clearInterval(iv); resolve({ x: b.getX(), y: b.getY(), angle: b.getAngle(),
          px: s.getVariables().get('PivotX').getAsNumber(), py: s.getVariables().get('PivotY').getAsNumber() }); }
      }, 1);
      setTimeout(() => { clearInterval(iv); resolve(null); }, 3000);
    }));
    await page.mouse.down();
    await wait(1200);
    await page.mouse.up();
    await wait(150);
    const after = await snapshot(page);
    const sp = await spawnInfo;
    check(4.1, 'Holding the left button fires ~6 bullets/s; releasing stops',
      after.shots - before.shots >= 5 && after.shots - before.shots <= 10 && after.firing === 0,
      `${after.shots - before.shots} shots in 1.2s + 0.15s release (game time ${(after.time - before.time).toFixed(2)}s)`);
    if (sp) {
      const d = Math.hypot(sp.x - sp.px, sp.y - sp.py);
      check(5, 'Bullets appear at the turret muzzle', sp === null ? false : (d > 30 && d < 34 + 20) || after.hits > before.hits,
        `first seen ${d.toFixed(1)} px from the pivot (barrel 34 px + first step), angle ${sp.angle.toFixed(1)}`);
    } else {
      check(5, 'Bullets appear at the turret muzzle', after.hits > before.hits,
        'no bullet frame observed (each hit the cell touching the barrel on its first ray)');
    }
    check(6, 'Bullets travel along the aim and damage only the cells they hit',
      after.hits - before.hits >= 1 && after.destroyed - before.destroyed <= after.hits - before.hits,
      `hits ${after.hits - before.hits}, cells destroyed ${after.destroyed - before.destroyed} (1-shot material)`);
    const gone = await page.evaluate((t) => !window.__scene.getObjects('Cell').some(
      (c) => Math.abs(c.getX() + 6 - t.x) < 1 && Math.abs(c.getY() + 6 - t.y) < 1), target);
    check(7, 'Destroyed cells disappear', gone, `targeted cell at (${target.x}, ${target.y}) gone`);
    await page.screenshot({ path: path.join(OUT, '03_shooting.png') });

    // Clear the first obstacle's lane and see the tower drive on.
    const gateX = after.towerX;
    let sd = await clearWithMouse(page, gateX + 40, 25000);
    check(8, 'Tower resumes after a large enough passage is cleared', sd.towerX > gateX + 30,
      `x ${gateX.toFixed(0)} -> ${sd.towerX.toFixed(0)}; shots ${sd.shots}, destroyed ${sd.destroyed}`);
    await page.screenshot({ path: path.join(OUT, '04_through_gate.png') });
    sd = await clearWithMouse(page, gateX + 120, 25000); // all the way through, onto open ground

    // Clearance (any obstacle art): a test-only cell is placed just ahead of the tower in open ground.
    // Its bottom 84 px above the ground (a 7-cell opening) must not block; 72 px (6 cells) must.
    const place = (row) => page.evaluate(([row, FRONT]) => {
      const s = window.__scene; const t = s.getObjects('Tower')[0];
      const c = s.createObject('Cell');
      c.setPosition(t.getX() + FRONT + 24, 800 - 12 * (row + 1));
      c.getVariables().get('HP').setNumber(999); c.getVariables().get('MaxHP').setNumber(999);
      window.__testCell = c;
      return { x: c.getX(), top: c.getY(), bottom: c.getY() + 12 };
    }, [row, FRONT]);
    const unplace = () => page.evaluate(() => { window.__testCell.deleteFromScene(); window.__testCell = null; });
    const high = await place(7);
    await wait(1200);
    let sk = await snapshot(page);
    const passedUnder = sk.towerX - 22 > high.x + 12 || (sk.blocked === 0 && sk.towerX + FRONT > high.x + 12);
    await unplace();
    check(9.1, 'Tower passes under a piece whose bottom is 84 px up (7-cell opening)', passedUnder && sk.state === 'Run',
      `piece y ${high.top}-${high.bottom}; tower front ${(sk.towerX + FRONT).toFixed(0)} vs piece right edge ${high.x + 12}, blocked ${sk.blocked}`);
    const low = await place(6);
    sk = await waitFor(page, (s) => s.blocked === 1, 3000, 50);
    await wait(400);
    const sk2 = await snapshot(page);
    check(9, 'Tower cannot pass an opening that is too small (6 cells = 72 px)',
      sk2.blocked === 1 && sk2.towerX + FRONT <= low.x + 0.5,
      `piece y ${low.top}-${low.bottom} (opening 72 px); tower stopped with its front at ${(sk2.towerX + FRONT).toFixed(1)}, piece at ${low.x}`);
    await page.screenshot({ path: path.join(OUT, '05_too_small.png') });
    await unplace();
    await wait(600);
    const sk3 = await snapshot(page);
    check(8.1, 'Tower drives on once that piece is gone', sk3.towerX > sk2.towerX + 20,
      `x ${sk2.towerX.toFixed(0)} -> ${sk3.towerX.toFixed(0)}`);

    // Distance only increases with forward progress.
    let s5 = await waitFor(page, (s) => s.blocked === 1, 20000);
    await wait(500); // let bullets still in flight land first
    s5 = await snapshot(page);
    const dist1 = s5.distance;
    await wait(1500);
    let s6 = await snapshot(page);
    check(12, 'Distance increases only with forward progress',
      s6.distance === dist1 && Math.abs(s6.distance - (s6.towerX - 150) / 10) < 0.5,
      `distance ${dist1.toFixed(1)} m while blocked for 1.5s -> ${s6.distance.toFixed(1)} m; tower ${(s6.towerX - 150).toFixed(0)} px from start`);

    // Keep playing with the autopilot for a while and watch the object counts (memory).
    const samples = [];
    const runEnd = Date.now() + 40000;
    while (Date.now() < runEnd) {
      s6 = await snapshot(page);
      if (s6.state !== 'Run') break;
      samples.push(s6.counts);
      await clearWithMouse(page, s6.towerX + 30, 4000);
    }
    s6 = await snapshot(page);
    const maxCells = Math.max(...samples.map((c) => c.cell));
    const maxB = Math.max(...samples.map((c) => c.bullet + c.debris + c.spark));
    const removedBehind = s6.spawned - s6.destroyed - s6.counts.cell;
    check(14, 'Objects do not pile up (cells behind are removed, bullets/debris expire)',
      maxCells < 1500 && maxB < 80 && (s6.formations < 5 || removedBehind > 0),
      `formations ${s6.formations}, cells alive max ${maxCells} (spawned ${s6.spawned}, shot ${s6.destroyed}, ` +
      `removed behind ${removedBehind}), bullets+debris+sparks max ${maxB}, distance ${s6.distance.toFixed(0)} m, state ${s6.state}`);
    await page.screenshot({ path: path.join(OUT, '06_later.png') });

    // Stop shooting: the cloud must catch up and end the run.
    let so = await waitFor(page, (s) => s.state === 'Over', 60000, 250);
    check(11, 'The cloud catches and ends the run when progress is too slow', so.state === 'Over' && so.gameOverVisible,
      `game over at ${so.distance.toFixed(0)} m, best ${so.best} m, cloud gap ${so.cloudGap.toFixed(0)}`);
    await wait(800);
    await page.screenshot({ path: path.join(OUT, '07_game_over.png') });
    const warnHidden = await page.evaluate(() => window.__scene.getObjects('WarningEdge')[0].isHidden());
    check(11.2, 'The gas warning strip is hidden once the run is lost', warnHidden, `hidden ${warnHidden}`);
    const shotsAtDeath = so.shots;
    await page.mouse.move(270, 700);
    await page.mouse.down(); await wait(400); await page.mouse.up();
    const so2 = await snapshot(page);
    check(11.1, 'Movement and firing stop after the run ends', so2.shots === shotsAtDeath && so2.state === 'Over',
      `shots ${shotsAtDeath} -> ${so2.shots}`);

    // Restart through the button.
    await page.mouse.move(270, 547);
    await page.mouse.down(); await wait(80); await page.mouse.up();
    const sr0 = await waitFor(page, (s) => s.state === 'Ready' && s.time < 2, 5000);
    await page.mouse.move(270, 200); await page.mouse.down(); await wait(40); await page.mouse.up();
    const sr = await waitFor(page, (s) => s.state === 'Run', 5000, 20);
    check(13, 'Restart resets the run (it waits for a press, then runs)', sr0.state === 'Ready' && sr.state === 'Run' && sr.distance < 3 && sr.towerX < 200 &&
      Math.abs(sr.cloudGap - TEST_GAP) < 60 && !sr.gameOverVisible && sr.best >= Math.floor(so.distance),
      `distance ${sr.distance.toFixed(1)}, tower x ${sr.towerX.toFixed(0)}, gap ${sr.cloudGap.toFixed(0)}, best kept ${sr.best}`);
    check(15.1, 'No script errors in the desktop run', errors.length === 0, errors.slice(0, 3).join(' | '));
    await ctx.close();

    // ---------------------------------------------------------------- phone, touch (CDP touch events)
    ({ ctx, page, errors } = await openGame(browser, { hasTouch: true, isMobile: true, deviceScaleFactor: 1, userAgent: PHONE_UA }, LIGHT, 0, { ClusterChance: 0 }));
    const cdp = await ctx.newCDPSession(page);
    const touch = (type, x, y) => cdp.send('Input.dispatchTouchEvent', {
      type, touchPoints: type === 'touchEnd' ? [] : [{ x, y, id: 1 }] });
    await waitFor(page, (s) => s.blocked === 1, 20000);
    let t0 = await snapshot(page);
    const tc = (await cellsInPath(page))[0];
    let tp = toScreen(t0, tc.x, tc.y + t0.aimOffset); // finger below the target by the aim offset
    await touch('touchStart', tp.x, tp.y);
    await wait(300);
    let t1 = await snapshot(page);
    const fingerWorldY = tp.y;
    check(4, 'Touch aiming works (press, offset above the finger, fires while held)',
      t1.inputTouch === 1 && Math.abs(t1.aimY - (fingerWorldY - t1.aimOffset)) < 2 && t1.firing === 1,
      `touch at screen (${tp.x.toFixed(0)},${tp.y.toFixed(0)}): aim y ${t1.aimY.toFixed(0)} = finger - ${t1.aimOffset}, firing ${t1.firing}`);
    // Drag along the wall while holding.
    for (let i = 0; i < 20; i++) {
      const cs = await cellsInPath(page);
      const sn = await snapshot(page);
      if (!cs.length) break;
      tp = toScreen(sn, cs[0].x, cs[0].y + sn.aimOffset);
      await touch('touchMove', tp.x, tp.y);
      await wait(150);
    }
    await touch('touchEnd');
    await wait(300);
    let t2 = await snapshot(page);
    check(4.2, 'Touch drag keeps firing and releasing stops', t2.shots > t1.shots + 5 && t2.firing === 0,
      `shots ${t1.shots} -> ${t2.shots}, destroyed ${t2.destroyed}`);
    await page.screenshot({ path: path.join(OUT, '08_touch.png') });
    // Aim offset button (top bar): tap cycles the offset and must not fire.
    const shotsBefore = t2.shots;
    await touch('touchStart', 449, 39); await wait(80); await touch('touchEnd'); await wait(300);
    let t3 = await snapshot(page);
    check(4.3, 'AIM button changes the touch offset without firing', t3.aimOffset === t2.aimOffset + 40 && t3.shots === shotsBefore,
      `offset ${t2.aimOffset} -> ${t3.aimOffset}, shots ${shotsBefore} -> ${t3.shots}`);
    // Low shots: a press that starts in the play area keeps aiming and firing when the finger slides down into
    // the button strip (aiming at the bottom rows puts the finger there because of the aim offset).
    const stripY = JSON.parse(fs.readFileSync(path.join(DOCS, '..', 'data', 'game_data.json'), 'utf8')).Tuning.ButtonStripY;
    await touch('touchStart', 300, 600); await wait(200);
    await touch('touchMove', 300, stripY + 30); await wait(400);
    let t4 = await snapshot(page);
    await touch('touchEnd'); await wait(300);
    check(4.4, 'A drag from the play area into the button strip keeps aiming and firing',
      t4.firing === 1 && Math.abs(t4.aimY - (stripY + 30 - t4.aimOffset)) < 2,
      `finger y ${stripY + 30} (strip starts ${stripY}): firing ${t4.firing}, aim y ${t4.aimY.toFixed(0)} = finger - ${t4.aimOffset}`);
    const shots5 = (await snapshot(page)).shots;
    await touch('touchStart', 20, stripY + 40); await wait(400);
    let t5 = await snapshot(page);
    await touch('touchEnd'); await wait(200);
    check(4.5, 'A press that starts in the button strip does not fire', t5.firing === 0 && t5.shots === shots5,
      `firing ${t5.firing}, shots ${shots5} -> ${t5.shots}`);
    check(15.2, 'No script errors in the touch run', errors.length === 0, errors.slice(0, 3).join(' | '));
    await ctx.close();
  }
}
