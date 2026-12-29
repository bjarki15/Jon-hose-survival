// The Boiler District, behind the second portal. It's always after dark: works along the edge, chimneys, and an open yard in the middle with a pool table on it.
import { G, V, rnd } from './util.js'; import { spawnProp } from './assets.js'; import { block } from './shapes.js'; import { REALMS, ground } from './places.js';
const Z = REALMS.slayer;
/** x and z from the middle, half width, half depth, height, turn. */
const BLOCKS = [[-27, -17, 5, 3.6, 7.5, 0.5], [-8, -32, 6.5, 3.2, 5.4, 0.1], [15, -29, 5, 3.4, 6.6, -0.35], [31, -9, 3.2, 5.5, 8.5, -0.1], [-31, 9, 3.4, 5, 5.8, 0.12], [30, 14, 3.2, 4.6, 7, 0.3], [-20, 27, 5, 3.2, 6.2, -0.55]];
const STACKS = [[-20, -26, 13], [24, -22, 16], [33, 2, 12], [-33, -4, 11], [20, 27, 13]];
export function district(W, scene, { SPRING }) {
  const smoke = [], lights = [], put = (m, dx, dz, yaw, o, drop) => { const x = Z.x + dx, z = Z.z + dz, y = ground(x, z); m.position.set(x, y - drop, z); m.rotation.y = yaw; scene.add(m); W.cols.push({ x, z, yaw, y: y - 2, ...o, top: y + o.h }); return [x, y, z]; };
  for (const [dx, dz, hx, hz, h, yaw] of BLOCKS) put(block('works', hx, hz, h), dx, dz, yaw, { box: [hx, hz], r: Math.hypot(hx, hz), h: h - 0.3 }, 0.3);
  for (const [dx, dz, h] of STACKS) { const [x, y, z] = put(block('stack', 1, 1, h), dx, dz, 0, { r: 1.15, h: h - 0.3 }, 0.3); smoke.push(V(x, y + h, z)); }
  put(spawnProp('cistern'), 2, -23, 0, { box: [4, 1.4], r: 4.3, h: 9 }, 0);
  for (const [dx, dz] of [[-12, -14], [13, -14], [19, 6], [-19, 5], [-8, 21], [9, 21]]) { const [x, y, z] = put(block('post', 0, 0, 3.4), dx, dz, 0, { r: 0.16, h: 3.4 }, 0); lights.push([x, y + 3.1, z, 14, 2.2, 1.1, 0.4]); }
  for (const s of [-1, 1]) { SPRING(Z.x + s * 16, Z.z - 6, 'hydrant'); SPRING(Z.x + s * 14, Z.z + 13, 'barrel'); }
  return { lights, step(dt) { const P = G.player.pos; if (Math.hypot(P.x - Z.x, P.z - Z.z) < 120) for (const s of smoke) if (rnd() < dt * 5) G.fx.smoke.add(s.x + rnd(-0.4, 0.4), s.y, s.z + rnd(-0.4, 0.4), rnd(0.5, 1.4), rnd(1.6, 2.6), rnd(-0.3, 0.3), 0.7, 0.8, rnd(3, 4.5), 0.16, 0.15, 0.17, 0.34, 0, 0.2); } };
}
