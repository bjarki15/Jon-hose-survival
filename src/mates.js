// Who lives in the garage. Everybody but The Cloud moves in once they're beaten: a mattress by day, a fight by night. They look and move like the bosses they were, with fewer tricks and a different idea of who to hit.
import { G, V, clamp, damp, rnd, angDiff } from './util.js'; import { HOUSE, MATES } from './rules.js'; import { Slayer } from './slayer.js'; import { AssMan } from './assman.js'; import { Quake, erupt } from './quake.js'; import { Crackler } from './crackler.js'; import { Weaver, needle } from './weaver.js'; import { flick } from './cord.js'; import { bolt } from './big.js'; import { mesh } from './pool.js'; import { HOME } from './places.js'; import { play } from './audio.js';
const t1 = V(), X0 = HOME.x, Z0 = HOME.z;
/** by day, and by night when there's nobody to hit. dir: which way he looks. */
const SPOT = { slayer: { bed: [4.7, 0.6, 0.3], post: [6.5, 9] }, ass: { bed: [2.3, 0.5, 0], post: [-5, 9] }, quake: { bed: [7.35, 1.5, -1.571], post: [9.6, 7.5] }, crack: { bed: [3.9, -3, 0.2], post: [0.8, 10] }, weave: { bed: [5.6, 2.3, 0.1], post: [-9.6, 7.4] } };
const SAYS = {
  slayer: { in: '“Nice slab. I’ll take the left side.”', out: '“Give me a minute. That one was wearing a boot.”', back: '“Rack them up again.”', talk: [
    [() => !G.house.has('lid'), '“I’ve slept under worse. No, I haven’t.”'], [() => G.house.has('lid') && !G.house.has('block'), '“A roof with no walls. That’s a bus stop.”'], [() => G.house.has('door'), '“It goes up. It goes down. I’ve been at it for an hour.”'], [() => !G.house.has('roof'), '“Your roof leaks. I like it. It’s the only thing that ever put me out.”'],
    [() => 1, '“You said no smoking in the garage. I’m not smoking. I’m smouldering.”'], [() => 1, '“Eight ball, corner pocket. The Mook is the pocket.”'], [() => 1, '“You still owe me a boot.”'], [() => G.mates.length > 1, '“He flushes at four in the morning. There’s no plumbing.”']] },
  ass: { in: '“I’ll take the garage. You may keep the house.”', out: '“I’m not down. I’m sitting.”', back: '“Where was I? Above everybody.”', talk: [
    [() => !G.house.has('bath'), '“When is the golden bathroom ready? I’m asking for the island.”'], [() => G.house.has('bath'), '“The tub is outside. Bold. I respect it.”'], [() => !G.house.has('block'), '“I don’t need walls. Walls need me.”'],
    [() => 1, '“I don’t do the dishes. I do justice.”'], [() => 1, '“Somebody left the seat up. It was me. It stays up.”'], [() => 1, '“Rent? I’m paying in presence.”'], [() => G.mates.length > 1, '“Tell him to stop playing pool at night. He plays alone and he loses.”']] },
  quake: { in: '“I’ll walk softly. This is me walking softly.”', out: '“I’ll lie down. Mind the crack.”', back: '“FEEL THAT? That was me getting up.”', talk: [
    [() => !G.house.has('bunks'), '“The mattress went through the floor. The floor is concrete.”'], [() => G.house.has('bunks'), '“I took the bottom bunk. Everybody asked me to.”'], [() => !G.house.has('shutters'), '“Your windows rattle when I breathe. Get shutters.”'],
    [() => 1, '“I had a street once. It’s flat now.”'], [() => 1, '“The ground remembers everything. It says you owe somebody a boot.”'], [() => 1, '“I tried yoga. They closed the building.”'], [() => 1, '“Don’t make me tap my foot.”']] },
  crack: { in: '“I brought my own chair. It’s for my back.”', out: '“Something popped. Something good.”', back: '“Ahh. There it is.”', talk: [
    [() => !G.house.has('power'), '“I’ve seen your wiring. I’d like to be buried in it.”'], [() => G.house.has('power'), '“Good light. I can see all of my joints.”'], [() => !G.house.has('gen'), '“Get a generator. I’m not a generator. Stop plugging things in.”'],
    [() => 1, '“You sleep on your side. I can hear it.”'], [() => 1, '“Do you want me to do your neck? You’d only need it once.”'], [() => 1, '“That wasn’t thunder. That was my hip.”'], [() => 1, '“Water and electricity. They said it would never work.”'], [() => G.mates.length > 2, '“The big one lets me walk on his back. We both cried.”']] },
  weave: { in: '“I’ll be off my phone in a minute.” He said that yesterday.', out: '“That’s going to be a reaction image.”', back: '“I’ve seen the replies. I’m fine.”', talk: [
    [() => !G.house.has('curtains'), '“Bare windows. Do you want to be in the background of something?”'], [() => G.house.has('curtains'), '“Nice curtains. I knitted them. You only cut the yarn.”'], [() => G.house.has('sofa'), '“The television is behind the sofa. I’ve told no one. I’m filming it.”'], [() => !G.house.has('sofa'), '“Five of us and one chair. That’s not a home, that’s a waiting room.”'],
    [() => 1, '“I’m knitting you a sweater. It says JAN. Don’t make it weird.”'], [() => 1, '“No hard feelings about the strings. They all signed something.”'], [() => 1, '“I’ve been here for a week and I’ve only posted about it nine times.”'], [() => 1, '“You’ve got a good face for a thumbnail. Look more surprised.”']] },
};
/** Hits one of them without making it Jon's fault: they go after whoever hurt them, and that wasn't him. */
export const smack = (e, ...a) => { const was = e.angry; e.hurt(...a); e.angry = was; };
/** A pool ball that knows where it's going. */
const balls = [];
const throwBall = (o, e, d, n) => { const m = mesh(n, 0.85); m.position.copy(o); balls.push({ m, p: o.clone(), v: t1.copy(e.pos).setY(e.pos.y + e.h * 0.5).sub(o).normalize().multiplyScalar(25).clone(), e, d, t: 0 }); play('cue', clamp(1.2 - o.distanceTo(G.player.pos) / 40, 0.15)); };
const drop = (b) => { b.dead = 1; G.scene.remove(b.m); b.m.material.dispose(); };
const stepBalls = (dt) => { for (const b of balls) { b.t += dt; const { p, v, e } = b; if (!e.dead && !e.gone) { t1.copy(e.pos).setY(e.pos.y + e.h * 0.5).sub(p); if (t1.length() < e.r + 0.55) { const l = Math.hypot(v.x, v.z) || 1; smack(e, b.d, v.x / l, v.z / l, 5 / e.d.mass, 2); G.fx.sparks(p, 9, 6); play('ball', clamp(1.2 - p.distanceTo(G.player.pos) / 40, 0.15)); drop(b); continue; } v.lerp(t1.normalize().multiplyScalar(25), 1 - Math.exp(-9 * dt)); } p.addScaledVector(v, dt); b.m.position.copy(p); b.m.rotation.x += dt * 20; if (rnd() < 0.6) G.fx.flame(p.x, p.y, p.z, 0.35); if (b.t > 1.4 || p.y < G.world.ground(p.x, p.z)) drop(b); } for (let i = balls.length; i--;) if (balls[i].dead) balls.splice(i, 1); };

/** What the two have in common: who they go for, how much they can take, and what they have to say. */
const flatmate = (Boss, id) => class extends Boss {
  constructor() { const s = SPOT[id]; super(X0 + s.bed[0], Z0 + s.bed[1], 1); const d = MATES[id]; Object.assign(this, { k: 'mate', id, d: { name: d.name }, m0: d, hp: d.hp, maxHp: 0, cd: 1, out: 0, says: Math.floor(rnd(8)), col: { r: 0.7 }, mate: 1, fight: 0, yaw: s.bed[2] }); }
  get x() { return this.pos.x; } get z() { return this.pos.z; }
  get full() { return this.m0.hp * (G.house.has('door') ? 1.5 : 1) * (G.house.has('bunks') ? 1.3 : 1); } get punch() { return G.house.has('block') ? 1.25 : 1; }
  /** The one closest to the house, of those he can get to. The one he's already on gets a head start. */
  pick() { let best = null, bd = 1e9; for (const e of G.enemies) { if (e.dead || e.under || !(e.raid || e.role) || G.world.zone(e.pos.x, e.pos.z)) continue; const h = Math.min(G.house.near(e.pos.x, e.pos.z).d, Math.hypot(e.pos.x, e.pos.z) + 3); if (h > this.m0.range) continue; const d = h + Math.hypot(e.pos.x - this.pos.x, e.pos.z - this.pos.z) * 0.8 - (e === this.foe ? 5 : 0); if (d < bd) { bd = d; best = e; } } return this.foe = best; }
  /** Where he belongs right now. */
  spot() { const s = SPOT[id], c = G.now(); return c.night && !G.boss ? [X0 + s.post[0], Z0 + s.post[1], 0] : [X0 + s.bed[0], Z0 + s.bed[1], s.bed[2]]; }
  hurt(d) { if (this.out) return; this.hp -= d; this.flash = 0.8; play('hit'); if (this.hp > 0) return; this.hp = 0; this.out = this.m0.rest * (G.house.has('lid') ? 0.5 : 1); this.set(this.rest); this.tilt.v = 8; play('slam'); G.fx.dust(this.pos, 16, 5); this.speak(SAYS[id].out); }
  speak(t) { G.ui.say(`${this.d.name}: ${t}`); }
  offer() { return this.foe || this.out || this.fight ? null : { text: `Talk to ${this.d.name}`, go: () => { const L = SAYS[id].talk.filter(([f]) => f()); this.speak(L[this.says++ % L.length][1]); } }; }
  status() { return this.out ? 'Taking a breather' : this.foe ? 'Busy' : this.hp < this.full - 1 ? `${Math.round(this.hp / this.full * 100)}%` : ''; }
  /** On foot, and round whatever is in the way. */
  amble(dt, mx, mz, sp) { const p = this.pos, v = this.vel, W = G.world, l = Math.hypot(mx, mz); v.x = damp(v.x, l ? mx * sp : 0, 8, dt); v.z = damp(v.z, l ? mz * sp : 0, 8, dt); const ox = p.x, oz = p.z; p.x += v.x * dt; p.z += v.z * dt; W.collide(p, this.r, this.h); if (W.ground(p.x, p.z) < 0.3) { p.x = ox; p.z = oz; v.x = v.z = 0; } /* pushed up against a tree: go round it */ if (l && Math.hypot(p.x - ox, p.z - oz) < sp * dt * 0.3) { this.stuck = (this.stuck || 0) + dt; if (this.stuck > 0.3) { p.x += mz * dt * 4 * this.side; p.z -= mx * dt * 4 * this.side; } if (this.stuck > 1.6) { this.stuck = 0; this.side *= -1; } } else this.stuck = 0; }
  /** The way to walk to get there, round the house if need be. */
  way(x1, z1) { const p = this.pos, [x, z] = G.house.route(p.x, p.z, x1, z1), q = Math.hypot(x - p.x, z - p.z) || 1; return [(x - p.x) / q, (z - p.z) / q]; }
  /** Everybody round here gets it. */
  round(x, z, r, d, kb, up) { let n = 0; for (const q of [...G.enemies]) { const a = q.pos.x - x, b = q.pos.z - z, l = Math.hypot(a, b) || 1; if (!q.dead && !q.under && l < r + q.r && Math.abs(q.pos.y - this.pos.y) < 3) { n++; smack(q, d * this.punch, a / l, b / l, kb / q.d.mass, up); } } return n; }
  /** What happens to both, whatever they're doing. True while he's having a rest. */
  live(dt) { this.t += dt; this.cd -= dt * (G.house.has('gen') ? 1.25 : 1); this.flash = Math.max(0, this.flash - dt * 3); this.fight = Math.max(0, this.fight - dt); if (this.out) { this.out -= dt; if (this.out <= 0) { this.out = 0; this.hp = this.full; this.set('idle'); this.speak(SAYS[id].back); } return true; } if (G.house.has('sofa')) this.hp = Math.min(this.full, this.hp + dt * HOUSE.sofa); if (!this.foe && !G.now().night) { this.hp = Math.min(this.full, this.hp + dt * 12); G.house.hp = Math.min(G.house.maxHp, G.house.hp + dt * 1.2); /* they patch things up when nobody is looking */ } return false; }
};

class SlayerMate extends flatmate(Slayer, 'slayer') {
  rest = 'down';
  update(dt) {
    const p = this.pos, v = this.vel, W = G.world, m = this.m0, rest = this.live(dt), e = rest || G.boss ? this.foe = null : this.state === 'idle' ? this.pick() : this.foe; this.push = damp(this.push, 0, 9, dt); this.heat = damp(this.heat, e || G.now().night && !rest && !G.boss ? 0.55 : 0, 1.5, dt); let mx = 0, mz = 0, to = this.yaw, turn = 8, sp = 5.4;
    const dx = e ? e.pos.x - p.x : 0, dz = e ? e.pos.z - p.z : 0, d = Math.hypot(dx, dz) || 0.01, far = d > 14 || e && G.house.between(p.x, p.z, e.pos.x, e.pos.z, -0.1); if (e) { to = Math.atan2(dx, dz); this.fight = 2; }
    switch (this.state) {
      case 'idle': {
        if (e && d < 3.9 && this.cd < 0) { this.set('sweep'); play('wind'); break; } if (e && !far && this.cd < 0) { this.set('volley'); play('wind'); break; }
        const g = e ? far ? [e.pos.x, e.pos.z] : null : this.spot(); if (g) { const l = Math.hypot(g[0] - p.x, g[1] - p.z); if (e || l > 0.7) { const [x, z] = G.house.route(p.x, p.z, g[0], g[1]), q = Math.hypot(x - p.x, z - p.z) || 1; mx = (x - p.x) / q; mz = (z - p.z) / q; if (!e) { to = Math.atan2(mx, mz); sp = 3.4; } } else to = g[2]; } break; }
      case 'volley': if (!this.fired && this.t > 0.55) this.fired = 1; if (this.fired && this.k < 3 && this.t > 0.55 + this.k * 0.24) { const q = e && !e.dead ? e : this.pick(); this.k++; if (q) { this.push = 1; throwBall(V(p.x + Math.sin(this.yaw) * 1.4, p.y + 1.1, p.z + Math.cos(this.yaw) * 1.4), q, m.ball * this.punch, Math.floor(rnd(15))); } } if (this.t > 1.5) { this.cd = m.cd - 1.2; this.set('idle'); } break;
      case 'sweep': if (this.t > 0.68) { if (!this.fired) { this.fired = 1; play('boost'); G.fx.ring({ x: p.x, y: p.y + 0.1, z: p.z }, 4.3, 0.3, 0xffb060, { w: 0.35 }); for (const q of [...G.enemies]) { const x = q.pos.x - p.x, z = q.pos.z - p.z, l = Math.hypot(x, z) || 1; if (!q.dead && l < 4.3 + q.r && Math.abs(q.pos.y - p.y) < 3) smack(q, m.sweep * this.punch, x / l, z / l, 9 / q.d.mass, 5); } } if (this.t < 1.05) this.spin += dt * 17; else this.spin = 0; } if (this.t > 1.25) { this.spin = 0; this.cd = m.cd - 0.8; this.set('idle'); } break;
      case 'down': turn = 0; break;
    }
    this.amble(dt, mx, mz, sp); p.y = damp(p.y, W.floor(p.x, p.z, p.y + 0.4), 18, dt); this.land = 1; this.yaw += clamp(angDiff(this.yaw, to), -turn * dt, turn * dt); this.draw(dt, to);
  }
}

class AssMate extends flatmate(AssMan, 'ass') {
  rest = 'land';
  constructor() { super(); this.phase = 1; this.state = 'land'; this.ty = 0; }
  update(dt) {
    const p = this.pos, v = this.vel, W = G.world, m = this.m0, rest = this.live(dt), e = rest || G.boss ? this.foe = null : this.state === 'idle' || this.riding ? this.pick() : this.foe, night = G.now().night && !G.boss; let to = this.yaw, up = 0.5, sp = 7.5;
    if (this.riding) { if (!e && !night && !rest) { this.yaw = SPOT.ass.bed[2]; return this.draw(dt, this.yaw); } /* off the pot */ this.phase = 2; this.set(rest ? this.rest : 'idle'); play('boost'); }
    const dx = e ? e.pos.x - p.x : 0, dz = e ? e.pos.z - p.z : 0, d = Math.hypot(dx, dz) || 0.01; if (e) { to = Math.atan2(dx, dz); this.fight = 2; } let gx = 0, gz = 0, go = 0;
    const fly = (x, z, s) => { const q = G.house.route(p.x, p.z, x, z), l = Math.hypot(q[0] - p.x, q[1] - p.z) || 1; go = Math.min(1, l) * s; gx = (q[0] - p.x) / l; gz = (q[1] - p.z) / l; };
    switch (this.state) {
      case 'idle': {
        if (e) { const shut = G.house.between(p.x, p.z, e.pos.x, e.pos.z, 0.6); if (this.cd < 0 && !shut) { let n = 0; for (const q of G.enemies) if (!q.dead && q.pos.distanceTo(p) < 4.4) n++; if (n > 2) { this.set('clap'); this.t = 0.8; play('charge'); break; } if (d < 12) { this.set('hip'); play('charge'); break; } } if (d > 8 || shut) fly(e.pos.x, e.pos.z, 9.5); else if (d < 4) { gx = -dx / d; gz = -dz / d; go = 5; } }
        else { const g = this.spot(), l = Math.hypot(g[0] - p.x, g[1] - p.z); if (l > 0.5) { fly(g[0], g[1], 6); to = Math.atan2(gx, gz); } else if (!night) { /* home. Sits down */ this.phase = 1; this.set('land'); p.set(g[0], this.pos.y, g[1]); this.yaw = g[2]; v.set(0, 0, 0); this.pos.y = W.ground(g[0], g[1]) + 0.07; return this.draw(dt, this.yaw); } else to = g[2]; } break; }
      case 'hip': if (this.t < 0.45) break; if (!this.fired) { this.fired = 1; this.hitL = new Set(); this.dash = Math.min(15, d + 4); const l = d; v.set(dx / l * 27, 0, dz / l * 27); this.yaw = to; play('boost'); } to = this.yaw; up = 0.25; this.dash -= 27 * dt; for (const q of [...G.enemies]) { const x = q.pos.x - p.x, z = q.pos.z - p.z, l = Math.hypot(x, z) || 1; if (!q.dead && !this.hitL.has(q) && l < 1.5 + q.r && Math.abs(q.pos.y - p.y) < 3.2) { this.hitL.add(q); play('thwack'); smack(q, m.hip * this.punch, Math.sin(this.yaw), Math.cos(this.yaw), 9 / q.d.mass, 6); } } if (rnd() < 0.8) G.fx.dust(p, 1, 2); if (this.dash < 0 || W.ground(p.x, p.z) < -0.3) { v.multiplyScalar(0.2); this.cd = m.cd - 0.6; this.set('idle'); } break;
      case 'clap': if (this.t > 1.6 && !this.fired) { this.fired = 1; play('clap'); G.fx.shake(0.15); G.fx.ring({ x: p.x, y: p.y + 0.3, z: p.z }, 6, 0.4, 0xffe2a0, { w: 0.3 }); for (const q of [...G.enemies]) { const x = q.pos.x - p.x, z = q.pos.z - p.z, l = Math.hypot(x, z) || 1; if (!q.dead && l < 6) smack(q, m.clap * this.punch, x / l, z / l, 11 / q.d.mass, 6); } } if (this.t > 2.2) { this.cd = m.cd; this.set('idle'); } break;
      case 'land': up = 0; break;
    }
    if (this.state !== 'hip' || !this.fired) { v.x = damp(v.x, gx * go, 6, dt); v.z = damp(v.z, gz * go, 6, dt); } p.x += v.x * dt; p.z += v.z * dt; if (W.collide(p, 0.6, 1.9) /* under the garage roof, which he'd hit with his throne on */ && this.state === 'hip' && this.fired) this.dash -= 3; p.y = damp(p.y, Math.max(0, W.ground(p.x, p.z)) + up, 7, dt); this.yaw += clamp(angDiff(this.yaw, to), -9 * dt, 9 * dt); this.draw(dt, to);
  }
}
class QuakeMate extends flatmate(Quake, 'quake') {
  rest = 'down';
  constructor() { super(); this.S = 1.16; this.state = 'nap'; this.r = 0.8; this.h = 2.2; }
  tidy() { } print() { }
  update(dt) {
    const p = this.pos, m = this.m0, rest = this.live(dt), e = rest || G.boss ? this.foe = null : ['idle', 'nap'].includes(this.state) ? this.pick() : this.foe; let mx = 0, mz = 0, to = this.yaw, sp = 4.6, turn = 6; this.walk = 0; const dx = e ? e.pos.x - p.x : 0, dz = e ? e.pos.z - p.z : 0, d = Math.hypot(dx, dz) || 0.01, shut = e && G.house.between(p.x, p.z, e.pos.x, e.pos.z, -0.1); if (e) { to = Math.atan2(dx, dz); this.fight = 2; }
    switch (this.state) {
      case 'nap': { const s = this.spot(); if (e || Math.hypot(s[0] - p.x, s[1] - p.z) > 1) this.set('idle'); else { p.x = s[0]; p.z = s[1]; to = s[2]; } break; }
      case 'idle': { if (e && this.cd < 0 && !shut) { if (d < 4.2) { this.set('stomp'); play('charge', 0.6); break; } if (d < 12) { this.set('fault'); play('charge', 0.6); break; } } const s = this.spot(), g = e ? d > 3.4 || shut ? [e.pos.x, e.pos.z] : null : s; if (g) { const l = Math.hypot(g[0] - p.x, g[1] - p.z); if (e || l > 0.6) { [mx, mz] = this.way(g[0], g[1]); to = Math.atan2(mx, mz); if (!e) sp = 3.2; this.walk = sp; this.tread(dt, sp); } else if (!G.now().night) this.set('nap'); else to = s[2]; } break; }
      case 'stomp': this.wind = 0.7; if (this.t > 0.7 && !this.fired) { this.fired = 1; const near = clamp(1.2 - p.distanceTo(G.player.pos) / 40, 0.1); play('slam', near); if (near > 0.5) G.fx.shake(0.2); G.fx.dust(p, 24, 9); G.fx.ring({ x: p.x, y: p.y + 0.1, z: p.z }, 5.4, 0.4, 0xffd0a0, { w: 0.3 }); this.sq.v = -6; this.round(p.x, p.z, 5.2, m.stomp, 9, 7); } if (this.t > 1.4) { this.cd = m.cd - 0.8; this.set('idle'); } break;
      case 'fault': turn = this.t < 0.7 ? 8 : 0; if (this.t > 0.9 && !this.fired) { this.fired = 1; this.line = this.yaw; } if (this.fired && this.k < 6 && this.t > 0.9 + this.k * 0.08) { const q = 2.4 + this.k++ * 2.1, x = p.x + Math.sin(this.line) * q, z = p.z + Math.cos(this.line) * q; if (G.world.ground(x, z) > 0.2 && G.house.near(x, z).d > 0.4) { erupt(x, z, 1.8, 0, 1); this.round(x, z, 1.8, m.fault, 5, 8); } } if (this.t > 2) { this.cd = m.cd - 0.8; this.set('idle'); } break;
      case 'down': turn = 0; break;
    }
    if (this.state !== 'nap') this.amble(dt, mx, mz, sp); p.y = damp(p.y, G.world.floor(p.x, p.z, p.y + (this.state === 'nap' ? 0.1 : 0.4)), 18, dt); this.yaw += clamp(angDiff(this.yaw, to), -turn * dt, turn * dt); this.draw(dt, to);
  }
}
class CrackMate extends flatmate(Crackler, 'crack') {
  rest = 'down';
  constructor() { super(); this.S = 1.1; this.state = 'nap'; this.r = 0.6; this.h = 2; }
  tidy() { } set(s) { this.state = s; this.t = this.k = this.fired = 0; } get off() { return true; }
  update(dt) {
    const p = this.pos, m = this.m0, rest = this.live(dt), e = rest || G.boss ? this.foe = null : ['idle', 'nap'].includes(this.state) ? this.pick() : this.foe; let mx = 0, mz = 0, to = this.yaw, sp = 6, turn = 9, want = 0; const dx = e ? e.pos.x - p.x : 0, dz = e ? e.pos.z - p.z : 0, d = Math.hypot(dx, dz) || 0.01, near = clamp(1.2 - p.distanceTo(G.player.pos) / 40, 0.1); this.tl = 0; this.kn = damp(this.kn, 0, 8, dt); if (e) { to = Math.atan2(dx, dz); this.fight = 2; }
    const zap = (q, dmg) => { const c = V(q.pos.x, q.pos.y + q.h * 0.6, q.pos.z), l = Math.hypot(q.pos.x - p.x, q.pos.z - p.z) || 1; bolt(V(p.x, p.y + 1.6, p.z), c, 0.2, 1.8); G.fx.sparks(c, 8, 5, [0.5, 0.9, 1.6]); smack(q, dmg * this.punch, (q.pos.x - p.x) / l, (q.pos.z - p.z) / l, 2 / q.d.mass, 1); };
    switch (this.state) {
      case 'nap': { const s = this.spot(); if (e || Math.hypot(s[0] - p.x, s[1] - p.z) > 1) this.set('idle'); else { p.x = s[0]; p.z = s[1]; to = s[2]; } break; }
      case 'idle': { const shut = e && G.house.between(p.x, p.z, e.pos.x, e.pos.z, -0.1); if (e && this.cd < 0 && !shut && d < 13) { let n = 0; for (const q of G.enemies) if (!q.dead && !q.under && q.pos.distanceTo(p) < 4.6) n++; this.set(n > 2 ? 'back' : 'knuckles'); if (n > 2) play('charge', near * 0.6); break; } const s = this.spot(), g = e ? d > 9 || shut ? [e.pos.x, e.pos.z] : null : s; if (g) { const l = Math.hypot(g[0] - p.x, g[1] - p.z); if (e || l > 0.6) { [mx, mz] = this.way(g[0], g[1]); to = Math.atan2(mx, mz); if (!e) sp = 3.6; } else if (!G.now().night) this.set('nap'); else to = s[2]; } break; }
      case 'knuckles': want = 1; if (this.t > 0.35 + this.k * 0.24 && this.k < 4) { this.k++; this.kn = 1; play('crack', near); const L = G.enemies.filter((q) => !q.dead && !q.under && (q.raid || q.role) && q.pos.distanceTo(p) < 14).sort((a, b) => a.pos.distanceTo(p) - b.pos.distanceTo(p)); if (L.length) { play('zap', near * 0.7); zap(L[this.k % Math.min(3, L.length)], m.zap); } } if (this.t > 1.6) { this.cd = m.cd - 1; this.set('idle'); } break;
      case 'back': want = 1; turn = 1; this.bk = clamp(this.t / 0.8); if (this.t > 0.95 && !this.fired) { this.fired = 1; play('crack', near); play('thunder', near * 0.6); G.fx.ring({ x: p.x, y: p.y + 0.1, z: p.z }, 6, 0.4, 0x9fd4ff, { w: 0.3 }); G.fx.light(p.x, p.y + 1.5, p.z, 16, 0x8fc4ff, 3, 0.3); for (const q of [...G.enemies]) if (!q.dead && !q.under && q.pos.distanceTo(p) < 6) zap(q, m.clap); } if (this.t > 1.6) { this.bk = 0; this.cd = m.cd - 0.6; this.set('idle'); } break;
      case 'down': turn = 0; break;
    }
    this.lit = damp(this.lit, want, want ? 9 : 5, dt); if (this.state !== 'nap') this.amble(dt, mx, mz, sp); p.y = damp(p.y, G.world.floor(p.x, p.z, p.y + (this.state === 'nap' ? 0.1 : 0.4)), 18, dt); this.yaw += clamp(angDiff(this.yaw, to), -turn * dt, turn * dt); this.draw(dt, to, Math.hypot(this.vel.x, this.vel.z));
  }
}
/** Off the big screen he's the size of anybody else. By day he knits; by night he does it to other people. */
class WeaveMate extends flatmate(Weaver, 'weave') {
  rest = 'down';
  constructor() { super(); this.S = 1.05; this.state = 'nap'; this.r = 0.5; this.h = 2; this.nd = [needle(), needle()]; for (const m of this.nd) { m.scale.setScalar(0.22); G.scene.add(m); } this.wool = mesh(4, 0.5); this.wool.material.map = null; this.wool.material.color.set('#c65fe0'); G.scene.add(this.wool); }
  get off() { return true; } set(s) { this.state = s; this.t = this.k = this.fired = 0; }
  remove() { for (const m of this.nd || []) G.scene.remove(m); if (this.wool) G.scene.remove(this.wool); super.remove(); }
  update(dt) {
    const p = this.pos, m = this.m0, rest = this.live(dt), e = rest || G.boss ? this.foe = null : ['idle', 'nap'].includes(this.state) ? this.pick() : this.foe; let mx = 0, mz = 0, to = this.yaw, sp = 5.6, turn = 9; const dx = e ? e.pos.x - p.x : 0, dz = e ? e.pos.z - p.z : 0, d = Math.hypot(dx, dz) || 0.01, near = clamp(1.2 - p.distanceTo(G.player.pos) / 40, 0.1); if (e) { to = Math.atan2(dx, dz); this.fight = 2; }
    switch (this.state) {
      case 'nap': { const s = this.spot(); if (e || Math.hypot(s[0] - p.x, s[1] - p.z) > 1) this.set('idle'); else { p.x = s[0]; p.z = s[1]; to = s[2]; } break; }
      case 'idle': { const shut = e && G.house.between(p.x, p.z, e.pos.x, e.pos.z, -0.1); if (e && this.cd < 0 && !shut && d < 13) { this.set(d < 2.6 ? 'stab' : 'tie'); play('gather', near * 0.5); break; } const s = this.spot(), g = e ? d > 9 || shut ? [e.pos.x, e.pos.z] : null : s; if (g) { const l = Math.hypot(g[0] - p.x, g[1] - p.z); if (e || l > 0.6) { [mx, mz] = this.way(g[0], g[1]); to = Math.atan2(mx, mz); if (!e) sp = 3.4; } else if (!G.now().night) this.set('nap'); else to = s[2]; } break; }
      /* up to three of them, tied up by the ankles */ case 'tie': if (this.t > 0.5 && !this.fired) { this.fired = 1; const L = G.enemies.filter((q) => !q.dead && !q.under && (q.raid || q.role) && q.pos.distanceTo(p) < 14).sort((a, b) => a.pos.distanceTo(p) - b.pos.distanceTo(p)).slice(0, 3); play('whoosh', near); L.forEach((q, i) => { const l = q.pos.distanceTo(p) || 1; flick(() => this.c.bones[i % 2 ? 'handL' : 'handR'].getWorldPosition(V()), () => V(q.pos.x, q.pos.y + q.h * 0.45, q.pos.z), 1.4, 0.05); smack(q, m.tie * this.punch, 0, 0, 0, 0); if (!q.dead) { q.vel.x -= (q.pos.x - p.x) / l * 5; q.vel.z -= (q.pos.z - p.z) / l * 5; q.set('stun'); } }); if (L.length) play('snap', near); } if (this.t > 1.5) { this.cd = m.cd - 1; this.set('idle'); } break;
      case 'stab': if (this.t > 0.4 && !this.fired) { this.fired = 1; play('thwack', near); this.round(p.x + Math.sin(this.yaw) * 1.4, p.z + Math.cos(this.yaw) * 1.4, 1.7, m.stab, 8, 4); } if (this.t > 0.9) { this.cd = m.cd - 1.4; this.set('idle'); } break;
      case 'down': turn = 0; break;
    }
    if (this.state !== 'nap') this.amble(dt, mx, mz, sp); p.y = damp(p.y, G.world.floor(p.x, p.z, p.y + (this.state === 'nap' ? 0.1 : 0.4)), 18, dt); this.yaw += clamp(angDiff(this.yaw, to), -turn * dt, turn * dt); this.draw(dt, to, Math.hypot(this.vel.x, this.vel.z));
  }
  draw(dt, to = this.yaw, mv = 0) {
    const st = this.state, T = this.t, R = this.rig, s = Math.sin(this.yaw), c = Math.cos(this.yaw), v = this.vel, l = mv || 1, W = { hip: -0.03, lean: 0.05, head: 0.05, rate: 12, f: null }, L = V(0.32, 0.92, 0.2), M = V(-0.32, 0.92, 0.2), nap = st === 'nap', q = Math.sin(G.t * 7) * 0.05; R.gait(dt, mv, (v.x * c - v.z * s) / l, (v.x * s + v.z * c) / l, { stance: 0.18, lift: 0.8 });
    if (nap) { L.set(0.11, 0.86 + q, 0.4); M.set(-0.11, 0.86 - q, 0.4); W.hip = -0.42; W.sit = 0.05; W.head = 0.35; W.f = { L: V(0.24, 0.1, 0.42), R: V(-0.24, 0.1, 0.42) }; } if (st === 'tie') { const o = T > 0.5; L.set(0.45, o ? 1.05 : 1.75, o ? 0.35 : 0.1); M.set(-0.45, o ? 1.05 : 1.75, o ? 0.35 : 0.1); W.lean = o ? -0.25 : 0.1; W.rate = 22; } if (st === 'stab') { M.set(-0.15, T > 0.4 ? 1.1 : 1.6, T > 0.4 ? 0.85 : -0.2); W.tw = T > 0.4 ? 0.6 : -0.6; W.rate = 24; } if (st === 'down') { W.hip = -0.47; W.lean = 0.5; W.head = 0.4; L.set(0.22, 0.52, 0.42); M.set(-0.18, 0.55, 0.42); W.f = { L: V(0.17, 0.09, 0.3), R: V(-0.17, 0.14, -0.36) }; W.fpR = 1.15; }
    this.pose(dt, { L, M, look: nap || st === 'down' ? 0 : angDiff(this.yaw, to), ...W }); this.c.set('uGlow', 0.6); this.nd?.forEach((m, i) => { const h = this.c.bones[i ? 'handR' : 'handL'].getWorldPosition(t1); m.visible = nap || st === 'stab' && i === 1; m.position.copy(h); if (nap) { m.rotation.set(0.9, this.yaw + (i ? 0.7 : -0.7) + q * 2, 0, 'YXZ'); m.position.y -= 0.12; } else m.rotation.set(1.4, this.yaw, 0, 'YXZ'); }); if (this.wool) { this.wool.visible = nap; if (nap) { this.wool.position.set(this.pos.x + c * 0.55 + s * 0.4, this.pos.y + 0.16, this.pos.z - s * 0.55 + c * 0.4); this.wool.rotation.x += dt * 0.8; } }
  }
}
const KIND = { slayer: SlayerMate, ass: AssMate, quake: QuakeMate, crack: CrackMate, weave: WeaveMate };
G.mates = [];
export const mates = {
  /** One more in the garage. now: he already lived there when the save was made. */
  add(id, now) { if (!KIND[id] || G.mates.some((m) => m.id === id)) return; const m = new KIND[id](); m.hp = m.full; G.mates.push(m); if (id === 'slayer') { G.house.pool.visible = true; G.house.refresh(); } if (now) return; G.fx.mist(V(m.pos.x, m.pos.y + 1.2, m.pos.z), 26, 0.9, 0.35); this.news = { m, t: 5 }; },
  reset(beaten) { for (const m of G.mates) m.remove(); G.mates.length = 0; for (const b of balls) drop(b); balls.length = 0; this.news = null; G.house.pool.visible = false; for (const id in KIND) if (beaten.has(id)) this.add(id, 1); G.house.refresh(); },
  step(dt) { for (const m of G.mates) m.update(dt); stepBalls(dt); const n = this.news; if (n && !G.boss && (n.t -= dt) < 0) { if (n.said) { n.m.speak(SAYS[n.m.id].in); this.news = null; } else { n.said = 1; n.t = 4; play('coin'); G.ui.say(`${n.m.d.name} has moved into your garage. He helps out at night.`); } } },
};
