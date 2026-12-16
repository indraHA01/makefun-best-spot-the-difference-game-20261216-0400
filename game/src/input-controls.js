// input-controls.js — mouse and keyboard, translated into cabinet actions.
// Clicks land on panels, buttons, scene tabs or the menu's diorama cards.

import { PANELS, startScene, markAt, useHint } from './game-state.js';
import { BUTTONS } from './render-cabinet.js';
import { toggleMute } from './audio-synth.js';

function canvasPoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (event.clientX - rect.left) * (canvas.width / rect.width),
    y: (event.clientY - rect.top) * (canvas.height / rect.height),
  };
}

const inRect = (pt, r) => pt.x >= r.x && pt.x <= r.x + r.w && pt.y >= r.y && pt.y <= r.y + r.h;

export function attachInput(canvas, game, nowFn) {
  canvas.addEventListener('pointerdown', (event) => {
    canvas.focus();
    const pt = canvasPoint(canvas, event);
    const now = nowFn();
    if (game.screen === 'menu') {
      for (let i = 0; i < 3; i++) {
        if (inRect(pt, { x: 390, y: 330 + i * 72, w: 500, h: 58 })) { startScene(game, i, now); return; }
      }
      return;
    }
    if (game.screen !== 'playing') {
      if (game.screen === 'sceneDone') startScene(game, game.sceneIndex + 1, now);
      else if (game.screen === 'cabinetDone') { game.score = 0; game.misses = 0; game.hintsUsed = 0; startScene(game, 0, now); }
      else if (game.screen === 'timeUp') startScene(game, game.sceneIndex, now);
      return;
    }
    for (const b of BUTTONS) {
      if (!inRect(pt, b)) continue;
      if (b.id === 'hint') useHint(game, now);
      if (b.id === 'restart') startScene(game, game.sceneIndex, now);
      if (b.id === 'menu') game.screen = 'menu';
      return;
    }
    for (let i = 0; i < 3; i++) {
      if (inRect(pt, { x: 28 + i * 118, y: 84, w: 108, h: 26 })) { startScene(game, i, now); return; }
    }
    PANELS.forEach((panel, i) => {
      if (inRect(pt, panel)) {
        game.reticle.visible = false;
        markAt(game, i, (pt.x - panel.x) / panel.w, (pt.y - panel.y) / panel.h, now);
      }
    });
  });

  canvas.addEventListener('keydown', (event) => {
    const now = nowFn();
    const key = event.key.toLowerCase();
    const step = event.shiftKey ? 0.012 : 0.045;
    if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(key)) event.preventDefault();
    if (key.startsWith('arrow')) {
      game.reticle.visible = true;
      if (key === 'arrowleft') game.reticle.x -= step;
      if (key === 'arrowright') game.reticle.x += step;
      if (key === 'arrowup') game.reticle.y -= step;
      if (key === 'arrowdown') game.reticle.y += step;
      if (game.reticle.x < 0 && game.reticle.panel === 1) { game.reticle.panel = 0; game.reticle.x = 1; }
      if (game.reticle.x > 1 && game.reticle.panel === 0) { game.reticle.panel = 1; game.reticle.x = 0; }
      game.reticle.x = Math.min(1, Math.max(0, game.reticle.x));
      game.reticle.y = Math.min(1, Math.max(0, game.reticle.y));
      return;
    }
    if (key === 'enter' || key === ' ') {
      if (game.screen === 'menu') startScene(game, game.sceneIndex, now);
      else if (game.screen === 'sceneDone') startScene(game, game.sceneIndex + 1, now);
      else if (game.screen === 'cabinetDone') { game.score = 0; startScene(game, 0, now); }
      else if (game.screen === 'timeUp') startScene(game, game.sceneIndex, now);
      else if (game.reticle.visible) markAt(game, game.reticle.panel, game.reticle.x, game.reticle.y, now);
      return;
    }
    if (key === 'h') useHint(game, now);
    else if (key === 'r' && game.screen !== 'menu') startScene(game, game.sceneIndex, now);
    else if (key === 'm') toggleMute();
    else if (key === 'escape') game.screen = 'menu';
    else if (['1', '2', '3'].includes(key)) startScene(game, Number(key) - 1, now);
    else if (key === 'tab') {
      event.preventDefault();
      game.reticle.visible = true;
      game.reticle.panel = 1 - game.reticle.panel;
    }
  });
}
