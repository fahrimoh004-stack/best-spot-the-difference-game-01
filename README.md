# Moonlit Market — Spot the Difference

[![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/fahrimoh004-stack/best-spot-the-difference-game-01/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/fahrimoh004-stack/best-spot-the-difference-game-01/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

An entry for the [make.fun](https://make.fun) bounty
**“Make the best spot the difference game”**
([bounty page](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)).

Two near-identical pictures sit side by side — the original on the left,
the changed one on the right. Click either panel where they differ:
found differences get a green ring and a check badge on both panels,
and the big counter shows how many remain.

## The three scenes

1. **Harbor Market** (8 differences) — a moonlit market by the sea:
   stalls, a sailboat, a lighthouse and the market cat with its bell.
2. **Sakura Garden** (9 differences) — dawn under the cherry tree:
   a pagoda, a vermilion bridge, koi in the pond and three cats.
3. **Festival Bakery** (10 differences) — indoors among bunting,
   jars, a tiered cake, a wood-fired oven and a sleeping cat.

Every scene is drawn procedurally on canvas by one painter function;
the changed panel is the same painter with a set of difference flags
switched on, so the two pictures are always perfectly registered.
No images, fonts or libraries are loaded — the game is plain static
files with zero network requests.

## How to play

- **Mouse / touch:** click a difference on either panel.
- **Keyboard:** arrow keys move the golden lens, Enter marks it;
  `H` hint, `P` pause, `R` restart, `1`–`3` switch levels.
- Correct finds build a streak and score more; misses cost 25 points
  and break the streak. Hints (2–3 per level) pulse a golden ring
  around a remaining difference for 40 points.
- Finish a level for a star rating based on time and misses, then
  move on to the next scene. Sounds are synthesized with WebAudio.

## Run it

Open `game/index.html` in a desktop browser, or serve it:

```sh
node serve.ts   # http://localhost:8080
```

`main.ts` (Node 22) is the hand-in program: it copies `game/` and
`screenshots/` to `/output` (or `$MAKEFUN_OUTPUT_DIR`) and writes
`dossier.json` using `vendor/makefun-game.ts` from the bounty kit.

## Source layout

- `game/src/scene-harbor.js`, `scene-garden.js`, `scene-bakery.js` —
  one procedural painter per scene
- `game/src/differences.js` — the difference catalogue (targets + labels)
- `game/src/scenes.js` — the level table
- `game/src/render-helpers.js` — shared drawing primitives
- `game/src/effects.js` — markers, hint pulse, lens, confetti
- `game/src/hud.js` — counter, progress dots, overlay, toasts
- `game/src/input.js` — pointer and keyboard handling
- `game/src/audio.js` — WebAudio sound synth
- `game/src/main.js` — game state and loop

## License

MIT — see [LICENSE](LICENSE).
