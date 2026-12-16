// game-state.js — the rules of the hunt, with no drawing in sight.
// Click either specimen: a find rings gold on both, a miss costs five seconds.

import { SCENES } from './scene-registry.js';
import { playFind, playMiss, playHint, playWin, playTick } from './audio-synth.js';

export const PANELS = [
  { x: 26, y: 118, w: 600, h: 531, label: 'LEFT SPECIMEN' },
  { x: 654, y: 118, w: 600, h: 531, label: 'RIGHT SPECIMEN' },
];

export function createGame() {
  return {
    screen: 'menu',           // menu | playing | sceneDone | timeUp | cabinetDone
    sceneIndex: 0,
    found: new Set(),
    foundOrder: [],
    score: 0,
    streak: 0,
    bestStreak: 0,
    misses: 0,
    hintsUsed: 0,
    hintId: null,
    hintUntil: 0,
    timeLeft: SCENES[0].seconds,
    toast: '',
    toastUntil: 0,
    marks: [],                // {x, y, panel, kind, at} transient feedback
    particles: [],
    reticle: { panel: 0, x: 0.5, y: 0.5, visible: false },
    sceneScores: [null, null, null],
    frozenAt: null,           // screenshot staging freezes the clock
  };
}

export function scene(game) { return SCENES[game.sceneIndex]; }
export function remaining(game) { return scene(game).differences.length - game.found.size; }

export function startScene(game, index, now) {
  game.sceneIndex = index;
  game.screen = 'playing';
  game.found = new Set();
  game.foundOrder = [];
  game.streak = 0;
  game.hintId = null;
  game.timeLeft = scene(game).seconds;
  game.marks = [];
  game.particles = [];
  game.toast = `${scene(game).title} — ${scene(game).differences.length} differences hide between the twins`;
  game.toastUntil = now + 3400;
}

export function tickClock(game, dt, now) {
  if (game.screen !== 'playing' || game.frozenAt !== null) return;
  game.timeLeft -= dt;
  if (game.timeLeft <= 10.05 && game.timeLeft > 0) {
    const whole = Math.ceil(game.timeLeft);
    if (game.lastTickSecond !== whole) { game.lastTickSecond = whole; playTick(); }
  }
  if (game.timeLeft <= 0) {
    game.timeLeft = 0;
    game.screen = 'timeUp';
    game.toast = 'The cabinet lights dim — time is up';
    game.toastUntil = now + 4000;
  }
}

function burst(game, panel, fx, fy, now) {
  const p = PANELS[panel];
  for (let i = 0; i < 26; i++) {
    const a = Math.random() * Math.PI * 2;
    const speed = 40 + Math.random() * 130;
    game.particles.push({
      x: p.x + fx * p.w, y: p.y + fy * p.h,
      vx: Math.cos(a) * speed, vy: Math.sin(a) * speed - 60,
      born: now, life: 620 + Math.random() * 420,
      size: 2 + Math.random() * 3.4,
      color: ['#ffd95e', '#fff3da', '#7fd4a8', '#ef7aa0'][i % 4],
    });
  }
}

/** Mark a point (fractions of a panel). Returns 'found' | 'miss' | 'already' | null. */
export function markAt(game, panel, fx, fy, now) {
  if (game.screen !== 'playing') return null;
  const diffs = scene(game).differences;
  let best = null;
  for (const d of diffs) {
    const dist = Math.hypot(d.x - fx, (d.y - fy) * 0.885);
    if (dist <= Math.max(d.r, 0.055) && (!best || dist < best.dist)) best = { d, dist };
  }
  if (best && game.found.has(best.d.id)) {
    game.toast = 'Already in your notebook';
    game.toastUntil = now + 1600;
    return 'already';
  }
  if (best) {
    const d = best.d;
    game.found.add(d.id);
    game.foundOrder.push(d.id);
    game.streak += 1;
    game.bestStreak = Math.max(game.bestStreak, game.streak);
    const gained = 100 + (game.streak - 1) * 25;
    game.score += gained;
    if (game.hintId === d.id) game.hintId = null;
    game.marks.push({ panel, x: d.x, y: d.y, kind: 'found', at: now });
    burst(game, panel, d.x, d.y, now);
    burst(game, 1 - panel, d.x, d.y, now);
    game.toast = `Found: ${d.label}  (+${gained})`;
    game.toastUntil = now + 3000;
    playFind(game.streak);
    if (remaining(game) === 0) {
      const bonus = Math.round(game.timeLeft) * 5;
      game.score += bonus;
      game.sceneScores[game.sceneIndex] = game.score;
      game.screen = game.sceneIndex === SCENES.length - 1 ? 'cabinetDone' : 'sceneDone';
      game.toast = `Diorama complete — time bonus +${bonus}`;
      game.toastUntil = now + 5000;
      playWin();
    }
    return 'found';
  }
  game.misses += 1;
  game.streak = 0;
  game.timeLeft = Math.max(0, game.timeLeft - 5);
  game.marks.push({ panel, x: fx, y: fy, kind: 'miss', at: now });
  game.toast = 'Nothing differs there — five seconds, gone';
  game.toastUntil = now + 2200;
  playMiss();
  return 'miss';
}

/** A hint rings a generous circle around one unfound difference, for a price. */
export function useHint(game, now) {
  if (game.screen !== 'playing') return false;
  const left = scene(game).differences.filter((d) => !game.found.has(d.id));
  if (!left.length) return false;
  const pick = left[Math.floor(Math.random() * left.length)];
  game.hintId = pick.id;
  game.hintUntil = now + 2600;
  game.hintsUsed += 1;
  game.score = Math.max(0, game.score - 40);
  game.toast = 'The curator taps the glass… (−40)';
  game.toastUntil = now + 2400;
  playHint();
  return true;
}

export function formatClock(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

/** Stage a mid-hunt tableau for screenshots: real state, real rendering. */
export function stageShot(game, kind, now) {
  const plan = {
    cover: { scene: 0, found: 4, time: 152, score: 475 },
    apiary: { scene: 1, found: 5, time: 128, score: 1125 },
    tidepool: { scene: 2, found: 4, time: 96, score: 1900 },
    complete: { scene: 2, found: 11, time: 74, score: 2680 },
  }[kind] || { scene: 0, found: 4, time: 152, score: 475 };
  startScene(game, plan.scene, now);
  const diffs = scene(game).differences;
  for (let i = 0; i < plan.found; i++) {
    game.found.add(diffs[i].id);
    game.foundOrder.push(diffs[i].id);
  }
  game.score = plan.score;
  game.streak = 3;
  game.bestStreak = kind === 'complete' ? 7 : 3;
  game.timeLeft = plan.time;
  game.frozenAt = now;
  const last = diffs[plan.found - 1];
  game.toast = kind === 'complete'
    ? 'Cabinet complete — every twin told apart'
    : `Found: ${last.label}`;
  game.toastUntil = now + 60000;
  if (kind === 'complete') {
    game.screen = 'cabinetDone';
    game.sceneScores = [820, 1710, plan.score];
  }
  return game;
}
