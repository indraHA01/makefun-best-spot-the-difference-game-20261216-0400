# The Living Cabinet

![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)
![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/indraHA01/makefun-best-spot-the-difference-game-20261216-0400/rank.svg)
![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/indraHA01/makefun-best-spot-the-difference-game-20261216-0400/reward.svg)

A spot-the-difference game built for the
[make.fun best spot the difference game bounty](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400).

You are the curator of a naturalist's cabinet. Three glass dioramas hang in
brass frames, each with a twin specimen beside it — and the twin is lying.
Ring every difference before the cabinet lights dim.

## The dioramas

1. **The Ant Observatory** — a meadow above, the colony below: royal nursery,
   seed store, fungus garden, crystal grotto. 10 differences, 4:00 on the clock.
2. **The Apiary Frames** — hive No. 4 opened like a book, honeycomb, a queen
   with a paint dot, jars and a smoker on the bench. 10 differences, 3:30.
3. **The Tidepool Shelf** — a rockpool at golden hour with a crab, an anemone,
   a lighthouse and a sandcastle. 11 differences, 3:00.

## How to play

- Click either specimen where it differs from its twin. A find rings gold on
  both panels, numbered in the order it fell, and the counter at the top
  always says how many are left to find.
- A miss costs five seconds. Streaks pay bonus points; finishing early pays
  five points per second left.
- **H** — the curator taps the glass: a hint ring around one unfound
  difference, for 40 points.
- Keyboard: arrow keys move the brass reticle (Tab swaps specimen),
  Enter/Space marks, 1–3 change diorama, R restarts, M mutes, Esc opens the menu.
- Every sound is synthesized with WebAudio; there are no audio files, no
  images, and no network requests. All art is drawn in code on a canvas.

## Running it

Serve `game/` with any static HTTP server and open `index.html` in desktop
Chrome. To produce the hand-in output:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

That copies `game/` and `screenshots/` to `out/` and writes `out/dossier.json`
with the vendored make.fun library.

## Source layout

- `game/src/scene-ant-observatory.js`, `scene-apiary-frames.js`,
  `scene-tidepool-shelf.js` — one diorama each: its differences and its painting.
- `game/src/scene-registry.js` — the three dioramas in visiting order.
- `game/src/art-helpers.js` — the shared painter toolkit and little creatures.
- `game/src/game-state.js` — the rules of the hunt, with no drawing.
- `game/src/render-cabinet.js` — brass frames, counter, rings, overlays.
- `game/src/input-controls.js` — mouse and keyboard.
- `game/src/audio-synth.js` — synthesized sound.
- `game/src/main.js` — boot and frame loop.

MIT licensed. Built by indra for make.fun.
