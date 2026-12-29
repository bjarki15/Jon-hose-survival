// Opens the game in a real browser and gives the tests hands: run time, look at things, press keys. Needs Playwright. SHOTS=folder keeps pictures.
import { createRequire } from 'node:module'; import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import assert from 'node:assert/strict';
const require = createRequire(import.meta.url), { chromium } = require('playwright'), ROOT = path.resolve(import.meta.dirname, '..'), SHOTS = process.env.SHOTS;
const TYPE = { html: 'text/html', js: 'text/javascript', css: 'text/css', glb: 'model/gltf-binary', jpg: 'image/jpeg', mp3: 'audio/mpeg' };
const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html')); if (!f.startsWith(ROOT) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': TYPE[f.split('.').pop()] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(0); await new Promise((r) => srv.once('listening', r));
export const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'] }), p = await b.newPage({ viewport: { width: 1280, height: 720 } }), errs = []; p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => { if (m.type() === 'error' || /THREE.*(error|warn)/i.test(m.text())) errs.push(m.text()); });
export const shot = async (n) => { if (SHOTS) { await p.evaluate(() => { G.frame(0.016); }); await p.screenshot({ path: `${SHOTS}/${n}.png`, timeout: 120000 }); } };
/** Runs the game for so many seconds as fast as it will go. */
export const run = (s) => p.evaluate((s) => { for (let i = 0; i < s * 30; i++) G.frame(1 / 30, false); }, s);
export const get = (f) => p.evaluate(f), ok = (n, v) => { assert.ok(v, n); console.log('ok', n); };
/** Stand this far from something and look straight at it. */
export const face = (what, dist, h = 0.8) => p.evaluate(([what, dist, h]) => { const o = new Function('return ' + what)(), P = G.player; let a = 0; for (let i = 0; i < 24; i++) { a = i / 24 * 6.283; const q = P.pos.clone().set(o.x + Math.sin(a) * dist, 0, o.z + Math.cos(a) * dist); q.y = G.world.ground(q.x, q.z); if (q.y > 0.3 && !G.world.at(q.x, q.y + 0.5, q.z, 0.7) && Math.abs(q.y - o.y) < 1) { P.pos.copy(q); break; } } P.vel.set(0, 0, 0); G.cam.snap(); I_look(o, h); G.frame(0.03, false); I_look(o, h); G.frame(0.03, false); }, [what, dist, h]);
/** Puts him here, looking that way. */
export const at = (x, z, yaw = 0, pitch = -0.1) => p.evaluate(([x, z, yaw, pitch]) => { const P = G.player; P.pos.set(x, 0, z); P.pos.y = G.world.floor(x, z, 50); P.vel.set(0, 0, 0); I.yaw = yaw; I.pitch = pitch; G.cam.snap(); G.frame(0.03, false); }, [x, z, yaw, pitch]);
/** On the other side of this portal, next to what stands in the middle of the place. */
export const over = (id, d = 3) => p.evaluate(([id, d]) => { const W = G.world, P = G.player; G.opened.add(id); W.portals.set(G.opened); const o = W.portals.all.find((q) => q.k === 'stage' && q.id === id); P.pos.set(o.x, 0, o.z + d); P.pos.y = W.floor(o.x, o.z + d, 50); P.vel.set(0, 0, 0); G.cam.snap(); I_look({ x: o.x, y: o.y, z: o.z }, 1); G.frame(0.03, false); }, [id, d]);
export const boot = async () => {
  await p.goto(`http://localhost:${srv.address().port}/?test`); await p.waitForFunction(() => window.G?.state === 'title', null, { timeout: 180000 });
  await p.evaluate(async () => { G.manual = true; const { I } = await import('./src/input.js'); window.I = I; window.I_look = (o, h) => { for (let i = 0; i < 6; i++) { const e = G.cam.eye, dx = o.x - e.x, dz = o.z - e.z, dy = o.y + h - e.y; I.yaw = Math.atan2(-dx, -dz); I.pitch = Math.atan2(dy, Math.hypot(dx, dz)); G.cam.update(1); } }; });
};
/** Runs a test and always closes the browser after it. */
export const play = async (f) => { try { await boot(); await f(); assert.deepEqual(errs, []); console.log('ok no errors in the console'); } catch (e) { console.error(e); console.error(errs.slice(0, 5).map((x) => x.slice(0, 900))); await shot('failed').catch(() => { }); process.exitCode = 1; } finally { await b.close(); srv.close(); } };
