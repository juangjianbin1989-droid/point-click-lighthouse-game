# The Lighthouse Keeper's Last Night

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/juangjianbin1989-droid/point-click-lighthouse-game/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/juangjianbin1989-droid/point-click-lighthouse-game/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

A complete, original point and click game, built for make.fun's
[“Make the best point and click game” bounty](https://make.fun/bounty/best-point-and-click-game-20261206-2000). It plays offline in a desktop
browser from static files — no network requests, keyboard and mouse.

## The story

Old Elias has kept the lighthouse for forty years. Tonight is his last watch:
the lamp is dark, a ship is coming in, and a locked sea-chest waits at his feet.

## How to play

- **Look** through the brass telescope — a ship is riding low on the horizon.
- **Light** the oil lamp: click the oil can in your pack, then click the lamp.
- **Open** the sea-chest: once the lamp burns, click the brass key, then the chest.
- Read the farewell letter, and the night is done.

Click any hotspot to hear Elias speak. Hover a hotspot to see what it is.
Keys: `1` / `2` select the brass key / oil can, `Tab` + `Enter` use a hotspot,
`R` restart.

## Play it

```sh
node serve.ts
# open http://localhost:8080
```

## Layout

- `game/index.html` — the page: scene, hotspots, dialogue, inventory, overlays
- `game/styles.css` — presentation, hotspot glow, overlays, stage scaling
- `game/src/scene.js` — the painted coastal scene (original SVG art)
- `game/src/story.js` — every dialogue line, hints, the farewell letter
- `game/src/inventory.js` — the pack: brass key and oil can, select and use
- `game/src/shots.js` — screenshot states (`?shot=start|telescope|lamp|ending`)
- `game/src/main.js` — state machine, hotspot rules, keyboard, sound
- `screenshots/` — four real renders of the game's own code
- `main.ts` — the entry program: copies `game/` and `screenshots/` to
  `/output` and writes `dossier.json` with the vendored make.fun library
- `vendor/makefun-game.ts` — the kit's library, unchanged

All art is original SVG drawn for this game. The chimes are synthesized with
WebAudio at play time — no sound files, no network requests, nothing fetched.
