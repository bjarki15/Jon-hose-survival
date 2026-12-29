# Jon Hose: Survival

A survival crafting game in the browser. Jon lives in a house that leaks, next to a garage that was never finished. Repair the one and finish the other, and keep them standing at night. You drink the water, grow with it, fight with it and break things with it, and there is never quite enough. Built on [Jon Hose 2](https://github.com/Etienneg93/jon-hose-2).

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
| What’s left to fix at home | H, or E at the front door | View, then D-pad right |
| Map | M | View, then D-pad right |
| Drink from the tank / eat a melon | R / Q | LB / RB |
| Turn what you're placing | Z or wheel | D-pad right |
| Pause | Esc or P | Start |

A day is five minutes and a night two and a half. The big hydrant in the middle never runs out on you. At night they come out of the sea in waves, two on the first night and up to five later on, the last one the biggest. Every night there are more of them and they take more, and from the second night some are after Jon himself. About half of those who can drink go to empty it, the rest go for the house and what you built, and they only bother with you if you're close or hurt them. Drunk dry, it stays that way for twenty seconds. From day 2 the odd one tries it by day too. Go down, and you wake up at your own front door, but your bag stays where you fell. Experience stays with you. The game saves itself in the browser.

**The house.** Nine repairs, five on the house and four on the garage. Three you can do right away; the rest wait for a boss: two for The Cloud, two for The Slayer, two for Ass Man. Every one makes the house stronger and does something of its own. If they wear the house down to nothing at night, the last repair comes undone and costs half to do again, at most once a night. Wood mends ordinary damage. All nine done, and you've finished the game; you can go on living there.

**The island and the portals.** Home and the big hydrant are in the middle. There are ten small hydrants, a pond, and six portals, one for each big boss. A portal is locked until you make its key at the workbench and take it there: a signal mast for The Cloud, a pool table for The Slayer, a marble throne for Ass Man. On the other side is the boss’s own place, with the material the next key needs. The portal stays open, and time passes at home while you’re away. The last three, The Quakewalker, The Crackler and The Memeweaver, are boarded up for now. The map is on M. A save from the old, smaller island keeps its days, levels, house and beaten bosses; what was built outside comes back as materials, and Jon wakes up at home.

**The flatmates.** The Slayer and Ass Man move into the garage once you've beaten them (The Cloud doesn't: he's a cloud). By day they rest and patch the house a little. At night they fight for it: one throws pool balls and swings his cue, the other rams and claps. They can be knocked out for a while. More enemies come for each of them. Old saves get them too.

**Levels.** Everything you do gives experience: beating them, gathering, building, ticking off goals, making it to dawn, and most of all the bosses. Each level gives a little health back and one skill point. There are twenty levels, so 19 points, and 24 places to put them: health, damage, water, speed, thirst, healing, luck and sturdier buildings. A save from before there were levels gets credit for what it has done.

**The first boss (spoilers).** The Cloud has everybody's water. It lives in Server Town, south of home; press any key on its terminal. While it's up its hydrants run dry, but it can't reach the rain barrels; packets put out in the air give a little back. It comes down after every round and leaks: fill up and hit the red core. If you go down or go home it leaves, and you can call it back. The racks there are full of copper, for three new recipes (pressure cannon, sprinkler and sea filter) and the pool table.

**The second boss (spoilers).** The Slayer can't walk past a pool table. His portal is in the east and goes to the Boiler District, where it's always after dark. Rack them up. He's on fire, and while he burns nearly nothing gets through: the hose, a sprinkler and his own balls, blasted back at him, all put him out. Then he's on his knees for five seconds. Blast the eight ball twice. The place has stone, for the stone wall, the well, rubble pads and the throne. Pyros live there, and Rubblers once he's gone.

**The third boss (spoilers).** Ass Man believes there is one throne, and that it's his. His portal is in the southeast and goes up to Cloudline. Pull the chain, and he takes the throne and rides it. When the lid is up, hose the bowl full: it runs over, and he's down for five seconds. Break it and he fights on foot. Now he can't be stopped, only tricked: get a stone wall between you and his dash, stay out from under his landing, and jump the rings until he's out of breath. Mind the edge. Cloudline has gold, Bidets, Gasbags, and what the gold is for: the fountain, the geyser and the golden valve.

**Gathering.** What you break falls to the ground where it stood, and so do the scrap and sludge they lose. Walk up to it and it's yours. The hose reaches thirty metres, so nothing can be gathered from the hydrant.

**Running out.** Wrecks are back the next morning, trees and tyres after two days, and now and then scrap falls off those who come at night. The dew collector (workbench) fills your tank by itself, up to three of them.

## Where things are
- `src/rules.js`: costs, health, thirst, the clock, who comes when, experience and skills (`LEVEL`, `SKILLS`). **Almost every number to tune is here.** Movement and weapon numbers are in `TUNE` in `src/player.js`.
- `src/places.js`: where everything is: the shape of the island, portals, places behind them, hydrants, paths. Only numbers.
- `src/world.js`: the ground, sea, sky, light, collision, and what can be broken. Where the trees stand depends on `places.js` and the order things are placed in, so changing either breaks saves: raise `MAP` in `rules.js`, and `move` there pays people back.
- `src/portals.js`: the portals, their locks and keys, what calls each boss, and the trip through. `src/map.js`: the map.
- `src/player.js`, `src/foes.js`, `src/built.js`: Jon, the enemies, everything you can build.
- `src/cloud.js`: the first boss; the order of its attacks is in `PLAN`, its numbers in `CLOUD` in `rules.js`. `src/shots.js`: packets, fire, rings over the ground. `src/servers.js`: Server Town.
- `src/house.js`: the house and garage, with a before and an after for every repair in `REPAIRS` in `rules.js`. `src/mates.js`: the flatmates, numbers in `MATES`.
- `src/loot.js`: what lies on the ground.
- `src/slayer.js`: the second boss, same layout, numbers in `SLAYER`. `src/pool.js`: his balls. `src/district.js`: the Boiler District.
- `src/assman.js`: the third boss, same layout, numbers in `ASS`. `src/air.js`: the Bidet and the Gasbag. `src/cloudline.js`: Cloudline.
- `src/shapes.js`: models made in code. `src/ui.js`: the screen. `src/main.js`: camera, saving, the loop.
- From Jon Hose 2, nearly as they were: `rig`, `look`, `fx`, `hose`, `audio`, `input`, `assets`, `util`, `cloudface`, plus the poses in `player.js` and `foes.js`.

## Tests
`npm test` checks the rules. `npm run test:play`, `test:boss`, `test:slayer`, `test:ass`, `test:night`, `test:level`, `test:loot`, `test:home` and `test:portal` play the game in Chromium and need Playwright; `SHOTS=folder` keeps pictures. `BOT=3 node test/assman.js` only lets a simple player fight him three times, and `SIM=1,2,4 node test/night.js` plays those nights, for tuning.

## Not in yet
The small bosses from Jon Hose 2, who will come with the waves at night, and what's behind the last three portals.

## Rights
Code, models, sound and music from [Jon Hose 2](https://github.com/Etienneg93/jon-hose-2) are used here with Etienne's permission. They remain his and are not under an open licence, so ask him before using them anywhere else. Three.js is MIT, the fonts are OFL; their licences are in `vendor/`.
