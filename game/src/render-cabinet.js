// render-cabinet.js — paints the whole cabinet: brass frames, twin specimens,
// gold rings on finds, the remaining counter, clock, toast and overlays.

import { makePainter } from './art-helpers.js';
import { SCENES } from './scene-registry.js';
import { PANELS, scene, remaining, formatClock } from './game-state.js';
import { isMuted } from './audio-synth.js';

export const BUTTONS = [
  { id: 'hint', x: 872, y: 664, w: 118, h: 42, label: 'HINT  (H)' },
  { id: 'restart', x: 1002, y: 664, w: 118, h: 42, label: 'RESTART (R)' },
  { id: 'menu', x: 1132, y: 664, w: 118, h: 42, label: 'MENU' },
];

const INK = '#f3e9cf';
const BRASS = '#d8b25a';
const BRASS_DARK = '#9a7a34';

function rr(c, x, y, w, h, r, fill) {
  c.beginPath(); c.roundRect(x, y, w, h, r); c.fillStyle = fill; c.fill();
}
function text(c, str, x, y, size, color, align = 'center', weight = 700) {
  c.font = `${weight} ${size}px Georgia, serif`;
  c.textAlign = align; c.textBaseline = 'middle'; c.fillStyle = color;
  c.fillText(str, x, y);
}

function drawHeader(c, game, now) {
  const s = scene(game);
  text(c, 'THE LIVING CABINET', 28, 34, 30, INK, 'left', 800);
  text(c, `Diorama ${s.roman} · ${s.title} — ${s.subtitle}`, 28, 68, 17, '#cdbd8f', 'left', 400);
  // scene tabs
  SCENES.forEach((sc, i) => {
    const x = 28 + i * 118, y = 84;
    const active = i === game.sceneIndex;
    rr(c, x, y, 108, 26, 13, active ? BRASS : 'rgba(216,178,90,.16)');
    text(c, `${sc.roman} · ${sc.title.split(' ')[1]}`, x + 54, y + 14, 14, active ? '#2a1e08' : '#cdbd8f', 'center', 800);
  });
  // the counter the whole game hangs on
  const left = remaining(game);
  const pulse = game.screen === 'playing' && left <= 2 ? 1 + Math.sin(now * 0.008) * 0.04 : 1;
  c.save(); c.translate(640, 52); c.scale(pulse, pulse);
  rr(c, -128, -38, 256, 76, 18, '#1d3327');
  c.strokeStyle = BRASS; c.lineWidth = 2.5;
  c.beginPath(); c.roundRect(-128, -38, 256, 76, 18); c.stroke();
  text(c, left === 0 ? 'ALL FOUND!' : `${left} LEFT TO FIND`, 0, -10, 31, '#ffd95e', 'center', 800);
  text(c, `${game.found.size} of ${s.differences.length} differences ringed`, 0, 20, 15, '#cdbd8f');
  c.restore();
  // found pips under the counter
  s.differences.forEach((d, i) => {
    const x = 640 + (i - (s.differences.length - 1) / 2) * 26;
    c.beginPath(); c.arc(x, 99, 7, 0, Math.PI * 2);
    c.fillStyle = game.found.has(d.id) ? '#ffd95e' : 'rgba(243,233,207,.18)'; c.fill();
    if (game.found.has(d.id)) text(c, '✓', x, 100, 10, '#2a1e08', 'center', 800);
  });
  // score, streak, clock
  text(c, `SCORE ${game.score}`, 1252, 30, 24, INK, 'right', 800);
  text(c, game.streak > 1 ? `streak ×${game.streak} · misses ${game.misses}` : `misses ${game.misses} · hints ${game.hintsUsed}`, 1252, 58, 15, '#cdbd8f', 'right', 400);
  const frac = Math.max(0, game.timeLeft / s.seconds);
  rr(c, 952, 76, 300, 20, 10, 'rgba(243,233,207,.14)');
  const urgent = game.timeLeft <= 30 && game.screen === 'playing';
  rr(c, 952, 76, Math.max(20, 300 * frac), 20, 10, urgent ? '#e05252' : '#7fd4a8');
  text(c, `⏱ ${formatClock(game.timeLeft)}`, 1102, 87, 16, urgent ? '#fff' : '#10231a', 'center', 800);
  if (isMuted()) text(c, 'muted (M)', 1252, 106, 13, '#cdbd8f', 'right', 400);
}

function drawPanel(c, game, panelIndex, now) {
  const panel = PANELS[panelIndex];
  const s = scene(game);
  // brass frame + inner shadow
  rr(c, panel.x - 8, panel.y - 8, panel.w + 16, panel.h + 16, 16, BRASS_DARK);
  rr(c, panel.x - 4, panel.y - 4, panel.w + 8, panel.h + 8, 13, BRASS);
  const diffSet = panelIndex === 1 ? new Set(s.differences.map((d) => d.id)) : new Set();
  const painter = makePainter(c, panel.x, panel.y, panel.w, panel.h);
  s.draw(painter, diffSet, game.frozenAt !== null ? 1400 : now);
  // glass sheen
  const sheen = c.createLinearGradient(panel.x, panel.y, panel.x + panel.w, panel.y + panel.h);
  sheen.addColorStop(0, 'rgba(255,255,255,.10)');
  sheen.addColorStop(0.35, 'rgba(255,255,255,0)');
  sheen.addColorStop(1, 'rgba(255,255,255,.05)');
  c.fillStyle = sheen; c.fillRect(panel.x, panel.y, panel.w, panel.h);
  // specimen label plate
  rr(c, panel.x + panel.w / 2 - 104, panel.y + panel.h - 6, 208, 26, 8, '#2a1e08');
  text(c, panel.label, panel.x + panel.w / 2, panel.y + panel.h + 8, 15, BRASS, 'center', 800);
  // gold rings on finds, numbered in the order they fell
  game.foundOrder.forEach((id, i) => {
    const d = s.differences.find((x) => x.id === id);
    const cx = panel.x + d.x * panel.w, cy = panel.y + d.y * panel.h;
    const r = Math.max(26, d.r * panel.w * 0.92);
    c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2);
    c.strokeStyle = 'rgba(42,30,8,.85)'; c.lineWidth = 7; c.stroke();
    c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2);
    c.strokeStyle = '#ffd95e'; c.lineWidth = 4; c.stroke();
    c.beginPath(); c.arc(cx + r * 0.72, cy - r * 0.72, 13, 0, Math.PI * 2);
    c.fillStyle = '#ffd95e'; c.fill();
    c.strokeStyle = '#2a1e08'; c.lineWidth = 2; c.stroke();
    text(c, String(i + 1), cx + r * 0.72, cy - r * 0.72 + 1, 15, '#2a1e08', 'center', 800);
  });
  // hint ring, breathing
  if (game.hintId && now < game.hintUntil) {
    const d = s.differences.find((x) => x.id === game.hintId);
    if (d && !game.found.has(d.id)) {
      const cx = panel.x + d.x * panel.w, cy = panel.y + d.y * panel.h;
      const r = 74 + Math.sin(now * 0.01) * 10;
      c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2);
      c.strokeStyle = 'rgba(127,212,168,.95)'; c.lineWidth = 4;
      c.setLineDash([10, 8]); c.stroke(); c.setLineDash([]);
    }
  }
  // transient marks: expanding ring on a find, red cross on a miss
  for (const m of game.marks) {
    if (m.panel !== panelIndex) continue;
    const age = now - m.at;
    if (age > 700) continue;
    const cx = panel.x + m.x * panel.w, cy = panel.y + m.y * panel.h;
    if (m.kind === 'found') {
      c.beginPath(); c.arc(cx, cy, 18 + age * 0.09, 0, Math.PI * 2);
      c.strokeStyle = `rgba(255,217,94,${1 - age / 700})`; c.lineWidth = 5; c.stroke();
    } else {
      const k = 15, a = 1 - age / 700;
      c.strokeStyle = `rgba(224,82,82,${a})`; c.lineWidth = 6; c.lineCap = 'round';
      c.beginPath();
      c.moveTo(cx - k, cy - k); c.lineTo(cx + k, cy + k);
      c.moveTo(cx + k, cy - k); c.lineTo(cx - k, cy + k);
      c.stroke();
    }
  }
  // keyboard reticle
  if (game.reticle.visible && game.reticle.panel === panelIndex && game.screen === 'playing') {
    const cx = panel.x + game.reticle.x * panel.w, cy = panel.y + game.reticle.y * panel.h;
    c.strokeStyle = '#fff3da'; c.lineWidth = 3;
    c.beginPath(); c.arc(cx, cy, 22, 0, Math.PI * 2); c.stroke();
    c.beginPath();
    c.moveTo(cx - 32, cy); c.lineTo(cx - 12, cy); c.moveTo(cx + 12, cy); c.lineTo(cx + 32, cy);
    c.moveTo(cx, cy - 32); c.lineTo(cx, cy - 12); c.moveTo(cx, cy + 12); c.lineTo(cx, cy + 32);
    c.stroke();
  }
}

function drawFooter(c, game, now) {
  const showToast = now < game.toastUntil && game.toast;
  rr(c, 26, 664, 830, 42, 12, 'rgba(29,51,39,.92)');
  c.strokeStyle = 'rgba(216,178,90,.5)'; c.lineWidth = 1.5;
  c.beginPath(); c.roundRect(26, 664, 830, 42, 12); c.stroke();
  text(c, showToast ? game.toast : 'Click either specimen where it differs from its twin · arrows + Enter · H hint',
    44, 686, 18, showToast ? '#ffd95e' : '#cdbd8f', 'left', showToast ? 700 : 400);
  for (const b of BUTTONS) {
    rr(c, b.x, b.y, b.w, b.h, 12, 'rgba(216,178,90,.16)');
    c.strokeStyle = BRASS; c.lineWidth = 1.8;
    c.beginPath(); c.roundRect(b.x, b.y, b.w, b.h, 12); c.stroke();
    text(c, b.label, b.x + b.w / 2, b.y + b.h / 2 + 1, 16, INK, 'center', 800);
  }
}

function drawOverlay(c, game) {
  c.fillStyle = 'rgba(8,18,13,.72)';
  c.fillRect(0, 0, 1280, 720);
  rr(c, 290, 118, 700, 484, 22, '#1d3327');
  c.strokeStyle = BRASS; c.lineWidth = 3;
  c.beginPath(); c.roundRect(290, 118, 700, 484, 22); c.stroke();
  if (game.screen === 'menu') {
    text(c, 'THE LIVING CABINET', 640, 178, 44, INK, 'center', 800);
    text(c, 'three glass dioramas, each with a twin that lies', 640, 218, 20, '#cdbd8f', 'center', 400);
    text(c, 'Ring every difference before the lights dim.', 640, 252, 19, INK);
    text(c, 'A miss costs five seconds. A hint costs forty points.', 640, 282, 17, '#cdbd8f', 'center', 400);
    SCENES.forEach((s, i) => {
      const y = 330 + i * 72;
      rr(c, 390, y, 500, 58, 14, i === game.sceneIndex ? 'rgba(216,178,90,.28)' : 'rgba(216,178,90,.10)');
      c.strokeStyle = BRASS; c.lineWidth = 1.6;
      c.beginPath(); c.roundRect(390, y, 500, 58, 14); c.stroke();
      text(c, `${s.roman} · ${s.title}`, 640, y + 21, 22, INK, 'center', 800);
      text(c, `${s.differences.length} differences · ${formatClock(s.seconds)} on the clock · press ${i + 1}`, 640, y + 44, 15, '#cdbd8f');
    });
    text(c, 'click a diorama, or press Enter to begin', 640, 578, 17, '#ffd95e');
    return;
  }
  const titles = {
    sceneDone: 'DIORAMA COMPLETE',
    cabinetDone: 'CABINET COMPLETE!',
    timeUp: 'THE LIGHTS DIM…',
  };
  text(c, titles[game.screen] || '', 640, 196, 42, '#ffd95e', 'center', 800);
  const s = scene(game);
  if (game.screen === 'timeUp') {
    text(c, `${remaining(game)} difference${remaining(game) === 1 ? '' : 's'} still hide in ${s.title}.`, 640, 250, 21, INK);
    text(c, 'The curator will wind the clock again — press R to retry.', 640, 288, 18, '#cdbd8f', 'center', 400);
  } else if (game.screen === 'cabinetDone') {
    text(c, 'Every twin in the cabinet has been told apart.', 640, 250, 21, INK);
    SCENES.forEach((sc, i) => {
      text(c, `${sc.roman} · ${sc.title}`, 470, 306 + i * 40, 19, '#cdbd8f', 'left');
      text(c, game.sceneScores[i] === null ? '—' : String(game.sceneScores[i]), 810, 306 + i * 40, 19, INK, 'right', 800);
    });
    text(c, `final score ${game.score} · best streak ×${game.bestStreak} · misses ${game.misses}`, 640, 448, 20, '#ffd95e', 'center', 800);
    text(c, 'press Enter to walk the cabinet again', 640, 500, 18, INK);
  } else {
    text(c, `${s.title} is fully ringed, with ${formatClock(game.timeLeft)} to spare.`, 640, 250, 21, INK);
    text(c, `score so far ${game.score} · best streak ×${game.bestStreak}`, 640, 292, 19, '#cdbd8f');
    text(c, 'press Enter for the next diorama', 640, 352, 20, '#ffd95e', 'center', 800);
  }
}

export function renderCabinet(c, game, now) {
  const wall = c.createRadialGradient(640, 330, 120, 640, 360, 900);
  wall.addColorStop(0, '#2e4a3f'); wall.addColorStop(0.6, '#1a2f24'); wall.addColorStop(1, '#0e1d15');
  c.fillStyle = wall; c.fillRect(0, 0, 1280, 720);
  drawHeader(c, game, now);
  drawPanel(c, game, 0, now);
  drawPanel(c, game, 1, now);
  // centre divider medallion
  c.beginPath(); c.arc(640, 384, 25, 0, Math.PI * 2);
  c.fillStyle = '#2a1e08'; c.fill();
  c.strokeStyle = BRASS; c.lineWidth = 2.5; c.stroke();
  text(c, 'vs', 640, 385, 19, BRASS, 'center', 800);
  // particles drift over both specimens
  game.particles = game.particles.filter((pt) => now - pt.born < pt.life);
  for (const pt of game.particles) {
    const age = (now - pt.born) / 1000;
    const x = pt.x + pt.vx * age, y = pt.y + pt.vy * age + 190 * age * age;
    c.globalAlpha = Math.max(0, 1 - (now - pt.born) / pt.life);
    c.beginPath(); c.arc(x, y, pt.size, 0, Math.PI * 2);
    c.fillStyle = pt.color; c.fill();
  }
  c.globalAlpha = 1;
  drawFooter(c, game, now);
  if (game.screen !== 'playing') drawOverlay(c, game);
}
