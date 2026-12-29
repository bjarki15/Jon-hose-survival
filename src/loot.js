// What falls out of things when they break. It lies where it fell until Jon comes for it: the hose reaches a good thirty metres, and the hydrant in the middle never runs dry, so without this he could stand there and water his way to everything on the island.
import { G, V, clamp, rnd } from './util.js'; import { ITEMS, LOOT, UPGRADES } from './rules.js'; import { shape } from './shapes.js'; import { play } from './audio.js';
G.loot = []; let told = 0; const t1 = V();
const grow = (l) => l.m.scale.setScalar(Math.min(1.5, 0.85 + l.n * 0.09));
export const loot = {
  /** Puts n of k on the ground. from: how high up it comes from. r: how thick the thing is, so it lands beside it, on Jon's side, and not inside. Joins what already lies there. */
  drop(k, n, x, z, from = 0.8, still = 0, r = 0) {
    if (!(n > 0) || !ITEMS[k]) return; if (!still) { const P = G.player.pos, a = r ? Math.atan2(P.z - z, P.x - x) + rnd(-0.6, 0.6) : rnd(6.28), q = r + rnd(0.4, 0.9); x += Math.cos(a) * q; z += Math.sin(a) * q; } const o = G.loot.find((l) => l.k === k && !l.fly && Math.hypot(l.x - x, l.z - z) < 1.7); if (o) { o.n += n; grow(o); o.hop = 1; return; }
    const m = shape('loot_' + k), y = Math.max(0, G.world.ground(x, z)), l = { k, n, x, z, y, h: still ? 0 : from, v: still ? 0 : 3, hop: 0, fly: 0, t: rnd(6), m }; m.rotation.y = rnd(6.28); G.scene.add(m); grow(l); G.loot.push(l); if (G.loot.length > LOOT.max) this.remove(G.loot[0]);
    if (!told && !still && Math.hypot(x - G.player.pos.x, z - G.player.pos.z) > LOOT.reach + 1) { told = 1; G.ui.say('It’s lying where it fell. You’ll have to go and get it.'); }
  },
  remove(l) { G.scene.remove(l.m); G.loot.splice(G.loot.indexOf(l), 1); },
  step(dt) {
    const P = G.player, reach = LOOT.reach + P.ups.magnet * UPGRADES.magnet.reach; for (const l of [...G.loot]) { l.t += dt; l.hop = Math.max(0, l.hop - dt * 4); if (l.h > 0 || l.v > 0) { l.v -= 16 * dt; l.h += l.v * dt; if (l.h <= 0) l.h = l.v = 0; }
      const d = Math.hypot(l.x - P.pos.x, l.z - P.pos.z); if (!P.dead && !l.h && d < reach && Math.abs(P.pos.y - l.y) < 3.5) l.fly = 1; if (l.fly && (P.dead || d > reach * 2)) { l.fly = 0; l.y = Math.max(0, G.world.ground(l.x, l.z)); }
      if (l.fly) { l.fly += dt * 3; const s = Math.min(d, 5 * l.fly * l.fly * dt); if (d > 0.01) { l.x += (P.pos.x - l.x) / d * s; l.z += (P.pos.z - l.z) / d * s; } l.y += (P.pos.y + 0.9 - l.y) * Math.min(1, dt * 7); if (d - s < 0.7) { this.remove(l); play('take'); G.gain(l.k, l.n, t1.set(l.x, l.y, l.z).clone()); continue; } }
      l.m.position.set(l.x, l.y + l.h + 0.06 + Math.sin(l.t * 2.4) * 0.05 + l.hop * 0.25, l.z); l.m.rotation.y += dt * (l.fly ? 9 : 0.7); if (rnd() < dt * 2.2 && d < 50) G.fx.glow.add(l.x + rnd(-0.3, 0.3), l.y + 0.2, l.z + rnd(-0.3, 0.3), 0, rnd(0.7, 1.5), 0, 0.05, 0, 0.9, 1.3, 1, 0.4, 0.8); }
  },
  save() { const r = (v) => Math.round(v * 100) / 100; return G.loot.map((l) => [l.k, l.n, r(l.x), r(l.z)]); },
  load(L) { for (const l of [...G.loot]) this.remove(l); for (const q of Array.isArray(L) ? L : []) if (Array.isArray(q) && q.slice(1).every(Number.isFinite)) this.drop(q[0], Math.floor(q[1]), q[2], q[3], 0, 1); },
};
G.drop = (...a) => loot.drop(...a);
