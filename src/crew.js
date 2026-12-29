// Who comes along once the later bosses are gone: a Digger, who takes the way under the ground.
import { G, V, rnd } from './util.js'; import { Foe, KIND } from './foes.js'; import { FOES } from './rules.js'; import { play } from './audio.js'; import { debris } from './big.js';
/** Goes under the sand as soon as he's ashore, and comes up when he's nearly there, or when somebody blasts the ground he's in. Nothing reaches him in between. */
class Digger extends Foe {
  constructor(k, p, raid) { super(k, p, raid); this.dig = raid ? 1 : 0; }
  sink(on) { this.under = on; this.c.root.visible = !on; this.d = on ? { ...FOES.digger, speed: 7.4 } : FOES.digger; const p = this.pos; if (Math.hypot(p.x - G.player.pos.x, p.z - G.player.pos.z) < 40) play(on ? 'wave' : 'slam', 0.6); G.fx.dust(p, 14, 5); debris(V(p.x, p.y, p.z), on ? 6 : 16, on ? 4 : 8, [0.5, 0.38, 0.24]); if (!on) { this.dig = 0; this.cd = 0.8; for (const q of [G.player]) if (!q.dead && Math.hypot(q.pos.x - p.x, q.pos.z - p.z) < 1.8 && Math.abs(q.pos.y - p.y) < 1.2) { q.hurt(this.d.dmg * 0.7, p, 7); q.vel.y = 8; } } }
  hurt(...a) { if (!this.under) super.hurt(...a); } spray(...a) { if (!this.under) super.spray(...a); }
  blasted(d, a, s) { if (this.under) this.sink(false); super.hurt(d, a.x, a.z, (7 + s * 8) / this.d.mass, 4 + s * 3); }
  think(dt) { super.think(dt); if (!this.dig) return; const T = this.pickTarget(), d = T ? T.d - T.r : 99; if (!this.under && this.t > 0.8 && this.ground && this.state === 'move' && this.pos.y > 0.5 && d > 9) this.sink(true); else if (this.under && (d < 3.4 || this.pos.y < 0.2 || this.stuck > 1.4 && d < 12)) this.sink(false); if (this.under) { if (this.state !== 'move') this.set('move'); this.cd = 1; if (rnd() < dt * 26) debris(this.pos, 1, 3, [0.5, 0.38, 0.24]); if (rnd() < dt * 14) G.fx.dust(this.pos, 1, 1.5); } }
}
KIND.digger = Digger;
