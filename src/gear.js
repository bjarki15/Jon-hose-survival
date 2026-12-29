// What Jon has on him that does something by itself: a cloud of his own, and a second jet.
import { G, V, damp, rnd } from './util.js'; import { UPGRADES } from './rules.js'; import { shape } from './shapes.js'; import { play } from './audio.js'; import { bolt } from './big.js'; import { Stream } from './hose.js';
let cl = null, cd = 2; const at = V();
/** It hangs a little behind him and rains on nobody in particular. */
const cloud = (dt) => {
  const P = G.player, D = UPGRADES.storm, on = P.ups.storm && !P.dead; if (!on) { if (cl) cl.visible = false; return; } if (!cl) { cl = shape('cloudlet'); cl.castShadow = false; G.scene.add(cl); cl.position.copy(P.pos).setY(P.pos.y + 3); }
  cl.visible = true; at.set(P.pos.x - Math.sin(P.yaw) * 0.9, P.pos.y + 2.75 + Math.sin(G.t * 1.7) * 0.12, P.pos.z - Math.cos(P.yaw) * 0.9); if (cl.position.distanceTo(at) > 20) cl.position.copy(at); for (const k of 'xyz') cl.position[k] = damp(cl.position[k], at[k], 4, dt); cl.scale.setScalar(0.5 + 0.12 * P.ups.storm); cl.rotation.y = Math.sin(G.t * 0.4) * 0.4; if (rnd() < dt * 5) G.fx.water.add(cl.position.x + rnd(-0.4, 0.4), cl.position.y - 0.3, cl.position.z + rnd(-0.3, 0.3), 0, -2, 0, 0.02, 0, 0.6, 0.7, 0.9, 1, 0.7, 12, 0, 0, 0.08);
  if ((cd -= dt) > 0) return; const B = G.boss, near = (p) => Math.hypot(p.x - P.pos.x, p.z - P.pos.z); let best = null, d = D.reach; for (const e of G.enemies) if (!e.dead && !e.under && near(e.pos) < d) { d = near(e.pos); best = e; } const boss = !best && B?.alive && !['enter', 'leave', 'rage'].includes(B.state) && near(B.pos) < D.reach; if (!best && !boss) { cd = 0.3; return; } cd = D.cd; const p = V((best || B).pos.x, (best || B).pos.y + 1, (best || B).pos.z); bolt(cl.position, p, 0.25, 2); play('zap', 0.7); G.fx.sparks(p, 12, 6, [0.5, 0.9, 1.6]); G.fx.light(p.x, p.y + 1, p.z, 10, 0x8fc4ff, 2.6, 0.2); if (best) best.hurt(P.by('storm'), 0, 0, 0, 0); else B.hit(P.by('storm') * 0.7, 1);
};
/** Off the side of the nozzle, at the next one along: whoever is closest and isn't already getting it from the first. */
let two = null; const dir = V(), none = V();
const twin = (dt) => {
  const P = G.player, D = UPGRADES.twin, B = G.boss; if (!P.ups.twin) { if (two) two.tube.mesh.visible = false; return; } two ||= new Stream(G.scene); let on = false; const m = P.muzzle;
  if (P.firing && !P.dead) { let best = null, bd = D.reach; for (const e of G.enemies) { if (e.dead || e.under) continue; const x = e.pos.x - m.x, z = e.pos.z - m.z, l = Math.hypot(x, z) || 1, first = (x * P.aim.x + z * P.aim.z) / (l * (Math.hypot(P.aim.x, P.aim.z) || 1)) > 0.985; const d = l + (first ? 7 : 0); if (d < bd) { bd = d; best = at.set(e.pos.x, e.pos.y + e.h * 0.6, e.pos.z); } } if (!best && B?.alive && B.core && B.state !== 'enter' && B.core.distanceTo(m) < 34) best = at.copy(B.core); if (best) { dir.copy(best).sub(m); const l = dir.length(), tm = l / 38; dir.y += 5.5 * tm * tm; dir.normalize(); on = true; } }
  two.emit(dt, on, m, dir, none, 0.75); if (on || two.nodes.length) two.step(dt, (n, x, y, z) => G.water(n, x, y, z, 'twin')); else two.tube.mesh.visible = false;
};
export const stepGear = (dt) => { cloud(dt); twin(dt); };
