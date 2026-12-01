# KEBUN SENJA

[![make.fun](https://make.fun/badge/best-gardening-game-20261201-2200.svg)](https://make.fun/bounty/best-gardening-game-20261201-2200)
[![rank](https://make.fun/badge/best-gardening-game-20261201-2200/Dropzdao/gardening-game/rank.svg)](https://make.fun/bounty/best-gardening-game-20261201-2200)
[![reward](https://make.fun/badge/best-gardening-game-20261201-2200/Dropzdao/gardening-game/reward.svg)](https://make.fun/bounty/best-gardening-game-20261201-2200)

An original gardening game built for the [make.fun "Make the best gardening game" bounty](https://make.fun/bounty/best-gardening-game-20261201-2200) ($100 prize pool).

## The game

A cozy twilight garden on 24 beds across four seasons. Plant bayam, wortel,
tomat and labu — each on its own schedule — water the soil every day, and
harvest when the crop is ripe. Every crop pays 50% more in its favourite
season, so the real choice is what to plant now versus what the season
rewards. Coins buy more seeds; a season goal of 120 coins keeps the pressure
on. One gardener, one watering can, twenty days a year.

- **Controls:** mouse to plant, water and harvest; keys 1-4 pick seeds,
  5 watering can, 6 harvest basket, N ends the day, P pauses, M mutes,
  R starts a new year.
- **Depth:** crops grow only on wet soil, moisture drains each day, and the
  season calendar shows all 20 days so you can plan around the bonus.
- **Original everything:** all art is drawn in code on a canvas, all sound
  is synthesized live with WebAudio. No assets, no network, no libraries —
  vanilla JavaScript only, playable offline from static files.

## Play it

```sh
node serve.ts
# open http://localhost:8080
```

Deterministic scenes for screenshots: `?shot=garden|water|harvest|season&seed=1`
(see `shots.json` — each scene is a real render of the game's own code).

## Screenshots

Four real renders, in `screenshots/`: the summer garden at its busiest, an
autumn watering run, a winter harvest with a full basket, and the last days
of the year. The first by name (`1-garden.jpg`) is the cover.

## Layout

- `game/index.html` — the page and its canvas
- `game/src/config.js` — every tuning number in one place
- `game/src/random.js` — seeded randomness (deterministic screenshots)
- `game/src/state.js` — garden state, seasons, prices
- `game/src/plants.js` — the rules: plant, water, harvest, end the day
- `game/src/input.js` — keyboard and mouse
- `game/src/audio.js` — synthesized sound effects
- `game/src/render.js` — all canvas drawing, HUD, calendar, inventories
- `game/src/shots.js` — deterministic scenes (`?shot=garden|water|harvest|season`)
- `game/src/main.js` — the frame loop, particles, wiring
- `main.ts` — the make.fun hand-in program (copies `game/` + `screenshots/`,
  writes `dossier.json`)
- `screenshots/` — four real renders of the game's own code

## License

MIT — see [LICENSE](LICENSE).
