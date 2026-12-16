// scene-apiary-frames.js — Diorama II: the beekeeper's hive, opened like a book.
// Two honey frames, a queen with a paint dot, jars, a smoker, lavender below.

import { seededRandom, drawBee, drawFlower } from './art-helpers.js';

export const apiaryDifferences = [
  { id: 'queen-dot', x: 0.295, y: 0.335, r: 0.075, label: "the queen's paint dot changed colour" },
  { id: 'frame-number', x: 0.815, y: 0.145, r: 0.065, label: 'the frame number is different' },
  { id: 'honey-drip', x: 0.545, y: 0.52, r: 0.07, label: 'the honey drip hangs much lower' },
  { id: 'dark-cell', x: 0.735, y: 0.245, r: 0.065, label: 'one comb cell is capped dark' },
  { id: 'smoke-curl', x: 0.782, y: 0.56, r: 0.075, label: 'the smoker is puffing a curl' },
  { id: 'jar-label', x: 0.135, y: 0.75, r: 0.07, label: 'the honey jar label lost its stripe' },
  { id: 'pollen-baskets', x: 0.455, y: 0.205, r: 0.07, label: 'that bee carries violet pollen' },
  { id: 'lavender', x: 0.655, y: 0.695, r: 0.075, label: 'a lavender sprig appeared' },
  { id: 'bee-stripes', x: 0.175, y: 0.42, r: 0.07, label: 'that bee has an extra stripe' },
  { id: 'sunflower', x: 0.905, y: 0.825, r: 0.075, label: 'the sunflower turned its face' },
];

function honeycomb(p, x0, y0, cols, rows, diff, seed) {
  const rnd = seededRandom(seed);
  const r = 27, dx = r * 1.74, dy = r * 1.5;
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const x = x0 + col * dx + (row % 2 ? dx / 2 : 0);
      const y = y0 + row * dy;
      const roll = rnd();
      let fill = roll > 0.72 ? '#f7c948' : roll > 0.4 ? '#f2a93b' : '#e8912d';
      if (diff.has('dark-cell') && seed === 202 && row === 2 && col === 3) fill = '#6e4525';
      p.c.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = Math.PI / 3 * i + Math.PI / 6;
        const hx = x + Math.cos(a) * r, hy = y + Math.sin(a) * r;
        i ? p.c.lineTo(p.X(hx), p.Y(hy)) : p.c.moveTo(p.X(hx), p.Y(hy));
      }
      p.c.closePath(); p.fill(fill); p.c.fill();
      p.stroke('rgba(146,90,20,.55)', 2.4); p.c.stroke();
      if (roll > 0.86) p.ell(x - 6, y - 7, 7, 4, 'rgba(255,246,200,.75)', -0.5);
    }
  }
}

function frame(p, x, y, w, h, diff, seed, number) {
  p.rr(x - 14, y - 14, w + 28, h + 28, 14, '#8a5c33');
  p.rr(x, y, w, h, 8, '#d9a94f');
  honeycomb(p, x + 40, y + 38, 7, 9, diff, seed);
  p.rr(x + w - 74, y - 34, 58, 40, 8, '#fff3da');
  p.text(number, x + w - 45, y - 13, 30, '#7a4a16', 'center', 800);
}

export function drawApiaryFrames(p, diff, t) {
  p.save();
  p.grad(0, 0, 1000, 885, [[0, '#fdf0cd'], [0.6, '#f7dfae'], [1, '#eec98c']]);
  const rnd = seededRandom(606);
  for (let i = 0; i < 70; i++) p.circle(rnd() * 1000, rnd() * 885, 2 + rnd() * 3, 'rgba(190,130,50,.18)');
  p.text('· HIVE No. 4 · EST. SPRING ·', 500, 44, 25, '#8a5c33', 'center', 800);
  frame(p, 56, 96, 392, 430, diff, 101, '3');
  frame(p, 552, 96, 392, 430, diff, 202, diff.has('frame-number') ? '8' : '4');
  // the queen, longer than her court, paint dot on her thorax
  drawBee(p, 295, 300, 1.7, false, 3);
  p.ell(252, 302, 34, 20, '#e8912d');
  p.circle(295, 296, 11, diff.has('queen-dot') ? '#3fb6c9' : '#d92b4f');
  p.ring(295, 296, 11, '#fff3da', 3);
  drawBee(p, 175, 372, 1.15, true, diff.has('bee-stripes') ? 4 : 3);
  drawBee(p, 392, 196, 1.05, false, 3);
  drawBee(p, 455, 181 + Math.sin(t * 0.002) * 7, 1.1, false, 3, diff.has('pollen-baskets') ? '#9a6ae8' : '#f28c28');
  drawBee(p, 700, 420, 1.1, true, 3);
  drawBee(p, 838, 262, 1.0, false, 3);
  drawBee(p, 612, 168 + Math.cos(t * 0.0017) * 6, 0.95, true, 3);
  // honey drip from the seam between frames
  const drip = diff.has('honey-drip') ? 150 : 74;
  p.path([[530, 392], [556, 392], [550, 392 + drip], [543, 404 + drip], [536, 392 + drip]], '#f2a93b');
  p.circle(543, 410 + drip, 10, '#f7c948');
  p.ell(543, 404 + drip, 4, 6, 'rgba(255,246,200,.8)');
  // workbench shelf
  p.rect(0, 716, 1000, 169, '#a06a3a');
  p.rect(0, 716, 1000, 16, '#c98f4e');
  for (let i = 0; i < 9; i++) p.line(0, 748 + i * 17, 1000, 742 + i * 17, 'rgba(90,52,20,.25)', 3);
  // honey jars
  const jar = (x, labelStripe) => {
    p.rr(x, 596, 104, 124, 18, 'rgba(247,201,72,.92)');
    p.rr(x + 8, 606, 26, 100, 12, 'rgba(255,246,200,.55)');
    p.rr(x - 4, 574, 112, 28, 8, '#7a4a16');
    p.rr(x + 14, 640, 76, 52, 6, '#fff6e0');
    if (labelStripe) p.rect(x + 14, 640, 76, 13, '#d92b4f');
    p.text('HONEY', x + 52, 670, 19, '#7a4a16', 'center', 800);
  };
  jar(84, !diff.has('jar-label'));
  jar(224, true);
  // dipper resting in an open pot
  p.rr(368, 636, 120, 86, 16, '#b8642f');
  p.ell(428, 638, 60, 15, '#f7c948');
  p.line(486, 556, 440, 650, '#8a5c33', 11);
  [0, 1, 2].forEach((i) => p.ell(478 - i * 9, 572 + i * 20, 24 - i * 3, 11, '#e8912d', 0.7));
  // smoker, puffing only on the twin
  p.path([[734, 716], [748, 612], [816, 612], [830, 716]], '#9aa5ad');
  p.path([[748, 612], [782, 548], [816, 612]], '#c3ccd2');
  p.rr(766, 646, 52, 42, 8, '#6e4525');
  p.curve([[830, 640], [862, 660], [856, 716]], '#6b767e', 9);
  if (diff.has('smoke-curl')) {
    p.curve([[782, 540], [752, 500], [796, 468], [772, 428]], 'rgba(250,250,248,.9)', 17);
    p.curve([[782, 540], [752, 500], [796, 468], [772, 428]], 'rgba(210,218,224,.85)', 8);
    p.circle(772, 420, 17, 'rgba(250,250,248,.85)');
  }
  // lavender sprig in a bud vase (twin only) vs plain leaves
  p.path([[626, 716], [640, 656], [678, 656], [692, 716]], '#3f7a8a');
  if (diff.has('lavender')) {
    [-22, 0, 22].forEach((dx) => {
      p.curve([[659, 660], [659 + dx, 606], [659 + dx * 1.4, 566]], '#4c7a44', 5);
      for (let i = 0; i < 6; i++) p.ell(659 + dx * 1.4 + (i % 2 ? 8 : -8), 566 + i * 13, 10, 13, i % 2 ? '#9a6ae8' : '#7a5fd0');
    });
  } else {
    [-26, 0, 26].forEach((dx) => p.curve([[659, 660], [659 + dx, 600], [659 + dx * 1.5, 566]], '#5da653', 7));
    p.circle(659, 560, 13, '#ef7aa0');
  }
  // sunflower in a bucket, face turned on the twin
  p.path([[856, 716], [872, 788], [950, 788], [966, 716]], '#7a8a99');
  p.rect(850, 706, 122, 16, '#5d6b78');
  p.curve([[911, 712], [905, 800]], '#4c7a44', 8);
  const faceX = diff.has('sunflower') ? 884 : 905;
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    p.ell(faceX + Math.cos(a) * 40, 730 + Math.sin(a) * 40, 24, 12, '#f7c948', a);
  }
  p.circle(faceX, 730, 34, '#6e4525');
  const seeds = seededRandom(88);
  for (let i = 0; i < 22; i++) p.circle(faceX + (seeds() - 0.5) * 48, 730 + (seeds() - 0.5) * 48, 3, '#4c2e16');
  drawFlower(p, 540, 800, 0.9, '#ef7aa0'); drawFlower(p, 600, 826, 0.8, '#b48ce8');
  drawFlower(p, 96, 812, 0.85, '#ff8a7a'); drawFlower(p, 300, 822, 0.8, '#f6f0ff');
  p.restore();
}
