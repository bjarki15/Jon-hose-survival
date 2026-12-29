// What Jon has on him that does something by itself: a cloud of his own.
import { G, V, damp, rnd } from './util.js'; import { UPGRADES } from './rules.js'; import { shape } from './shapes.js'; import { play } from './audio.js'; import { bolt } from './big.js';
let cl = null, cd = 2; const at = V();
/** It hangs a little behind him and rains on nobody in particular. */
const cloud = (dt) => {
  const P = G.player, D = UPGRADES.storm, on = P.ups.storm && !P.dead; if (!on) { if (cl) cl.visible = false; return; } if (!cl) { cl = shape('cloudlet'); cl.castShadow = false; G.scene.add(cl); cl.position.copy(P.pos).setY(P.pos.y + 3); }
  cl.visible = true; at.set(P.pos.x - Math.sin(P.yaw) * 0.9, P.pos.y + 2.75 + Math.sin(G.t * 1.7) * 0.12, P.pos.z - Math.cos(P.yaw) * 0.9); if (cl.position.distanceTo(at) > 20) cl.position.copy(at); for (const k of 'xyz') cl.position[k] = damp(cl.position[k], at[k], 4, dt); cl.scale.setScalar(0.5 + 0.12 * P.ups.storm); cl.rotation.y = Math.sin(G.t * 0.4) * 0.4; if (rnd() < dt * 5) G.fx.water.add(cl.position.x + rnd(-0.4, 0.4), cl.position.y - 0.3, cl.position.z + rnd(-0.3, 0.3), 0, -2, 0, 0.02, 0, 0.6, 0.7, 0.9, 1, 0.7, 12, 0, 0, 0.08);
  if ((cd -= dt) > 0) return; const B = G.boss, near = (p) => Math.hypot(p.x - P.pos.x, p.z - P.pos.z); let best = null, d = D.reach; for (const e of G.enemies) if (!e.dead && !e.under && near(e.pos) < d) { d = near(e.pos); best = e; } const boss = !best && B?.alive && !['enter', 'leave', 'rage'].includes(B.state) && near(B.pos) < D.reach; if (!best && !boss) { cd = 0.3; return; } cd = D.cd; const p = V((best || B).pos.x, (best || B).pos.y + 1, (best || B).pos.z); bolt(cl.position, p, 0.25, 2); play('zap', 0.7); G.fx.sparks(p, 12, 6, [0.5, 0.9, 1.6]); G.fx.light(p.x, p.y + 1, p.z, 10, 0x8fc4ff, 2.6, 0.2); if (best) best.hurt(P.by('storm'), 0, 0, 0, 0); else B.hit(P.by('storm') * 0.7, 1);
};
export const stepGear = (dt) => { cloud(dt); };
