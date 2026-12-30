// The rules of the game, with nothing in here that needs a browser. Every number you might want to tune is in this file.

export const MATS = { wood: 'Wood', scrap: 'Scrap', rubber: 'Rubber', sludge: 'Sludge', copper: 'Copper', stone: 'Stone', gold: 'Gold', iron: 'Iron', crystal: 'Crystal', yarn: 'Yarn' };
export const ITEMS = { ...MATS, melon: 'Melon' };
/** Not shown until he has some, or the way to it is open. */
export const HIDDEN = { copper: 'cloud', stone: 'slayer', gold: 'ass', iron: 'quake', crystal: 'crack', yarn: 'weave' };

/** Seconds. A day starts at dawn; the night is the last part of it. */
export const CLOCK = { day: 300, night: 150, dusk: 24 };
CLOCK.len = CLOCK.day + CLOCK.night;

export const BODY = {
  hp: 100, tank: 100, thirst: 100,
  dry: 0.3,           // thirst lost per second
  parched: 3,         // health lost per second at zero thirst
  regen: 0.8, regenAt: 50, regenWait: 7, // health per second, the thirst it needs, seconds since the last hit
  sip: 20, sipGives: 30,                 // water out of the tank, thirst back
  melonHp: 35, melonThirst: 20,
};

/** What you can break. hp is split evenly over the units inside. back: days until it has grown back. Wrecks are there again the next morning: almost everything takes scrap. after: his hose doesn't get through it until that boss is beaten. */
export const NODES = {
  tree: { item: 'wood', units: 6, hp: 120, r: 0.42, h: 5, back: 2, name: 'Tree' },
  palm: { item: 'wood', units: 4, hp: 80, r: 0.34, h: 5, back: 2, name: 'Palm' },
  car: { item: 'scrap', units: 6, hp: 140, r: 1.35, h: 1.3, back: 1, name: 'Wreck' },
  tyres: { item: 'rubber', units: 5, hp: 90, r: 0.62, h: 1.1, back: 2, name: 'Tyres' },
  rack: { item: 'copper', units: 5, hp: 160, r: 0.75, h: 2, back: 3, after: 'cloud', name: 'Server rack' },
  boiler: { item: 'copper', units: 5, hp: 170, r: 0.6, h: 1.25, back: 3, after: 'cloud', name: 'Old boiler' },
  rubble: { item: 'stone', units: 6, hp: 200, r: 0.95, h: 1.05, back: 3, after: 'slayer', name: 'Rubble' },
  taps: { item: 'gold', units: 4, hp: 230, r: 0.62, h: 1.6, back: 3, after: 'ass', name: 'Golden taps' },
  seam: { item: 'copper', units: 5, hp: 170, r: 0.95, h: 1.25, back: 2, after: 'cloud', name: 'Copper vein' },
  ledge: { item: 'stone', units: 6, hp: 220, r: 1.1, h: 1.5, back: 2, after: 'slayer', name: 'Granite' },
  lode: { item: 'gold', units: 4, hp: 250, r: 0.9, h: 1.35, back: 3, after: 'ass', name: 'Gold vein' },
  girder: { item: 'iron', units: 5, hp: 290, r: 0.95, h: 1.5, back: 3, after: 'quake', name: 'Bent girders' },
  ironvein: { item: 'iron', units: 5, hp: 280, r: 0.95, h: 1.3, back: 2, after: 'quake', name: 'Iron vein' },
  cell: { item: 'crystal', units: 5, hp: 330, r: 0.8, h: 1.6, back: 3, after: 'crack', name: 'Overgrown fuse box' },
  shard: { item: 'crystal', units: 5, hp: 320, r: 0.95, h: 1.5, back: 2, after: 'crack', name: 'Crystals' },
  bobbin: { item: 'yarn', units: 5, hp: 380, r: 0.85, h: 1.7, back: 3, after: 'weave', name: 'Bobbins' },
  skein: { item: 'yarn', units: 5, hp: 370, r: 0.95, h: 1.7, back: 2, after: 'weave', name: 'Giant ball of yarn' },
};

/** What each boss leaves in Jon's hose, and what it cuts from then on. */
export const TIPS = {
  cloud: { name: 'a splinter of the red core', cuts: 'copper', say: 'It’s raining, and a splinter of the core is stuck in your nozzle. Your hose cuts copper now. The island is full of it.' },
  slayer: { name: 'the chalk off his cue', cuts: 'stone', say: 'The table is yours, and so is his chalk. With that in the nozzle your hose cuts stone.' },
  ass: { name: 'his golden plunger', cuts: 'gold', say: 'The throne is yours. So is the golden plunger. Your hose cuts gold now.' },
  quake: { name: 'the steel toe of his boot', cuts: 'iron', say: 'The ground has forgotten him. The steel toe of his boot is in your nozzle, and your hose cuts iron now.' },
  crack: { name: 'his left knuckle', cuts: 'crystal', say: 'He came apart at last. His left knuckle is in your nozzle, it’s still humming, and your hose cuts crystal now.' },
  weave: { name: 'his needle', cuts: 'yarn', say: 'The bit is over. His needle is in your nozzle, and your hose cuts yarn now. The island turns out to be full of it.' },
};
export const cuts = (kind, beaten) => !NODES[kind].after || beaten.has(NODES[kind].after);

/** Everything you can make. place: stands on the ground. up: Jon has it on him. max: how many he can have. bench: needs a workbench within reach. key: opens that boss's portal; he carries it there and puts it up. wall: may stand right next to another one. after: only on the list once that boss is beaten. */
export const RECIPES = {
  bench: { name: 'Workbench', cost: { wood: 10, scrap: 4 }, place: 1, hp: 220, r: 0.95, h: 1.05, does: 'Unlocks the rest of the list.' },
  planter: { name: 'Planter', cost: { wood: 6, rubber: 2 }, place: 1, hp: 90, r: 0.8, h: 0.9, does: 'Hose it down and it grows melons.' },
  wall: { name: 'Barricade', cost: { wood: 5 }, place: 1, wall: 1, hp: 200, box: [1.5, 0.22], r: 1.5, h: 1.7, does: 'They have to break it to get past it.' },
  lamp: { name: 'Street lamp', cost: { wood: 2, scrap: 4, sludge: 1 }, place: 1, hp: 80, r: 0.22, h: 3.4, does: 'Whoever walks in its light is slower.' },
  barrel: { name: 'Rain barrel', cost: { wood: 6, scrap: 5, rubber: 2 }, bench: 1, place: 1, hp: 130, r: 0.62, h: 1.5, does: 'Collects dew. Your own hydrant, on a small scale.' },
  turret: { name: 'Sprinkler turret', cost: { scrap: 8, rubber: 4, sludge: 3 }, bench: 1, place: 1, hp: 160, r: 0.6, h: 1.3, does: 'Sprays anybody who comes near. Fill it with your hose.' },
  mast: { name: 'Signal mast', cost: { scrap: 10, rubber: 4, sludge: 8 }, bench: 1, up: 1, max: 1, key: 'cloud', r: 0.4, h: 4.4, does: 'The key to the first portal. Behind it is The Cloud, who has everybody’s water.' },
  cannon: { name: 'Pressure cannon', cost: { copper: 6, scrap: 6, rubber: 4 }, bench: 1, place: 1, after: 'cloud', hp: 240, r: 0.75, h: 1.6, does: 'A sprinkler turret with twice the punch and a longer reach.' },
  sprinkler: { name: 'Sprinkler', cost: { copper: 4, rubber: 4 }, bench: 1, place: 1, after: 'cloud', hp: 100, r: 0.3, h: 1.4, does: 'Waters planters, tops up turrets, puts out fires. Draws from any rain barrel nearby.' },
  table: { name: 'Pool table', cost: { copper: 10, wood: 12, rubber: 4 }, bench: 1, up: 1, max: 1, key: 'slayer', after: 'cloud', box: [1.45, 0.8], r: 1.6, h: 0.95, does: 'The key to the second portal. The Slayer can’t walk past one.' },
  stonewall: { name: 'Stone wall', cost: { stone: 6 }, place: 1, wall: 1, fireproof: 1, after: 'slayer', hp: 760, box: [1.5, 0.3], r: 1.5, h: 1.9, does: 'Nearly four barricades’ worth of wall, and it doesn’t burn.' },
  well: { name: 'Well', cost: { stone: 12, copper: 6, rubber: 4 }, bench: 1, place: 1, after: 'slayer', hp: 320, r: 0.95, h: 1.1, does: 'A hydrant of your own. Fills itself, and sprinklers can draw from it.' },
  throne: { name: 'Marble throne', cost: { stone: 14, copper: 8, sludge: 8 }, bench: 1, up: 1, max: 1, key: 'ass', after: 'slayer', r: 0.95, h: 1.6, does: 'The key to the third portal. Ass Man thinks he has the only throne there is.' },
  fountain: { name: 'Fountain', cost: { gold: 6, stone: 12, copper: 6 }, bench: 1, place: 1, after: 'ass', hp: 520, r: 1.35, h: 1, does: 'Fills fast, sprinklers can draw from it, and your wounds close while you stand by it.' },
  geyser: { name: 'Geyser', cost: { gold: 4, copper: 4, rubber: 4 }, bench: 1, place: 1, fireproof: 1, after: 'ass', hp: 260, r: 0.85, h: 0.14, does: 'Whoever walks over it goes up in the air. Fill it with your hose. Jump on it yourself and so do you.' },
  drum: { name: 'Big drum', cost: { gold: 6, wood: 14, rubber: 8 }, bench: 1, up: 1, max: 1, key: 'quake', after: 'ass', r: 0.9, h: 1.9, does: 'The key to the fourth portal. The Quakewalker thinks he’s the only one who can do that.' },
  pile: { name: 'Pile driver', cost: { iron: 6, stone: 10, copper: 4 }, bench: 1, place: 1, fireproof: 1, after: 'quake', hp: 460, r: 0.8, h: 2.9, does: 'Drops a ton of iron whenever somebody comes near it. They all feel that. Fill it with your hose.' },
  rod: { name: 'Lightning rod', cost: { iron: 10, copper: 12, gold: 4 }, bench: 1, up: 1, max: 1, key: 'crack', after: 'quake', r: 0.5, h: 4.6, does: 'The key to the fifth portal. Behind it is The Crackler, who has never once run into the ground.' },
  coil: { name: 'Bug zapper', cost: { crystal: 5, iron: 6, copper: 8 }, bench: 1, place: 1, fireproof: 1, after: 'crack', hp: 380, r: 0.7, h: 2.7, does: 'Lightning for whoever comes near, and it jumps on to three more. They’re the bugs. Fill it with your hose.' },
  screen: { name: 'Big screen', cost: { crystal: 8, iron: 8, wood: 10 }, bench: 1, up: 1, max: 1, key: 'weave', after: 'crack', box: [1.7, 0.4], r: 1.75, h: 2.6, does: 'The key to the last portal. The Memeweaver has never looked away from one.' },
  dummy: { name: 'Decoy Jon', cost: { yarn: 5, wood: 6 }, bench: 1, place: 1, after: 'weave', hp: 720, r: 0.5, h: 1.9, does: 'Whoever comes ashore near him goes for him first. He’s better at taking it than you are.' },
};
/** What makes Jon himself stronger, one rank at a time, at the workbench. Each rank has its own price, and all but the first wait for a boss, because they take what only he lets you mine. Never two for the same boss, and the last one of everything waits for The Crackler: whoever goes in to The Memeweaver can have it all, and there is nothing left to buy after him. by: what each rank adds. */
export const UPGRADES = {
  nozzle: { name: 'Nozzle', by: 0.3, does: '+30% damage, on enemies and on everything you break.', ranks: [{ cost: { scrap: 10, sludge: 6 } }, { after: 'cloud', cost: { copper: 8, scrap: 8 } }, { after: 'slayer', cost: { stone: 10, copper: 8 } }, { after: 'ass', cost: { gold: 6, copper: 8, sludge: 10 } }, { after: 'quake', cost: { iron: 8, gold: 4 } }, { after: 'crack', cost: { crystal: 7, iron: 8 } }] },
  tank: { name: 'Bigger tank', by: 40, does: '+40 water on your back.', ranks: [{ cost: { scrap: 8, rubber: 8, sludge: 2 } }, { after: 'cloud', cost: { copper: 6, rubber: 8 } }, { after: 'slayer', cost: { stone: 8, copper: 6, rubber: 6 } }, { after: 'ass', cost: { gold: 5, rubber: 10 } }, { after: 'quake', cost: { iron: 6, rubber: 12 } }, { after: 'crack', cost: { crystal: 6, rubber: 14 } }] },
  vest: { name: 'Life vest', by: 25, does: '+25 health.', ranks: [{ cost: { rubber: 6, sludge: 8 } }, { after: 'cloud', cost: { copper: 6, rubber: 8 } }, { after: 'slayer', cost: { stone: 8, rubber: 8, sludge: 8 } }, { after: 'ass', cost: { gold: 5, stone: 8, rubber: 8 } }, { after: 'quake', cost: { iron: 8, rubber: 10 } }, { after: 'crack', cost: { crystal: 7, iron: 6 } }] },
  boots: { name: 'Rubber boots', by: 0.07, does: 'You run 7% faster.', ranks: [{ cost: { rubber: 8, scrap: 4 } }, { after: 'cloud', cost: { copper: 5, rubber: 8 } }, { after: 'ass', cost: { gold: 4, rubber: 10 } }, { after: 'quake', cost: { iron: 5, rubber: 12 } }, { after: 'crack', cost: { crystal: 5, rubber: 12 } }] },
  grip: { name: 'Pistol grip', by: 0.11, does: 'Spraying takes 11% less water.', ranks: [{ cost: { scrap: 8, rubber: 4 } }, { after: 'cloud', cost: { copper: 6, sludge: 6 } }, { after: 'slayer', cost: { stone: 8, copper: 4 } }, { after: 'quake', cost: { iron: 6, copper: 8 } }, { after: 'crack', cost: { crystal: 5, copper: 8 } }] },
  dew: { name: 'Dew collector', by: 1.2, does: 'Your tank fills itself: +1.2 water a second, wherever you are.', ranks: [{ cost: { wood: 6, rubber: 4, sludge: 4 } }, { after: 'cloud', cost: { copper: 5, rubber: 6 } }, { after: 'ass', cost: { gold: 4, sludge: 10 } }, { after: 'crack', cost: { crystal: 5, copper: 8 } }] },
  flask: { name: 'Hip flask', by: 0.15, does: 'You get thirsty 15% slower. It’s water.', ranks: [{ cost: { scrap: 4, sludge: 6 } }, { after: 'cloud', cost: { copper: 6 } }, { after: 'ass', cost: { gold: 4 } }, { after: 'crack', cost: { crystal: 4 } }] },
  kit: { name: 'First aid tin', by: 0.6, does: 'Your wounds close 60% faster, as long as you’re not thirsty.', ranks: [{ cost: { scrap: 6, sludge: 8 } }, { after: 'cloud', cost: { copper: 5, sludge: 8 } }, { after: 'slayer', cost: { stone: 8, sludge: 10 } }, { after: 'crack', cost: { crystal: 4, sludge: 12 } }] },
  belt: { name: 'Tool belt', by: 0.2, does: 'The house, and everything you build, holds 20% longer.', ranks: [{ cost: { wood: 14, scrap: 6 } }, { after: 'cloud', cost: { copper: 8, wood: 12 } }, { after: 'slayer', cost: { stone: 12, wood: 12 } }, { after: 'quake', cost: { iron: 8, wood: 18 } }, { after: 'crack', cost: { crystal: 6, wood: 20 } }] },
  magnet: { name: 'Magnet', by: 0.15, reach: 1.6, does: 'Things come to you from further off, and 15% of the time there’s one more.', ranks: [{ after: 'cloud', cost: { copper: 6, scrap: 8 } }, { after: 'slayer', cost: { copper: 6, stone: 8 } }, { after: 'ass', cost: { gold: 4, copper: 6 } }, { after: 'crack', cost: { crystal: 5, iron: 6 } }] },
  filter: { name: 'Sea filter', by: 0.5, does: 'Stand in the sea to fill your tank. Every one after the first makes it 50% faster.', ranks: [{ after: 'cloud', cost: { copper: 8, rubber: 4, sludge: 4 } }, { after: 'quake', cost: { iron: 5, rubber: 6 } }, { after: 'crack', cost: { crystal: 4, copper: 6 } }] },
  spark: { name: 'Live wire', by: 24, jumps: 3, does: 'A blast jumps on to three more of them, like lightning. +24 damage.', ranks: [{ after: 'cloud', cost: { copper: 10, scrap: 6, sludge: 6 } }, { after: 'slayer', cost: { copper: 12, stone: 6 } }, { after: 'ass', cost: { gold: 5, copper: 10 } }, { after: 'crack', cost: { crystal: 8, copper: 10 } }] },
  pads: { name: 'Rubble pads', by: 0.15, does: '-15% damage taken.', ranks: [{ after: 'slayer', cost: { stone: 6, rubber: 8, sludge: 6 } }, { after: 'ass', cost: { gold: 4, stone: 12 } }, { after: 'crack', cost: { crystal: 5, stone: 12 } }] },
  boil: { name: 'Boiling water', by: 7, does: 'Whoever you’ve soaked goes on losing health: +7 a second.', ranks: [{ after: 'slayer', cost: { stone: 8, copper: 10 } }, { after: 'ass', cost: { gold: 5, stone: 10 } }, { after: 'crack', cost: { crystal: 5, copper: 10 } }] },
  valve: { name: 'Golden valve', by: 0.25, does: 'A blast takes 25% less water.', ranks: [{ after: 'ass', cost: { gold: 4, copper: 6, rubber: 4 } }, { after: 'crack', cost: { crystal: 5, gold: 6 } }] },
  stomp: { name: 'Golden landing', by: 40, does: 'Come down from high up and everybody round you goes up instead. +40 damage.', ranks: [{ after: 'ass', cost: { gold: 6, stone: 8, rubber: 6 } }, { after: 'crack', cost: { crystal: 5, gold: 8 } }] },
  hammer: { name: 'Water hammer', by: 30, reach: 5.5, does: 'Every blast shakes the ground: +30 damage to everybody round you, wherever you aim.', ranks: [{ after: 'quake', cost: { iron: 8, stone: 10 } }, { after: 'crack', cost: { crystal: 6, iron: 10 } }] },
  storm: { name: 'A cloud of your own', by: 90, cd: 4.5, reach: 14, does: 'It follows you about and strikes whoever is closest, every few seconds: 90 damage. It doesn’t do requests.', ranks: [{ after: 'crack', cost: { crystal: 12, iron: 8 } }] },
  twin: { name: 'Double nozzle', by: 0.5, reach: 15, does: 'A second jet that finds somebody on its own while you spray, with half the force. No extra water. Don’t ask.', ranks: [{ after: 'crack', cost: { crystal: 10, iron: 10 } }] },
};
/** The next rank of an upgrade: its price and whom it waits for. Null when he has them all. */
export const nextRank = (id, ups) => UPGRADES[id].ranks[ups[id] || 0] || null;

export const WATER = {
  /* holy is the big one in the middle: Jon can't empty it, only they can. sip: what each of them drinks per second. rest: seconds it stays dry once they have */
  hydrant: { max: 130, fill: 1.2, reach: 2.6 }, /* what still comes out with somebody sitting on it */ drip: 0.16, holy: { max: 300, fill: 40, reach: 4.2, sip: 2.6, rest: 20 }, barrel: { max: 140, fill: 0.7, reach: 2.4 },
  well: { max: 260, fill: 4, reach: 2.6 },
  fountain: { max: 300, fill: 8, reach: 3.6, heals: 3 },   // heals: health per second
  geyser: { max: 120, use: 20 },     // use: water per launch
  pile: { max: 150, use: 14, r: 5, dmg: 80, cd: 3.2 },
  coil: { max: 150, use: 9, r: 8.5, dmg: 52, jumps: 3, cd: 1.9 }, // jumps: how many more of them it goes on to
  flow: 70,              // per second into the tank
  turret: { max: 120, use: 9, range: 15, dps: 34 },
  cannon: { max: 200, use: 13, range: 21, dps: 72 },
  sprinkler: { max: 160, reach: 7, gives: 6 },   // gives: water per second to each thing that needs it
  cloud: { max: 130, reach: 6.6 },               // what leaks out of The Cloud each time it comes down
  sea: 32,                                       // per second through the sea filter
  planter: { max: 100, dry: 0.55, grow: 170, melons: 3 }, // dry: water lost per second. grow: seconds of being watered
};
/** What lies on the ground. reach: how close Jon has to come. max: piles, before the oldest one is gone. */
export const LOOT = { reach: 4.2, max: 90 };
/** What Jon starts with, of everything that is made once and kept. */
export const UPS = { ...Object.fromEntries(Object.keys(UPGRADES).map((k) => [k, 0])), ...Object.fromEntries(Object.keys(RECIPES).filter((k) => RECIPES[k].key).map((k) => [k, 0])) };
export const REPAIR = { item: 'wood', n: 2, gives: 0.4 };

/** Who comes. day: how dangerous it has to be before they turn up, see `danger`. scrap: how much falls off them; 0.3 is three times out of ten. */
export const FOES = {
  mook: { hp: 62, speed: 5.4, dmg: 11, r: 0.46, h: 1.72, mass: 1, day: 1, w: 1, sludge: 1, scrap: 0.3 },
  toad: { hp: 46, speed: 6.6, dmg: 7, r: 0.5, h: 0.95, mass: 0.75, day: 1, w: 0.6, sludge: 1 },
  charger: { hp: 210, speed: 4.3, dmg: 24, r: 0.62, h: 1.9, mass: 2.3, day: 2, w: 0.3, sludge: 3, scrap: 2 },
  pyro: { hp: 100, speed: 4.4, dmg: 13, r: 0.46, h: 1.72, mass: 1, day: 3, w: 0.4, sludge: 2, after: 'cloud', throws: 'fire' },
  rubbler: { hp: 230, speed: 3.5, dmg: 18, r: 0.6, h: 1.95, mass: 2.4, day: 4, w: 0.35, sludge: 3, after: 'slayer', throws: 'rock' },
  gasbag: { hp: 95, speed: 3.4, dmg: 7, r: 0.55, h: 1.3, mass: 0.8, day: 5, w: 0.35, sludge: 2, after: 'ass' },
  digger: { hp: 270, speed: 4.4, dmg: 20, r: 0.55, h: 1.6, mass: 2.2, day: 7, w: 0.35, sludge: 3, scrap: 1, after: 'quake' }, // comes most of the way under the ground
  spark: { hp: 230, speed: 5.6, dmg: 13, r: 0.42, h: 1.2, mass: 1.1, day: 9, w: 0.4, sludge: 2, scrap: 1, after: 'crack', sip: 26, reach: 7, burst: 90 }, // sip: water he takes out of whatever he hits. burst: what he does to those round him when he's soaked
  stalker: { hp: 290, speed: 5, dmg: 19, r: 0.44, h: 1.8, mass: 1.3, day: 11, w: 0.4, sludge: 3, scrap: 1, after: 'weave', blink: 7.5, every: [2.6, 4.2], wet: 0.3 }, // blink: how far he jumps, through anything. every: seconds between two of those. wet: soaked more than this, he can't
  /* The Memeweaver's puppets: Jon's own flatmates, on strings */
  on_slayer: { glb: 'slayer', size: 1.12, hp: 900, speed: 4.6, dmg: 15, r: 0.55, h: 2, mass: 3, day: 1e9, w: 0, sludge: 0 },
  on_ass: { glb: 'assman', size: 1.12, hp: 850, speed: 5, dmg: 19, r: 0.55, h: 2, mass: 3, day: 1e9, w: 0, sludge: 0 },
  on_quake: { glb: 'quake', size: 1.2, hp: 1050, speed: 4, dmg: 18, r: 0.65, h: 2.2, mass: 3.4, day: 1e9, w: 0, sludge: 0 },
  on_crack: { glb: 'crackler', size: 1.12, hp: 900, speed: 5, dmg: 15, r: 0.5, h: 2, mass: 3, day: 1e9, w: 0, sludge: 0 },
  bidet: { hp: 190, speed: 0, dmg: 6, r: 0.62, h: 1.35, mass: 9, day: 1e9, w: 0, sludge: 3 }, // never in a raid: it can't walk
  /* the small bosses: who they are is in MINIS */
  jonus: { hp: 380, speed: 8.2, dmg: 0, r: 0.42, h: 0.95, mass: 1.4, day: 1e9, w: 0, sludge: 1 },
  neighbor: { hp: 820, speed: 0, dmg: 15, r: 0.55, h: 1.75, mass: 2.6, day: 1e9, w: 0, sludge: 3 },
  slimak: { hp: 860, speed: 6.4, dmg: 14, r: 0.5, h: 1.8, mass: 2.4, day: 1e9, w: 0, sludge: 8 },
  chin: { hp: 920, speed: 4.6, dmg: 22, r: 0.56, h: 1.85, mass: 2.8, day: 1e9, w: 0, sludge: 4 },
  trash: { hp: 950, speed: 5.4, dmg: 20, r: 0.58, h: 1.4, mass: 2.6, day: 1e9, w: 0, sludge: 4 },
  hosi: { hp: 1150, speed: 4.2, dmg: 21, r: 0.56, h: 1.95, mass: 3, day: 1e9, w: 0, sludge: 4 },
  dj: { hp: 1150, speed: 5, dmg: 13, r: 0.7, h: 1.85, mass: 9, day: 1e9, w: 0, sludge: 4 },
  chief: { hp: 1200, speed: 4, dmg: 23, r: 0.55, h: 1.95, mass: 3, day: 1e9, w: 0, sludge: 4 },
};
/** The small bosses. One of them comes along on most nights, with the second wave, and later on a second one with the one after that. after: the big boss who has to be gone first. in, out: what they say. how: the trick, shown under the name until he has beaten them once. loot: what they leave, and twice that the first time. */
export const MINIS = {
  jonus: { name: 'Jónus', in: 'EVERYTHING MUST GO. INCLUDING ME.', out: 'Manager’s special...', how: 'Hose him down before he’s gone', loot: { scrap: 8, rubber: 5, melon: 2 } },
  neighbor: { name: 'The Neighbor', in: 'IS THAT A HYDRANT? AT THIS HOUR?', out: 'I’m writing to the council!', how: 'Blast her rocks back at her', loot: { scrap: 8, wood: 8, rubber: 4 } },
  slimak: { name: 'The Snail Man', in: 'HOLD ON TIGHT. NOT YOU.', out: 'He was the brains...', how: 'Blast him, and the snail lets go', after: 'cloud', loot: { copper: 6, sludge: 6, melon: 2 } },
  chin: { name: 'The Chinman', in: 'I CAN TAKE IT.', out: 'I couldn’t take it.', how: 'When it fills up, blast it', after: 'cloud', loot: { copper: 7, rubber: 6 } },
  trash: { name: 'Garbage Ass', in: 'IS THIS SEAT TAKEN?', out: 'One man’s trash...', how: 'Blast him off your hydrant', after: 'slayer', loot: { stone: 6, scrap: 12, rubber: 6 } },
  hosi: { name: 'Evil Hósi', in: 'LOOK AT ME.', out: 'You looked away...', how: 'Look away when he asks. Blast him when he spins', after: 'slayer', loot: { stone: 7, copper: 8 } },
  dj: { name: 'DJ Molex', in: 'MIND THE BEAT. IT MINDS YOU.', out: 'Last song...', how: 'Soak the deck to short it out', after: 'ass', loot: { gold: 3, copper: 8 } },
  chief: { name: 'The Chief of AI', in: 'I ASKED A CHATBOT HOW TO BEAT YOU.', out: 'It said you’d say that...', how: 'Three blasts knock his crown off. Then hose it away from him', after: 'ass', loot: { gold: 4, scrap: 10 } },
};
/** Whose turn it is tonight, or nobody. met: how often each of them has been here. Whoever has been here least comes first, so the new ones after a big boss don't keep him waiting. */
export const nextMini = (beaten, met, l) => l < NIGHT.minis ? null : Object.keys(MINIS).filter((k) => !MINIS[k].after || beaten.has(MINIS[k].after)).reduce((a, k) => (a === null || (met[k]?.[0] || 0) < (met[a]?.[0] || 0) ? k : a), null);
/** How bad tonight is. The bosses he has beaten decide that, not the calendar: each of them counts for two. The nights since the last one add a little, most of it before the first boss, and then nothing more, so whoever takes his time is not punished for it. */
export const danger = (beaten, nights) => 1 + 2 * beaten + (beaten ? [0, 0.5, 1, 1] : [0, 1, 1.5, 2])[Math.max(0, Math.min(3, nights - 1))];
/** What they come for; `l` is `danger`. drink: how many of those who can go for the water in the middle; the rest go for what's built. scouts: the same, for the stragglers of the day, from day 2. see: how close Jon has to be before any other raider bothers with him. lure: how close the decoy has to be. rush: how much faster they go when they know what they want. last: seconds before dawn that the last wave comes; the way from the beach to the house takes them twenty-five of those. */
export const NIGHT = { alive: 26, count: (l, mates = 0) => Math.round(8 + 11.5 * l ** 0.73 + mates * (3 + l * 0.4)), /* word gets around: more of them come when there is somebody to come for */ /* they come in waves, all at once */ waves: (l) => Math.min(5, 2 + Math.floor(l / 2)), /* from when on they come from two sides at a time */ sides: 3, /* and they can take more, and hit harder */ tough: (l) => 1 + Math.min(1.9, (l - 1) * 0.17), fierce: (l) => 1 + Math.min(0.5, (l - 1) * 0.05), /* and the big ones become more common */ big: 0.35, /* how many of them are after Jon himself */ hunt: (l) => Math.min(0.4, 0.2 + l * 0.05), drink: 0.5, scouts: 0.35, see: 4.5, lure: 21, rush: 1.3, last: 66, /* how bad it has to be before the small bosses come, and before two of them come in one night */ minis: 2, pair: 5 };

/** Jon's house. hp, and more for every repair. patch: what mending the damage takes and gives. stone: how much less it feels once the walls are stone. eaves: health per second and reach, once the pipes point the right way. bath: health per second at the tub. sting: what hitting the shutters does to whoever does it. glare: how far the lights shine, and how fast whoever walks into them still is. wake: health you wake up with, before and after the roof; with curtains it's all of it. sofa: health per second for whoever lives in the garage, whatever else is going on. left: how much of it still stands after they have wrecked it. */
export const HOUSE = { hp: 900, more: 150, patch: { cost: { wood: 3 }, gives: 0.25 }, stone: 0.7, eaves: { dps: 7, reach: 2.8 }, bath: 4, wake: [60, 90], left: 0.4, near: 4, sting: 34, glare: { reach: 9, slow: 0.7 }, sofa: 8 };
/** What has to be done to it, in the order it's listed. part: house or garage. needs: what has to be there first. after: the boss it has to wait for. */
export const REPAIRS = {
  roof: { part: 'house', name: 'Patch the roof', cost: { wood: 14, rubber: 4 }, does: 'Dry beds. You wake up with more health.' },
  windows: { part: 'house', name: 'New windows', cost: { wood: 6, scrap: 8 }, does: 'Glass instead of planks. Somebody might be home.' },
  frame: { part: 'garage', name: 'Garage: posts and beams', cost: { wood: 24, scrap: 6 }, does: 'It’s starting to look like something. There’s a workbench in it.' },
  pipes: { part: 'house', name: 'Stop the leak', cost: { copper: 8, rubber: 6 }, after: 'cloud', does: 'New pipes. The water comes out along the eaves now, on whoever is trying to get in.' },
  lid: { part: 'garage', name: 'Garage: a roof', cost: { scrap: 14, copper: 6 }, after: 'cloud', needs: 'frame', does: 'Whoever lives in there gets back on his feet in half the time.' },
  walls: { part: 'house', name: 'Stone walls', cost: { stone: 14, wood: 8 }, after: 'slayer', does: 'The house feels 30% less of what they do to it.' },
  block: { part: 'garage', name: 'Garage: walls', cost: { stone: 16, copper: 4 }, after: 'slayer', needs: 'frame', does: 'Room for a workout. Whoever lives in there hits 25% harder.' },
  bath: { part: 'house', name: 'A golden bathroom', cost: { gold: 6, stone: 4, copper: 4 }, after: 'ass', does: 'Your wounds close by the tub. There was only room for it outside.' },
  door: { part: 'garage', name: 'Garage: the door', cost: { gold: 4, scrap: 12, rubber: 4 }, after: 'ass', needs: 'block', does: 'It goes up and down by itself. Whoever lives in there takes 50% more.' },
  shutters: { part: 'house', name: 'Iron shutters', cost: { iron: 10, wood: 8 }, after: 'quake', needs: 'windows', does: 'Whoever hits the house hurts himself.' },
  bunks: { part: 'garage', name: 'Garage: proper beds', cost: { iron: 8, wood: 14, rubber: 6 }, after: 'quake', needs: 'lid', does: 'No more mattresses on the floor. Whoever lives in there takes 30% more.' },
  power: { part: 'house', name: 'Proper wiring', cost: { crystal: 6, iron: 6, copper: 8 }, after: 'crack', needs: 'windows', does: 'Floodlights on every corner. Whoever comes near the house is 30% slower.' },
  gen: { part: 'garage', name: 'Garage: a generator', cost: { crystal: 5, iron: 8, copper: 6 }, after: 'crack', needs: 'lid', does: 'Hot coffee at all hours. Whoever lives in there strikes 25% more often.' },
  curtains: { part: 'house', name: 'Curtains, and a doormat', cost: { yarn: 8, gold: 2 }, after: 'weave', needs: 'windows', does: 'Now it’s a home. You wake up with all of your health.' },
  sofa: { part: 'garage', name: 'Garage: a sofa and a television', cost: { yarn: 8, crystal: 3, wood: 10 }, after: 'weave', needs: 'block', does: 'The television hangs behind the sofa. Nobody has mentioned it. Whoever lives in there gets better all the time, fights included.' },
};
export const BOSS = { cloud: 'The Cloud', slayer: 'The Slayer', ass: 'Ass Man', quake: 'The Quakewalker', crack: 'The Crackler', weave: 'The Memeweaver' };
/** Redoing something they broke costs half. */
export const repairCost = (id, half = []) => Object.fromEntries(Object.entries(REPAIRS[id].cost).map(([k, n]) => [k, half.includes(id) ? Math.ceil(n / 2) : n]));
/** Why this can't be done right now, or null when it can. */
export function repairBlocked(id, { done, half }, inv, beaten, home) {
  const r = REPAIRS[id]; if (done.includes(id)) return 'Done';
  if (r.after && !beaten.has(r.after)) return `First you have to beat ${BOSS[r.after]}`;
  if (r.needs && !done.includes(r.needs)) return `Needs “${REPAIRS[r.needs].name}” first`;
  if (!home) return 'You have to be at home';
  const m = missing(inv, repairCost(id, half)); return m.length ? 'Missing ' + m.map(([k, n]) => `${n} ${ITEMS[k].toLowerCase()}`).join(', ') : null;
}
/** Who moves into the garage once they're beaten, and what they do there at night. rest: seconds they need when they've had enough. range: how far from the house they go. */
export const MATES = {
  slayer: { name: 'The Slayer', hp: 420, rest: 16, range: 27, ball: 17, sweep: 28, cd: 2.6 },
  ass: { name: 'Ass Man', hp: 380, rest: 16, range: 32, hip: 28, clap: 14, cd: 2.4 },
  quake: { name: 'The Quakewalker', hp: 560, rest: 18, range: 26, stomp: 34, fault: 26, cd: 2.8 },
  crack: { name: 'The Crackler', hp: 500, rest: 17, range: 30, zap: 24, clap: 22, cd: 2.5 },
  weave: { name: 'The Memeweaver', hp: 460, rest: 17, range: 30, tie: 17, stab: 34, cd: 2.7 },
};

/** The Cloud. drain: water per second it takes out of the hydrants round it while it is up. home: how far from the middle of its place it goes; the same for the others. */
export const CLOUD = { hp: 3200, core: 2.1, body: 0.8, bolt: 16, packet: 10, wave: 13, slam: 26, drain: 8, down: 5.6, home: 27 };
/** The Slayer. hot: what gets through while he burns. open: while he lies there, put out. put: hose damage it takes to put him out, and how much more with each round. relight: per second, when nobody is spraying him. back: what his own ball does to him. */
export const SLAYER = { hp: 4000, hot: 0.35, open: 1.6, head: 1.5, put: 230, more: 45, relight: 0.07, down: 5, ball: 12, back: 120, dash: 15, boom: 15, sweep: 16, crack: 10, eight: 24, home: 26 };
/** Ass Man. shut: what gets through while nothing is wrong with him. open: while he's down. bowl: water into the open bowl before it runs over, and leak: how much of that drains away again per second. wall: how long he sits there after flying into something. */
export const ASS = { hp: 3600, shut: 0.5, open: 1.6, head: 1.5, bowl: 230, leak: 0.03, over: 5, wall: 4, winded: 2.6, stomp: 18, flush: 22, jet: 7, toss: 15, hip: 18, bolt: 12, clap: 21, drop: 20, wave: 13, built: 130, home: 24 };
/** The Quakewalker. shut: what gets through while he's standing. open: while he's down. phase: how much he has left when he gets worse. back: what his own boulder does to him; every third one puts him down for `stoned` seconds. prints: how many footprints the ground remembers. clean: how few there have to be left for it to forget, and forgot: how long he lies there when it does. recall: how long it takes the ground to remember. wash: how much of a footprint each splash takes. */
export const QUAKE = { hp: 6200, shut: 0.55, open: 1.6, head: 1.4, phase: [0.68, 0.36], back: 200, stoned: 3.8, prints: 26, clean: 5, forgot: 5.5, recall: 2.8, wash: 0.16, stomp: 20, wave: 13, boulder: 20, leap: 25, fault: 16, spire: 12, rage: 18, trail: 9, built: 130, home: 26 };
/** The Crackler. live: how much of what gets through is left while he's charged, and feedback: what comes back up the stream. wet: how much each splash adds to a wet patch, deep: how wet it has to be before he runs into the ground there, dry: how much of it goes per second. earthed, again: how long he lies there, and seconds before it can happen again. coil: how high up he sits. drained: how long he's down after the walls. */
export const CRACK = { hp: 8000, shut: 0.6, open: 1.6, head: 1.4, live: 0.5, feedback: 8, phase: [0.7, 0.38], coil: 7.3, wet: 0.07, deep: 0.45, dry: 0.04, earthed: 5, again: 9, drained: 5, neck: 25, knuckle: 16, dash: 21, beam: 11, back: 26, wall: 19, orb: 12, built: 130, home: 26 };
/** The Memeweaver. hand: what each of his hands can take before it goes limp; stuck: how much more of it gets through while it's wedged in the floor; through: how much of that he feels himself. guard: what gets through to his face while he has a hand to hold up. slump: how long he lies there, limp: how long the hand does. friend: how much of him each freed flatmate takes. fake: how much he has left when he pretends that he hasn't. feed: what the bottom of the feed does. scroll: how fast the floor goes. wait: seconds between what a puppet does. */
export const WEAVE = { hp: 14000, hand: 1150, stuck: 1.6, through: 0.3, guard: 0.06, open: 1.5, head: 1.3, phase: [0.68, 0.38], fake: 0.2, slump: 6.2, limp: 7.6, friend: 0.05, slam: 32, sweep: 28, clap: 36, caption: 27, stitch: 19, feed: 28, wave: 17, scroll: 4.8, wait: [1.6, 2.6], built: 130, home: 30 };
export const FIRE = { r: 1.6, life: 9, jon: 9, built: 7 }; // damage per second

/** What Beggó has on the truck. cost and gives: materials. a: how many a day; one: he only has the one. after: not before that boss is beaten. Everything has to cost something real, or everybody buys everything. Change this table as you like: only the ones without `gives` do something of their own, in `src/beggo.js`. */
export const STOCK = {
  crate: { name: 'Mystery crate', cost: { scrap: 10 }, a: 3, does: 'He doesn’t know what’s in it either. It’s heavy.' },
  sludge: { name: 'He buys sludge', cost: { sludge: 6 }, gives: { scrap: 4 }, a: 4, does: 'He won’t say what for.' },
  melon: { name: 'Used melons', cost: { scrap: 5 }, gives: { melon: 2 }, a: 3, does: 'Two of them. Nobody has eaten them yet. That was the wrong word.' },
  rumour: { name: 'A rumour', cost: { scrap: 6 }, a: 2, does: 'Some around here would help you, if you did the right thing by them. He has heard what.' },
  insure: { name: 'Bag insurance', cost: { rubber: 6, scrap: 4 }, hold: 1, does: 'The next time you go down, your bag comes home with you.' },
  ride: { name: 'A ride home', cost: { scrap: 2 }, does: 'He drives. Don’t look at the road. He doesn’t.' },
  shift: { name: 'Night shift', cost: { scrap: 14, rubber: 6 }, hold: 1, does: 'Tonight he parks at your place and throws hydrants at them.' },
  copper: { name: 'Copper, fell off something', cost: { scrap: 9 }, gives: { copper: 2 }, a: 3, after: 'cloud', does: 'You could mine it yourself. You could also not.' },
  brolly: { name: 'An umbrella', cost: { scrap: 14, rubber: 10 }, one: 1, does: 'Hovering takes half the water. LIKE NEW. ASK NOTHING.' },
  duck: { name: 'A rubber duck', cost: { copper: 6, rubber: 12 }, one: 1, after: 'cloud', does: 'It sits on the big hydrant and stares. They drink 40% slower.' },
  stone: { name: 'Somebody’s wall', cost: { copper: 5, scrap: 5 }, gives: { stone: 4 }, a: 3, after: 'slayer', does: 'They weren’t using it at the time.' },
  sign: { name: '“BEWARE OF JON”', cost: { stone: 10, wood: 10, scrap: 10 }, one: 1, after: 'slayer', does: 'One in seven who can read turns round.' },
  gold: { name: 'Gold teeth', cost: { copper: 8, stone: 8 }, gives: { gold: 2 }, a: 2, after: 'ass', does: 'Two. He’s smiling with his mouth closed today.' },
  iron: { name: 'Half a railing', cost: { gold: 2, copper: 4 }, gives: { iron: 3 }, a: 2, after: 'quake', does: 'Don’t lean on anything on your way home.' },
  crystal: { name: 'A chandelier', cost: { iron: 4, gold: 2 }, gives: { crystal: 3 }, a: 2, after: 'crack', does: 'It was still lit when he took it.' },
  yarn: { name: 'Somebody’s sweater', cost: { crystal: 2, copper: 6 }, gives: { yarn: 3 }, a: 2, after: 'weave', does: 'Still warm. Pull the thread and don’t look at the label.' },
};
export const SHOP = { brolly: 0.5, duck: 0.6, sign: 0.86, throw: { cd: 5, dmg: 110, r: 3.4, range: 30 } };
/** What is in a crate, and how likely. Better things turn up once he has better suppliers. */
export const CRATE = [{ w: 3, gives: { wood: 14 } }, { w: 3, gives: { rubber: 9 } }, { w: 3, gives: { sludge: 9, melon: 1 } }, { w: 2, gives: { scrap: 18 } }, { w: 1, gives: { scrap: 1 } }, { w: 4, after: 'cloud', gives: { copper: 6 } }, { w: 4, after: 'slayer', gives: { stone: 8 } }, { w: 3, after: 'ass', gives: { gold: 4 } }, { w: 4, after: 'quake', gives: { iron: 6 } }, { w: 4, after: 'crack', gives: { crystal: 5 } }, { w: 4, after: 'weave', gives: { yarn: 5 } }];
export const crate = (beaten, x) => { const L = CRATE.filter((c) => !c.after || beaten.has(c.after)); x *= L.reduce((a, c) => a + c.w, 0); for (const c of L) if ((x -= c.w) <= 0) return c.gives; return L[0].gives; };
/** Why he won't sell it, or null when he will. sold: how many of each today. own: what Jon has already. */
export function refused(id, { sold = {}, own = {} }, inv, beaten) {
  const d = STOCK[id]; if (d.after && !beaten.has(d.after)) return `Not before you’ve beaten ${BOSS[d.after]}`; if (own[id]) return d.one ? 'He only had the one' : 'You have that already'; if (d.a && (sold[id] || 0) >= d.a) return 'Sold out. Try tomorrow';
  const m = missing(inv, d.cost); return m.length ? 'Missing ' + m.map(([k, n]) => `${n} ${ITEMS[k].toLowerCase()}`).join(', ') : null;
}
/** The ones nobody tells you about. Each of them comes for something you did. hint: what Beggó has heard. */
export const PALS = {
  mario: { name: 'Mario', hint: 'There’s a dog by the pond, northwest of your place. He’d follow anybody who shares a melon with him.', melons: 2, fetch: 38, range: 26, dmg: 16, cd: 5 },
  catienne: { name: 'Catienne', hint: 'There’s a cat who only respects those who get through a whole night without a scratch.', kills: 5, dmg: 46, range: 28, cd: 1.5 },
  father: { name: 'Father Jon', hint: 'A man of the cloth keeps count of who goes down. After the third time he takes an interest.', downs: 3, wakes: 0.6, heals: 2.2, reach: 6 },
  gary: { name: 'Gary', hint: 'Leave ripe melons in a planter all night and don’t touch them. Something comes for them.', range: 24, cd: 13, big: 140 },
};

/** What to do next. home: at the front door. gate: at this portal, or on the other side of it; in: his own challenge, in the middle. mine: the nearest place to get that. shop: at the truck. */
export const GOALS = [
  { id: 'fill', text: 'Fill your tank at a hydrant' },
  { id: 'wood', text: 'Hose or blast trees: 10 wood', need: ['wood', 10] },
  { id: 'scrap', text: 'Blast a car wreck: 4 scrap', need: ['scrap', 4] },
  { id: 'bench', text: 'Build a workbench' },
  { id: 'roof', text: 'The roof leaks. Go home and patch it', home: 1 },
  { id: 'planter', text: 'Build a planter and water it' },
  { id: 'upgrade', text: 'Make an upgrade at the workbench' },
  { id: 'night', text: 'Keep them off the house until dawn' },
  { id: 'beggo', text: 'There’s a truck parked by the road. See what he’s selling', shop: 1 },
  { id: 'turret', text: 'Build a sprinkler turret' },
  { id: 'frame', text: 'Put up the garage: posts and beams', home: 1 },
  { id: 'mast', text: 'Make a signal mast at the workbench' },
  { id: 'open_cloud', text: 'Take the mast to the first portal', gate: 'cloud' },
  { id: 'cloud', text: 'Go through the portal and beat The Cloud', gate: 'cloud', in: 1 },
  { id: 'copper', text: 'Your hose cuts copper now. Mine a vein: 4 copper', need: ['copper', 4], mine: 'copper' },
  { id: 'pipes', text: 'Go home and stop the leak', home: 1 },
  { id: 'table', text: 'Make a pool table at the workbench' },
  { id: 'open_slayer', text: 'Take the table to the second portal', gate: 'slayer' },
  { id: 'slayer', text: 'Rack them up on the other side and beat The Slayer', gate: 'slayer', in: 1 },
  { id: 'stone', text: 'Your hose cuts stone now. Mine some granite: 4 stone', need: ['stone', 4], mine: 'stone' },
  { id: 'block', text: 'Give the garage walls. Somebody lives there now', home: 1 },
  { id: 'throne', text: 'Make a marble throne at the workbench' },
  { id: 'open_ass', text: 'Take the throne to the third portal', gate: 'ass' },
  { id: 'ass', text: 'Pull the chain on the other side and beat Ass Man', gate: 'ass', in: 1 },
  { id: 'gold', text: 'Your hose cuts gold now. Find a vein: 4 gold', need: ['gold', 4], mine: 'gold' },
  { id: 'drum', text: 'Make a big drum at the workbench' },
  { id: 'open_quake', text: 'Take the drum to the fourth portal', gate: 'quake' },
  { id: 'quake', text: 'Step in the concrete on the other side and beat The Quakewalker', gate: 'quake', in: 1 },
  { id: 'iron', text: 'Your hose cuts iron now. Mine a vein: 4 iron', need: ['iron', 4], mine: 'iron' },
  { id: 'shutters', text: 'Put iron shutters on the house', home: 1 },
  { id: 'rod', text: 'Make a lightning rod at the workbench' },
  { id: 'open_crack', text: 'Take the rod to the fifth portal', gate: 'crack' },
  { id: 'crack', text: 'Throw the switch on the other side and beat The Crackler', gate: 'crack', in: 1 },
  { id: 'crystal', text: 'Your hose cuts crystal now. Find some: 4 crystal', need: ['crystal', 4], mine: 'crystal' },
  { id: 'power', text: 'Give the house proper wiring', home: 1 },
  { id: 'screen', text: 'Make a big screen at the workbench' },
  { id: 'open_weave', text: 'Take the screen to the last portal, out on the sandbar', gate: 'weave' },
  { id: 'weave', text: 'Press “Skip ad” on the other side and beat The Memeweaver', gate: 'weave', in: 1 },
  { id: 'yarn', text: 'Your hose cuts yarn now. Find a ball of it: 4 yarn', need: ['yarn', 4], mine: 'yarn' },
  { id: 'curtains', text: 'Hang curtains. That’s what makes it a home', home: 1 },
  { id: 'home', text: 'Finish the house and the garage', home: 1 },
];

export const newInv = () => Object.fromEntries(Object.keys(ITEMS).map((k) => [k, 0]));
export const missing = (inv, cost) => Object.entries(cost).filter(([k, n]) => (inv[k] || 0) < n).map(([k, n]) => [k, n - (inv[k] || 0)]);
/** What's on the list, given who has been beaten. */
export const known = (beaten) => Object.keys(RECIPES).filter((k) => !RECIPES[k].after || beaten.has(RECIPES[k].after));
/** What it takes to make one, or one more. */ export const costOf = (id, ups) => RECIPES[id]?.cost || nextRank(id, ups)?.cost || {};
/** Why you can't make this right now, or null when you can. */
export function blocked(id, inv, ups, nearBench, beaten = new Set()) {
  const r = RECIPES[id], n = r ? null : nextRank(id, ups);
  if (r?.up && (ups[id] || 0) >= r.max) return 'You have it'; if (!r && !n) return 'All there is';
  if (n?.after && !beaten.has(n.after)) return `First you have to beat ${BOSS[n.after]}`;
  if ((!r || r.bench) && !nearBench) return 'Needs a workbench nearby';
  const m = missing(inv, costOf(id, ups));
  return m.length ? 'Missing ' + m.map(([k, n]) => `${n} ${ITEMS[k].toLowerCase()}`).join(', ') : null;
}
export function pay(inv, cost) { if (missing(inv, cost).length) return false; for (const k in cost) inv[k] -= cost[k]; return true; }

/** Units that fall out when something goes from `before` to `after` health. */
export function yielded(kind, before, after) {
  const d = NODES[kind], per = d.hp / d.units, left = (hp) => Math.ceil(Math.max(0, hp) / per - 1e-9);
  return left(before) - left(after);
}

/** time: seconds since the first dawn. */
export function clock(time) {
  const day = Math.floor(time / CLOCK.len) + 1, t = time % CLOCK.len, night = t >= CLOCK.day, h = CLOCK.dusk;
  // 1 in daylight, 0 at night; it fades over dusk and over the last seconds before dawn
  const light = t < CLOCK.day - h ? 1 : t < CLOCK.day ? (CLOCK.day - t) / h : t > CLOCK.len - h ? (t - CLOCK.len + h) / h : 0;
  return { day, t, night, light, left: (night ? CLOCK.len : CLOCK.day) - t, k: night ? (t - CLOCK.day) / CLOCK.night : t / CLOCK.day };
}
export const nextDawn = (time) => (Math.floor(time / CLOCK.len) + 1) * CLOCK.len;

/** One step of being alive. Returns the health change. */
export function live(b, dt, sinceHit) {
  b.thirst = Math.max(0, b.thirst - BODY.dry * (1 - UPGRADES.flask.by * (b.ups?.flask || 0)) * dt);
  if (b.thirst <= 0) return -BODY.parched * dt;
  return b.thirst > BODY.regenAt && sinceHit > BODY.regenWait ? BODY.regen * (1 + UPGRADES.kit.by * (b.ups?.kit || 0)) * dt : 0;
}

export const SAVE_V = 1;
/** Which island. The first one was a fifth of the size, and what a save says about places on it means nothing here. */ export const MAP = 2;
/** From the old island to this one. He keeps the days, the house and whoever he has beaten, gets back what everything he had built cost, whatever was in it and whatever lay on the ground, and starts at his own front door. A mast, a table or a throne he keeps as the key it is now. */
export function move(s) {
  const give = (c) => { for (const k in c || {}) if (k in s.inv && c[k] > 0) s.inv[k] += c[k]; }; s.p.ups = { ...UPS, ...s.p.ups };
  for (const b of s.built) { const r = RECIPES[b?.k]; if (!r) continue; if (r.key && !s.p.ups[b.k]) s.p.ups[b.k] = 1; else give(r.cost); if (b.k === 'planter' && b.grow >= 1) give({ melon: WATER.planter.melons }); }
  for (const b of Array.isArray(s.bags) ? s.bags : []) give(b?.inv); for (const l of Array.isArray(s.loot) ? s.loot : []) if (Array.isArray(l)) give({ [l[0]]: l[1] });
  for (const k in RECIPES) if (s.beaten.includes(RECIPES[k].key)) { s.p.ups[k] = 1; s.goals = [...(s.goals || []), k, 'open_' + RECIPES[k].key]; } else if (RECIPES[k].key && !s.p.ups[k]) s.goals = (s.goals || []).filter((g) => g !== k); s.goals = [...new Set(s.goals)];
  s.opened = [...s.beaten]; s.built = []; s.bags = []; s.loot = []; s.nodes = []; delete s.springs; for (const k of ['x', 'z', 'yaw']) delete s.p[k]; s.map = MAP; s.moved = 1; return s;
}
/** From the time of levels: every rank of a skill is a rank of the upgrade that does the same now. Three of Pressure were worth one nozzle. */
const WAS = { tough: 'vest', quick: 'boots', thrift: 'grip', camel: 'flask', mend: 'kit', luck: 'magnet', handy: 'belt' };
const unlearn = (s) => { const u = s.p.ups, n = (k) => Math.max(0, Math.floor(s.skills[k]) || 0); for (const k in WAS) u[WAS[k]] += n(k); u.nozzle += Math.floor(n('strong') / 3); delete s.skills; delete s.xp; };
/** Anything unreadable, or from another version, counts as no save. */
export function readSave(text) {
  try { const s = JSON.parse(text); if (!s || s.v !== SAVE_V || !Number.isFinite(s.time) || !Array.isArray(s.built) || !s.p) return null; s.inv = { ...newInv(), ...s.inv }; s.beaten = Array.isArray(s.beaten) ? s.beaten : []; if (s.map !== MAP) move(s); s.opened = (Array.isArray(s.opened) ? s.opened : []).filter((n) => BOSS[n]); s.built = s.built.filter((b) => RECIPES[b?.k]?.place); s.p.ups = { ...UPS, ...s.p.ups }; if (s.skills) unlearn(s); for (const k in s.p.ups) if (!(k in UPS)) delete s.p.ups[k]; else s.p.ups[k] = Math.max(0, Math.min(UPGRADES[k]?.ranks.length || 1, Math.floor(s.p.ups[k]) || 0)); s.goals = Array.isArray(s.goals) ? s.goals : []; if (Object.keys(UPGRADES).some((k) => s.p.ups[k])) s.goals.push('upgrade'); { const m = s.met || {}; s.met = {}; for (const k in MINIS) if (Array.isArray(m[k])) s.met[k] = [0, 1].map((i) => Math.max(0, Math.floor(m[k][i]) || 0)); } if (!Number.isFinite(s.since)) s.since = clock(s.time).day; s.pals = (Array.isArray(s.pals) ? s.pals : []).filter((n) => PALS[n]); const h = s.house || {}, ids = (L) => [...new Set(Array.isArray(L) ? L : [])].filter((n) => REPAIRS[n]); s.house = { hp: Number.isFinite(h.hp) ? h.hp : null, done: ids(h.done), half: ids(h.half), safe: h.safe || 0 }; /* it was finished, and now there's more to do */ if (Object.keys(REPAIRS).some((n) => !s.house.done.includes(n) && !s.house.half.includes(n))) s.goals = s.goals.filter((g) => g !== 'home'); return s; } catch (e) { return null; }
}
