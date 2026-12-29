// Server Town: behind the first portal. Tiles, humming cabinets, and all the water The Cloud says it has backed up.
import { G, rnd } from './util.js'; import { block } from './shapes.js'; import { REALMS, ground } from './places.js';
const Z = REALMS.cloud;
/** Cabinets as big as houses. Which way round the edge, how far out, half width, half depth, height. */
const TOWERS = [[0.35, 31, 3.4, 1.7, 8], [0.95, 32, 2.4, 1.5, 10.5], [2.2, 32, 2.6, 1.5, 9], [2.8, 31, 3.4, 1.7, 7], [3.5, 32, 2.4, 1.6, 11], [4.1, 31.5, 3.6, 1.6, 7.5], [4.75, 32, 4, 1.7, 12], [5.4, 31.5, 3, 1.6, 8.5], [6, 32, 2.4, 1.5, 9.5]];
export function servers(W, scene, { SPRING }) {
  const lights = [], solid = (m, x, z, yaw, o, drop = 0.3) => { const y = ground(x, z); m.position.set(x, y - drop, z); m.rotation.y = yaw; scene.add(m); W.cols.push({ x, z, yaw, y: y - 2, ...o, top: y + o.h }); return y; };
  for (const [a, d, hx, hz, h] of TOWERS) { const x = Z.x + Math.cos(a) * d, z = Z.z + Math.sin(a) * d, yaw = Math.atan2(Z.x - x, Z.z - z); solid(block('servers', hx, hz, h), x, z, yaw, { box: [hx, hz], r: Math.hypot(hx, hz), h: h - 0.3 }); }
  for (let i = 0; i < 5; i++) { const a = 0.6 + i * 1.257, x = Z.x + Math.cos(a) * 22, z = Z.z + Math.sin(a) * 22; const y = solid(block('post', 0, 0, 3.4), x, z, 0, { r: 0.16, h: 3.4 }, 0); lights.push([x, y + 3.1, z, 13, 0.7, 1.2, 1.7]); }
  /* two hydrants for when it's quiet, and two barrels it can't get at */ for (const s of [-1, 1]) { SPRING(Z.x + s * 17, Z.z - 9, 'hydrant'); SPRING(Z.x + s * 15, Z.z + 11, 'barrel'); }
  return { lights, step(dt) { const P = G.player.pos; if (Math.hypot(P.x - Z.x, P.z - Z.z) > 90) return; if (rnd() < dt * 2) { const [a, d, , , h] = TOWERS[Math.floor(rnd(TOWERS.length))], x = Z.x + Math.cos(a) * (d - 2), z = Z.z + Math.sin(a) * (d - 2); G.fx.sparks({ x, y: ground(x, z) + rnd(1, h), z }, 3, 3, [0.4, 1, 1.6]); } } };
}
