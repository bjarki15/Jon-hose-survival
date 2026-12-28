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
| Drink from the tank / eat a melon | R / Q | LB / RB |
| Turn what you're placing | Z or wheel | D-pad right |
| Pause | Esc or P | Start |

A day is five minutes and a night two and a half. At night they come out of the sea and go for what you built. Go down, and your bag stays where you fell. The game saves itself in the browser.

## Where things are
- `src/rules.js`: costs, health, thirst, the clock, who comes when. **Almost every number to tune is here.** Movement and weapon numbers are in `TUNE` in `src/player.js`.
- `src/world.js`: the island, sea, sky, light, collision, and what can be broken. Where the trees stand depends on the order things are placed in, so changing that breaks old saves: raise `SAVE_V`.
- `src/player.js`, `src/foes.js`, `src/built.js`: Jon, the enemies, everything you can build.
- `src/shapes.js`: models made in code. `src/ui.js`: the screen. `src/main.js`: camera, saving, the loop.
- From Jon Hose 2, nearly as they were: `rig`, `look`, `fx`, `hose`, `audio`, `input`, `assets`, `util`, plus the poses in `player.js` and `foes.js`.

## Tests
`npm test` checks the rules. `npm run test:play` plays the game in Chromium and needs Playwright; `SHOTS=folder` keeps pictures.

## Not in yet
Bosses that open up new districts, a bigger map, more enemies.

## Rights
Code, models, sound and music from [Jon Hose 2](https://github.com/Etienneg93/jon-hose-2) are used here with Etienne's permission. They remain his and are not under an open licence, so ask him before using them anywhere else. Three.js is MIT, the fonts are OFL; their licences are in `vendor/`.
