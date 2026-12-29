// Where everything is: the island, the six portals on it, and the places behind them. Only numbers and heights, so it can be tested without a browser.
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), lerp = (a, b, t) => a + (b - a) * t, sstep = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const hash = (x, z) => { const s = Math.sin(x * 127.1 + z * 311.7) * 43758.5453; return s - Math.floor(s); };
export const noise = (x, z) => { const i = Math.floor(x), j = Math.floor(z); let f = x - i, g = z - j; f = f * f * (3 - 2 * f); g = g * g * (3 - 2 * g); return lerp(lerp(hash(i, j), hash(i + 1, j), f), lerp(hash(i, j + 1), hash(i + 1, j + 1), f), g); };

/** The portals, in the order they are meant to be opened. r: how far its owner's taste has spread over the island. key: the recipe that opens it. */
export const PORTALS = [
  { id: 'cloud', n: 1, x: -16, z: 66, r: 20, name: 'The Cloud', key: 'mast', col: '#58d0ff' },
  { id: 'slayer', n: 2, x: 92, z: -8, r: 27, name: 'The Slayer', key: 'table', col: '#ff8a3c' },
  { id: 'ass', n: 3, x: 76, z: 88, r: 25, name: 'Ass Man', key: 'throne', col: '#ffd24a' },
  { id: 'quake', n: 4, x: -108, z: -46, r: 29, name: 'The Quakewalker', key: 'drum', col: '#ff9d57' },
  { id: 'crack', n: 5, x: 54, z: -98, r: 26, name: 'The Crackler', key: 'rod', col: '#8fb2ff' },
  { id: 'weave', n: 6, x: -158, z: 112, r: 24, name: 'The Memeweaver', key: 'screen', col: '#d59bff' },
];
/** What is behind them, far enough out at sea that nobody sees one from another. who: the first of these lives there, the others drop in; later: once the boss is beaten. light: how much daylight there is, whatever the time. sky: the colour above and at the horizon. */
export const REALMS = {
  cloud: { id: 'cloud', name: 'Server Town', x: 0, z: 540, r: 40, top: 1.7, who: ['toad', 'mook'], light: 0.5, sky: ['#26364f', '#7d92ab'] },
  slayer: { id: 'slayer', name: 'The Boiler District', x: 540, z: 0, r: 42, top: 1.7, who: ['pyro', 'mook'], later: ['rubbler', 'pyro', 'mook'], light: 0.16, sky: ['#140d1c', '#6b3322'] },
  ass: { id: 'ass', name: 'Cloudline', x: 0, z: -540, r: 38, top: 9, who: ['bidet', 'gasbag', 'gasbag', 'mook'], light: 1, sky: ['#2f7fdc', '#a6ccee'] },
  quake: { id: 'quake', name: 'Rubble Row', x: -540, z: 0, r: 44, top: 1.7, who: ['rubbler', 'charger', 'mook'], later: ['digger', 'rubbler', 'charger', 'mook'], light: 0.42, sky: ['#4a3238', '#d08a52'] },
  crack: { id: 'crack', name: 'The Grid', x: 540, z: 540, r: 44, top: 1.7, who: ['pyro', 'rubbler', 'mook'], later: ['spark', 'digger', 'pyro', 'mook'], light: 0.12, sky: ['#070b22', '#38489c'] },
  weave: { id: 'weave', name: 'The Loom', x: 540, z: -540, r: 44, top: 1.7, who: ['toad', 'pyro', 'mook'], later: ['stalker', 'spark', 'digger', 'mook'], light: 0.2, sky: ['#160a2c', '#7a3c9e'] },
};
/** Holy water in the middle, ten hydrants round the island. */ export const SPRINGS = [[0, 0, 'holy'], ...[[38, -34], [-46, -14], [-38, 38], [36, 42], [-14, -58], [118, 40], [-92, 26], [-52, -112], [22, 118], [112, -58]].map((p) => [...p, 'hydrant'])];
/** Where Jon lives: the middle of the house and garage together, and the yard, half as wide and deep. */ export const HOME = { x: 0, z: -21, y: 1.32, w: 10.4, d: 6.4 };
export const POND = { x: -58, z: -72, r: 17 };
/** Where Beggo sells things, a little way off the path east, and where he parks when he's paid to stay the night. */ export const TRUCK = { x: 49, z: -7, yaw: -1.35, home: [21, -9, 0.35] };
/** A dog sits here. */ export const STRAY = { x: -39, z: -61 };
/** The sandbar out to the last portal. */ const BAR = [[-118, 88], [-140, 101]];
const seg = (x, z, [ax, az], [bx, bz]) => { const t = clamp(((x - ax) * (bx - ax) + (z - az) * (bz - az)) / ((bx - ax) ** 2 + (bz - az) ** 2)); return Math.hypot(x - ax - t * (bx - ax), z - az - t * (bz - az)); };

const [, , ASS, QUAKE, , WEAVE] = PORTALS;
/** How high the island is at this point. The sea is at 0. */
export function island(x, z) {
  const r = Math.hypot(x, z * 1.04), a = Math.atan2(z, x), edge = 160 + 9 * Math.sin(a * 3 + 0.7) + 6 * Math.sin(a * 5 + 2.2) + 4 * Math.sin(a * 9 + 1), k = sstep(edge, edge - 30, r); let h = -3;
  if (k > 0) {
    const hill = (noise(x * 0.028 + 9, z * 0.028) * 0.72 + noise(x * 0.075, z * 0.075 + 4) * 0.28) * 15 - 5.4; let flat = sstep(16, 42, r);
    for (const [sx, sz] of SPRINGS) if (sx || sz) flat = Math.min(flat, 0.25 + 0.75 * sstep(4, 16, Math.hypot(x - sx, z - sz)));
    for (const p of PORTALS) flat = Math.min(flat, 0.12 + 0.88 * sstep(p.r * 0.62, p.r * 1.15, Math.hypot(x - p.x, z - p.z)));
    h += 4.3 * k + Math.max(0, hill) * flat * k * k;
    /* Ass Man has to be higher up than everybody else */ h += 6.5 * sstep(ASS.r, ASS.r - 10, Math.hypot(x - ASS.x, z - ASS.z)) * k;
    /* cracks in the ground where The Quakewalker has been */ { const d = Math.hypot(x - QUAKE.x, z - QUAKE.z); if (d < QUAKE.r) h -= 0.95 * sstep(0.05, 0.01, Math.abs(noise(x * 0.07 + 3, z * 0.07) - 0.5)) * sstep(QUAKE.r, QUAKE.r - 8, d) * sstep(7, 11, d) * k; }
    /* the pond */ { const d = Math.hypot(x - POND.x, (z - POND.z) * 1.25) + 2 * Math.sin(Math.atan2(z - POND.z, x - POND.x) * 3); if (d < POND.r + 7) h = Math.min(h, 1.3 - 3.2 * sstep(POND.r + 6, POND.r - 7, d)); }
  }
  { const d = Math.hypot(x - WEAVE.x, z - WEAVE.z); if (d < 32) { const b = Math.atan2(z - WEAVE.z, x - WEAVE.x), e = WEAVE.r + 2 * Math.sin(b * 4) + 1.2 * Math.sin(b * 7); h = Math.max(h, -3 + 4.6 * sstep(e, e - 7, d)); } }
  if (x < -100 && z > 70) h = Math.max(h, lerp(-3, 0.75, sstep(5, 2.4, seg(x, z, ...BAR))));
  return lerp(h, HOME.y, sstep(4, 0, Math.hypot(Math.max(0, Math.abs(x - HOME.x) - HOME.w), Math.max(0, Math.abs(z - HOME.z - 1.5) - HOME.d - 1))));
}
/** The places behind the portals are slabs in the sea: flat in the middle, where the fighting is. */
export function realm(Z, x, z) {
  const dx = x - Z.x, dz = z - Z.z, a = Math.atan2(dz, dx), r = Math.hypot(dx, dz), e = Z.r + (Z.id === 'ass' ? 1.1 * Math.sin(a * 5 + 2) + 0.7 * Math.sin(a * 9) : 1.5 * Math.sin(a * 4)), k = sstep(e, e - (Z.id === 'ass' ? 2.6 : 3.4), r);
  return lerp(-3, Z.top, k) + (Z.id === 'slayer' && k > 0 ? Math.max(0, noise(x * 0.13, z * 0.13) - 0.55) * 3 * sstep(18, 26, r) * sstep(e - 4, e - 10, r) : 0);
}

/** From the middle to every portal. */
const bend = (P, n = 10) => { const Q = [P[0], ...P, P[P.length - 1]], out = []; for (let i = 1; i < Q.length - 2; i++) for (let s = 0; s < n; s++) { const t = s / n, [a, b, c, d] = Q.slice(i - 1, i + 3), f = (k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t ** 3); out.push([f(0), f(1)]); } out.push(P[P.length - 1]); return out; };
export const ROADS = [[[0, 5], [4, 30], [-10, 48], [-16, 62]], [[5, 0], [34, -4], [62, 4], [88, -8]], [[4, 30], [24, 52], [50, 62], [73, 84]], [[-5, 0], [-40, 2], [-76, -20], [-104, -44]], [[34, -4], [54, -34], [46, -68], [53, -93]], [[-10, 48], [-52, 62], [-96, 76], [-122, 90], [-155, 110]]].map((r) => bend(r));
const BOX = ROADS.map((r) => [Math.min(...r.map((p) => p[0])), Math.max(...r.map((p) => p[0])), Math.min(...r.map((p) => p[1])), Math.max(...r.map((p) => p[1]))]);
/** Metres to the nearest path, as far as it matters: 9 is far. */
export const road = (x, z) => { let m = 9; ROADS.forEach((r, i) => { const b = BOX[i]; if (x < b[0] - 9 || x > b[1] + 9 || z < b[2] - 9 || z > b[3] + 9) return; for (let k = 1; k < r.length; k++) m = Math.min(m, seg(x, z, r[k - 1], r[k])); }); return m; };

/** Heights on a grid. */
export const CELL = 1.12;
const patch = (Z, x0, z0, w, d, f) => { const nx = Math.ceil(w / CELL), nz = Math.ceil(d / CELL), H = new Float32Array((nx + 1) * (nz + 1)); for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) H[j * (nx + 1) + i] = f(x0 + i * CELL, z0 + j * CELL); return { zone: Z, x0, z0, nx, nz, w: nx * CELL, d: nz * CELL, H }; };
export const PATCHES = [patch(null, -204, -172, 384, 332, island), ...Object.values(REALMS).map((Z) => patch(Z, Z.x - Z.r - 14, Z.z - Z.r - 14, Z.r * 2 + 28, Z.r * 2 + 28, (x, z) => realm(Z, x, z)))];
const ISLAND = PATCHES[0];
/** Which piece of the world this is on. */
export const patchAt = (x, z) => { if (Math.abs(x) < 300 && Math.abs(z) < 300) return ISLAND; for (let i = 1; i < PATCHES.length; i++) { const Z = PATCHES[i].zone; if (Math.abs(x - Z.x) < 150 && Math.abs(z - Z.z) < 150) return PATCHES[i]; } return ISLAND; };
export const ground = (x, z) => { const p = patchAt(x, z), u = clamp((x - p.x0) / CELL, 0, p.nx - 0.001), v = clamp((z - p.z0) / CELL, 0, p.nz - 0.001), i = Math.floor(u), j = Math.floor(v), f = u - i, g = v - j, H = p.H, S = p.nx + 1, k = j * S + i, a = H[k], b = H[k + 1], c = H[k + S], d = H[k + S + 1]; return f + g <= 1 ? a + (b - a) * f + (c - a) * g : d + (c - d) * (1 - f) + (b - d) * (1 - g); };
/** Which of the places behind the portals this is, or null for the island. */ export const zone = (x, z) => patchAt(x, z).zone;
/** Where a portal is and which way it looks. The ones on the island look at the middle, more or less the way the path comes; the ones on the other side look into the place. */
export const gateAt = (id, inside) => { if (inside) { const Z = REALMS[id]; return { x: Z.x, z: Z.z + Z.r - 8, yaw: Math.PI }; } const p = PORTALS.find((q) => q.id === id); return { x: p.x, z: p.z, yaw: Math.atan2(-p.x, -p.z) }; };
