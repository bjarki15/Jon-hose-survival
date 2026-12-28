# Jon Hose: Survival

A survival crafting game in the browser. One island, one hose. You drink the water, grow with it, fight with it and break things with it, and there is never quite enough. Built on [Jon Hose 2](https://github.com/Etienneg93/jon-hose-2).

**Run it:** `npx serve` in this folder, then open the address it prints. No build step, and nothing is loaded from other sites. It has to be a web server: browsers block modules and models over `file://`.

| | Keyboard and mouse | Gamepad |
|---|---|---|
| Move / aim | WASD / mouse | Sticks |
| Spray (waters planters, fills turrets, breaks things) | Left mouse | RT |
| Blast (32 water; with less you swing the nozzle, which is free) | Right mouse or F | LT |
| Jump, hold to hover | Space | A |
| Dash | Shift | B |
| Use, pick, repair | E | X |
| Craft | Tab or C | Y |
| Skills | L | View |
| Drink from the tank / eat a melon | R / Q | LB / RB |
| Turn what you're placing | Z or wheel | D-pad right |
| Pause | Esc or P | Start |

A day is five minutes and a night two and a half. The big hydrant in the middle never runs out on you. At night they come out of the sea: about half of those who can drink go to empty it, the rest go for what you built, and they only bother with you if you're close or hurt them. Drunk dry, it stays that way for twenty seconds. From day 2 the odd one tries it by day too. Go down, and your bag stays where you fell. Experience stays with you. The game saves itself in the browser.

**Levels.** Everything you do gives experience: beating them, gathering, building, ticking off goals, making it to dawn, and most of all the bosses. Each level gives a little health back and one skill point. There are twenty levels, so 19 points, and 24 places to put them: health, damage, water, speed, thirst, healing, luck and sturdier buildings. A save from before there were levels gets credit for what it has done.

**The first boss (spoilers).** The Cloud has everybody's water. Build a signal mast, well away from home, and switch it on by day. While it's up the hydrants run dry, so bring full rain barrels; packets put out in the air give a little back. It comes down after every round and leaks: fill up and hit the red core. If you go down it leaves, and the mast calls it back. Beat it and the firewall on the eastern causeway falls. Behind it is the Boiler District, with copper, Pyros, and three new recipes: pressure cannon, sprinkler and sea filter.

**The second boss (spoilers).** The Slayer can't walk past a pool table. Build one near water, away from home, and rack them up after dark. He's on fire, and while he burns nearly nothing gets through: the hose, a sprinkler and his own balls, blasted back at him, all put him out. Then he's on his knees for five seconds. Blast the eight ball twice. Beat him and the big eight ball rolls off the bridge to Rubble Row, with stone, Rubblers, and the stone wall, the well and rubble pads.

**The third boss (spoilers).** Ass Man believes there is one throne, and that it's his. Build a marble one near water, well away from home, hose it full and pull the chain by day. He takes it and rides it. When the lid is up, hose the bowl full: it runs over, and he's down for five seconds. Break it and he fights on foot. Now he can't be stopped, only tricked: get a stone wall between you and his dash, stay out from under his landing, and jump the rings until he's out of breath. Beat him and the golden gate south of the Boiler District opens. Up the stairs is Cloudline, with gold, Bidets, Gasbags, and the fountain, the geyser and the golden valve.

## Where things are
- `src/rules.js`: costs, health, thirst, the clock, who comes when, experience and skills (`LEVEL`, `SKILLS`). **Almost every number to tune is here.** Movement and weapon numbers are in `TUNE` in `src/player.js`.
- `src/world.js`: the island, sea, sky, light, collision, and what can be broken. Where the trees stand depends on the order things are placed in, so changing that breaks old saves: raise `SAVE_V`.
- `src/player.js`, `src/foes.js`, `src/built.js`: Jon, the enemies, everything you can build.
- `src/cloud.js`: the first boss; the order of its attacks is in `PLAN`, its numbers in `CLOUD` in `rules.js`. `src/shots.js`: packets, fire, rings over the ground. `src/district.js`: the Boiler District and the firewall.
- `src/slayer.js`: the second boss, same layout, numbers in `SLAYER`. `src/pool.js`: his balls. `src/rubble.js`: Rubble Row and the eight ball on the bridge.
- `src/assman.js`: the third boss, same layout, numbers in `ASS`. `src/air.js`: the Bidet and the Gasbag. `src/cloudline.js`: Cloudline and the golden gate.
- `src/shapes.js`: models made in code. `src/ui.js`: the screen. `src/main.js`: camera, saving, the loop.
- From Jon Hose 2, nearly as they were: `rig`, `look`, `fx`, `hose`, `audio`, `input`, `assets`, `util`, `cloudface`, plus the poses in `player.js` and `foes.js`.

## Tests
`npm test` checks the rules. `npm run test:play`, `test:boss`, `test:slayer`, `test:ass`, `test:night` and `test:level` play the game in Chromium and need Playwright; `SHOTS=folder` keeps pictures. `BOT=3 node test/assman.js` only lets a simple player fight him three times, and `SIM=1,2,4 node test/night.js` plays those nights, for tuning.

## Not in yet
More bosses and the districts they open.

## Rights
Code, models, sound and music from [Jon Hose 2](https://github.com/Etienneg93/jon-hose-2) are used here with Etienne's permission. They remain his and are not under an open licence, so ask him before using them anywhere else. Three.js is MIT, the fonts are OFL; their licences are in `vendor/`.
