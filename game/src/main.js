// main.js — boots The Living Cabinet and runs its frame loop.
// ?shot=cover|apiary|tidepool|complete stages a tableau for screenshots;
// plain play starts at the menu with the first diorama behind the glass.

import { createGame, startScene, tickClock, stageShot, markAt } from './game-state.js';
import { renderCabinet } from './render-cabinet.js';
import { attachInput } from './input-controls.js';

const canvas = document.getElementById('cabinet');
const ctx = canvas.getContext('2d');
const game = createGame();
const bootAt = performance.now();

const shot = new URLSearchParams(location.search).get('shot');
if (shot) {
  stageShot(game, shot, bootAt);
} else {
  startScene(game, 0, bootAt);
  game.screen = 'menu';
}

attachInput(canvas, game, () => performance.now());
canvas.focus();

// A small handle for local play-testing in devtools; not used by the game.
window.livingCabinet = { game, markAt, startScene };

let last = bootAt;
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  tickClock(game, dt, now);
  game.marks = game.marks.filter((m) => now - m.at < 900);
  renderCabinet(ctx, game, now);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
