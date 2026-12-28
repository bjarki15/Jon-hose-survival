// Rubble Row: what is left of a street, north of the Boiler District, and the eight ball that is stuck in the way until The Slayer is gone.
import * as THREE from 'three'; import { G, V, rnd } from './util.js'; import { block } from './shapes.js'; import { ROW, BRIDGE } from './world.js'; import { ballTex } from './pool.js'; import { play } from './audio.js';
/** Houses with a side missing. x and z from the middle, half width, half depth, height, turn, which walls still stand (front, back, left, right). */
const RUINS = [[-9, -9, 4.2, 3.4, 5.2, 0.12, '0111'], [8, -13, 5, 3, 6.4, -0.1, '0110'], [13, 4, 3.4, 4.4, 4.6, 0.05, '1101'], [-15, 7, 3.6, 3.2, 3.8, -0.3, '1010'], [2, 11, 4.4, 3, 5, 0.2, '0111']];
export function rubbleRow(W, scene, { ground, SPRING }) {
  const lights = [];
  for (const [dx, dz, hx, hz, h, yaw, walls] of RUINS) { const x = ROW.x + dx, z = ROW.z + dz, s = Math.sin(yaw), c = Math.cos(yaw); [[0, hz, hx, 0], [0, -hz, hx, 0], [-hx, 0, hz, Math.PI / 2], [hx, 0, hz, Math.PI / 2]].forEach(([a, b, len, turn], i) => { if (walls[i] !== '1') return; const wx = x + a * c + b * s, wz = z - a * s + b * c, y = ground(wx, wz), m = block('ruin', len, 0, h), t = yaw + turn; m.position.set(wx, y - 0.4, wz); m.rotation.y = t; scene.add(m); W.cols.push({ x: wx, z: wz, yaw: t, box: [len, 0.32], r: len + 0.3, y: y - 2, top: y + m.low }); }); }
  for (const [dx, dz] of [[-10, 18], [3, -2], [18, -8]]) { const x = ROW.x + dx, z = ROW.z + dz, y = ground(x, z), m = block('post', 0, 0, 3.4); m.position.set(x, y, z); m.rotation.set(rnd(-0.12, 0.12), 0, rnd(-0.12, 0.12)); scene.add(m); W.cols.push({ x, z, r: 0.16, y: y - 1, top: y + 3.4 }); lights.push([x, y + 3.1, z, 12, 1.7, 1.1, 0.55]); }
  SPRING(ROW.x - 3, ROW.z + 3.5, 'hydrant');
  // ---------- the eight ball
  const R = 4.3, Z0 = -42.5, y0 = ground(BRIDGE, Z0) + R - 0.15, m = new THREE.Mesh(new THREE.SphereGeometry(R, 48, 32), new THREE.MeshStandardMaterial({ map: ballTex(7, 8), roughness: 0.22 })); m.castShadow = m.receiveShadow = true; scene.add(m); const col = { x: BRIDGE, z: Z0, r: R + 0.35, y: -5, top: 60, eight: 1 }; let t = -1, near = 0;
  /** t: seconds since it started to roll. */
  const put = () => { const k = Math.max(0, t), d = k * k * 1.6, y = Math.max(-R * 2.2, d < 4 ? y0 : y0 - (d - 4) ** 1.5 * 0.28); m.position.set(BRIDGE + d, y, Z0); m.rotation.set(-0.08, 0.12, 0); /* the number faces the district */ m.rotateOnWorldAxis(new THREE.Vector3(0, 0, 1), -d / R); m.visible = y > -R * 1.6; }; put();
  return { lights,
    open(on, now) { const i = W.cols.indexOf(col); if (on && i >= 0) W.cols.splice(i, 1); if (!on && i < 0) W.cols.push(col); if (!on) t = -1; else if (now) t = 99; else if (t < 0) { t = 0; play('creak'); G.fx.shake(0.4); } put(); },
    step(dt) { if (t >= 0 && t < 12) { const was = m.position.y; t += dt; put(); if (was > 1 && m.position.y <= 1) { G.fx.splash(V(m.position.x, 0.2, Z0), 90, 14); play('slam'); G.fx.shake(0.5); } } const P = G.player.pos; if (t < 0 && Math.hypot(P.x - BRIDGE, P.z - Z0) < R + 4 && G.t > near) { near = G.t + 25; G.ui.say('A very big eight ball. Somebody here takes pool far too seriously.', 1); } } };
}
