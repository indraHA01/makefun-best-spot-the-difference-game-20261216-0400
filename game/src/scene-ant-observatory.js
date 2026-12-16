// scene-ant-observatory.js — Diorama I: a meadow on top, the colony below.
// The right-hand specimen is painted with a set of difference ids switched on;
// everything else (seeded pebbles, grass, tunnel dust) is identical by seed.

import { seededRandom, drawAnt, drawFlower, drawLeaf } from './art-helpers.js';

export const antDifferences = [
  { id: 'sun-face', x: 0.845, y: 0.115, r: 0.075, label: "the sun grew a sleepy face" },
  { id: 'mushroom-cap', x: 0.135, y: 0.235, r: 0.07, label: 'the toadstool changed its cap' },
  { id: 'butterfly', x: 0.615, y: 0.155, r: 0.07, label: "the butterfly swapped its wings" },
  { id: 'signpost', x: 0.355, y: 0.25, r: 0.075, label: 'the signpost points the other way' },
  { id: 'queen-crown', x: 0.285, y: 0.5, r: 0.08, label: "the queen is wearing her crown" },
  { id: 'blue-egg', x: 0.185, y: 0.615, r: 0.07, label: 'one egg in the nursery turned blue' },
  { id: 'berry', x: 0.725, y: 0.565, r: 0.07, label: 'a red berry joined the seed store' },
  { id: 'crystal', x: 0.865, y: 0.775, r: 0.075, label: 'the grotto crystal changed colour' },
  { id: 'leaf-carrier', x: 0.515, y: 0.405, r: 0.08, label: 'the porter carries a crumb, not a leaf' },
  { id: 'fungus-sprout', x: 0.575, y: 0.715, r: 0.07, label: 'a new sprout rose in the fungus garden' },
];

function meadow(p, diff, t) {
  p.grad(0, 0, 1000, 320, [[0, '#ffe9b8'], [0.55, '#cdeec9'], [1, '#8fce7e']]);
  // sun, with or without its sleepy face
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2 + t * 0.00004;
    p.line(845 + Math.cos(a) * 62, 102 + Math.sin(a) * 62, 845 + Math.cos(a) * 82, 102 + Math.sin(a) * 82, '#f6b93b', 7);
  }
  p.circle(845, 102, 56, '#ffd95e'); p.ring(845, 102, 56, '#e8a93c', 4);
  if (diff.has('sun-face')) {
    p.curve([[818, 96], [828, 104], [838, 96]], '#9a6414', 4);
    p.curve([[852, 96], [862, 104], [872, 96]], '#9a6414', 4);
    p.curve([[832, 122], [845, 130], [858, 122]], '#9a6414', 4);
    p.circle(812, 116, 8, 'rgba(244,140,90,.55)'); p.circle(878, 116, 8, 'rgba(244,140,90,.55)');
  }
  p.ell(180, 84, 96, 30, 'rgba(255,255,255,.85)'); p.ell(250, 70, 66, 26, 'rgba(255,255,255,.8)');
  p.ell(520, 60, 80, 24, 'rgba(255,255,255,.7)');
  p.path([[0, 300], [0, 238], [240, 205], [520, 242], [780, 208], [1000, 246], [1000, 300]], '#79bd68');
  p.path([[0, 322], [0, 282], [320, 258], [660, 286], [1000, 264], [1000, 322]], '#5da653');
  const rnd = seededRandom(4101);
  for (let i = 0; i < 130; i++) {
    const x = rnd() * 1000, y = 238 + rnd() * 78, h = 14 + rnd() * 22;
    p.curve([[x, y], [x + (rnd() - 0.5) * 10, y - h]], rnd() > 0.5 ? '#4c9440' : '#6db75c', 3);
  }
  const petals = ['#ef7aa0', '#f6f0ff', '#ffb35c', '#b48ce8', '#ff8a7a'];
  [[70, 272], [215, 292], [455, 272], [690, 294], [930, 278], [560, 300], [300, 262]].forEach(([x, y], i) =>
    drawFlower(p, x, y, 0.72, petals[i % petals.length]));
  // toadstool pair
  const cap = diff.has('mushroom-cap') ? '#7a5fd0' : '#d94f3d';
  p.rr(118, 218, 30, 62, 12, '#f3e3c2');
  p.path([[72, 228], [88, 182], [133, 164], [178, 182], [194, 228]], cap);
  [[105, 198], [140, 188], [162, 210], [122, 216]].forEach(([x, y]) => p.circle(x, y, 8, '#fff3da'));
  p.rr(196, 252, 18, 38, 8, '#f3e3c2');
  p.path([[168, 258], [180, 228], [205, 218], [230, 230], [240, 258]], '#e8873a');
  p.circle(202, 240, 6, '#fff3da');
  // signpost to the colony
  p.rect(348, 196, 13, 104, '#7a5230');
  const dir = diff.has('signpost') ? -1 : 1;
  const tipX = dir > 0 ? 430 : 280;
  const tailX = dir > 0 ? 300 : 410;
  p.path([[tailX, 194], [tipX - 34 * dir, 194], [tipX, 212], [tipX - 34 * dir, 230], [tailX, 230]], '#a06a3a');
  p.text(dir > 0 ? 'ANTS →' : '← ANTS', 355, 213, 26, '#fff3da', 'center', 800);
  p.path([[322, 240], [390, 240], [390, 264], [322, 264]], '#8a5c33');
  p.text('below', 356, 253, 21, '#ffe9c4', 'center', 700, 'Georgia, serif');
  // butterfly, wings swapped on the twin
  const bx = 615 + Math.sin(t * 0.0016) * 10, by = 137 + Math.cos(t * 0.0021) * 8;
  const wing = diff.has('butterfly') ? '#3fb6c9' : '#f08ac2';
  const wing2 = diff.has('butterfly') ? '#f08ac2' : '#3fb6c9';
  p.ell(bx - 30, by - 14, 32, 20, wing, -0.6); p.ell(bx + 30, by - 14, 32, 20, wing, 0.6);
  p.ell(bx - 24, by + 16, 24, 15, wing2, 0.5); p.ell(bx + 24, by + 16, 24, 15, wing2, -0.5);
  p.ell(bx, by, 7, 26, '#43302a');
  p.circle(bx - 30, by - 16, 6, '#fff3da'); p.circle(bx + 30, by - 16, 6, '#fff3da');
  // snail commuting past the burrow mouth
  p.ell(770, 296, 44, 17, '#a8c686'); p.circle(812, 282, 13, '#a8c686');
  p.circle(788, 272, 30, '#e08a4c'); p.ring(788, 272, 19, '#b8642f', 5); p.ring(788, 272, 9, '#b8642f', 4);
  p.line(816, 272, 826, 250, '#7fa35f', 4); p.circle(827, 248, 5, '#43302a');
  p.ell(505, 306, 66, 20, '#6b4a2a'); p.ell(505, 302, 44, 13, '#3d2812');
}

function underground(p, diff, t) {
  p.grad(0, 318, 1000, 567, [[0, '#8a5c33'], [0.4, '#6e4525'], [1, '#4c2e16']]);
  const rnd = seededRandom(90210);
  for (let i = 0; i < 240; i++) {
    const x = rnd() * 1000, y = 330 + rnd() * 540;
    p.ell(x, y, 3 + rnd() * 9, 2 + rnd() * 5, rnd() > 0.5 ? 'rgba(255,220,170,.16)' : 'rgba(30,16,6,.28)');
  }
  // roots reaching down from the meadow
  [[120, 318], [430, 318], [720, 318], [940, 318]].forEach(([x, y], i) => {
    p.curve([[x, y], [x - 26, y + 70], [x - 58, y + 128]], '#5d3d20', 7);
    p.curve([[x, y], [x + 18, y + 84], [x + 6, y + 150]], '#5d3d20', 6);
    p.curve([[x, y], [x + 44, y + 56], [x + 78, y + 96]], '#6b4a2a', 5);
    void i;
  });
  // tunnels: pale packed-earth highways between chambers
  const tunnel = (pts) => { p.curve(pts, '#a87c4c', 44); p.curve(pts, '#c49a63', 34); };
  tunnel([[505, 312], [500, 392], [430, 442], [330, 468]]);
  tunnel([[330, 468], [470, 520], [610, 540], [725, 512]]);
  tunnel([[610, 540], [600, 640], [575, 716]]);
  tunnel([[725, 512], [810, 600], [862, 700]]);
  tunnel([[285, 468], [240, 540], [200, 600]]);
  // chambers
  const chamber = (x, y, rx, ry) => { p.ell(x, y, rx, ry, '#c49a63'); p.ell(x, y, rx - 16, ry - 14, '#e2c491'); };
  chamber(285, 482, 168, 108);   // royal nursery
  chamber(725, 512, 150, 96);    // seed store
  chamber(575, 722, 168, 104);   // fungus garden
  chamber(865, 742, 126, 96);    // crystal grotto
  chamber(180, 742, 140, 92);    // beetle burrow + pool
  p.text('ROYAL NURSERY', 285, 366, 20, '#f0d9ae', 'center', 800);
  p.text('SEED STORE', 725, 402, 20, '#f0d9ae', 'center', 800);
  p.text('FUNGUS GARDEN', 575, 606, 20, '#f0d9ae', 'center', 800);
  p.text('CRYSTAL GROTTO', 865, 632, 19, '#f0d9ae', 'center', 800);
  // the queen, crowned only on the twin
  drawAnt(p, 285, 462, 2.5, false, '#5a3418');
  p.ell(238, 452, 44, 30, '#7a4a22');
  if (diff.has('queen-crown')) {
    p.path([[300, 420], [308, 384], [326, 410], [342, 378], [358, 410], [374, 386], [380, 422]], '#f2c14e');
    p.circle(342, 408, 7, '#d94f3d'); p.circle(318, 412, 6, '#3fb6c9'); p.circle(366, 412, 6, '#3fb6c9');
  }
  // eggs in neat rows; one turns blue
  for (let row = 0; row < 2; row++) for (let i = 0; i < 6; i++) {
    const x = 168 + i * 34, y = 528 + row * 34;
    const blue = diff.has('blue-egg') && row === 0 && i === 1;
    p.ell(x, y, 14, 18, blue ? '#57b6e8' : '#fdf6e3');
    p.ell(x - 4, y - 6, 5, 7, 'rgba(255,255,255,.8)');
  }
  drawAnt(p, 398, 540, 1.05, true);
  // seed store: sacks, grains, and maybe a berry
  const grains = seededRandom(5150);
  for (let i = 0; i < 46; i++) {
    const x = 625 + grains() * 205, y = 478 + grains() * 78;
    p.ell(x, y, 11, 6, ['#e8c476', '#d9a94f', '#c98f3a'][i % 3], grains() * 3);
  }
  p.path([[650, 470], [706, 470], [718, 540], [638, 540]], '#b08954');
  p.ell(678, 468, 30, 12, '#e8c476'); p.text('OATS', 678, 508, 19, '#5d3d20', 'center', 800);
  if (diff.has('berry')) {
    p.circle(725, 500, 27, '#d92b4f'); p.ell(714, 486, 9, 6, 'rgba(255,255,255,.75)', -0.6);
    drawLeaf(p, 738, 470, 0.7, '#4c9440', -0.5);
  } else {
    p.ell(725, 506, 30, 20, '#e8c476'); p.ell(714, 496, 12, 7, '#f6dd9e', -0.5);
  }
  drawAnt(p, 806, 452, 1.0, true);
  // fungus garden: pale mushrooms on a compost mound
  p.ell(575, 772, 132, 52, '#8a6a3e');
  [[500, 726, 1], [548, 706, 1.25], [610, 718, 1.1], [652, 740, 0.85], [468, 752, 0.8]].forEach(([x, y, s]) => {
    p.rr(x - 8 * s, y, 16 * s, 44 * s, 7 * s, '#f3e3c2');
    p.path([[x - 34 * s, y + 6 * s], [x - 18 * s, y - 26 * s], [x + 18 * s, y - 26 * s], [x + 34 * s, y + 6 * s]], '#e8dcc0');
    p.circle(x - 12 * s, y - 12 * s, 5 * s, '#c9b48a'); p.circle(x + 13 * s, y - 8 * s, 4 * s, '#c9b48a');
  });
  if (diff.has('fungus-sprout')) {
    p.curve([[575, 700], [575, 662]], '#4c9440', 6);
    drawLeaf(p, 556, 652, 0.85, '#5da653', -0.7); drawLeaf(p, 596, 650, 0.85, '#79bd68', 0.7);
    p.circle(575, 636, 10, '#ef7aa0');
  }
  drawAnt(p, 470, 806, 1.0, false);
  // crystal grotto
  const gem = diff.has('crystal') ? '#9a6ae8' : '#2fc4b2';
  const gemDark = diff.has('crystal') ? '#6d42b8' : '#1d8f81';
  [[828, 786, 92], [872, 760, 128], [912, 792, 76]].forEach(([x, y, h], i) => {
    p.path([[x - 24, y], [x - 12, y - h * 0.62], [x, y - h], [x + 14, y - h * 0.6], [x + 24, y]], i === 1 ? gem : gemDark);
    p.path([[x, y - h], [x + 14, y - h * 0.6], [x + 24, y], [x + 2, y]], 'rgba(255,255,255,.35)');
  });
  const spark = seededRandom(31);
  for (let i = 0; i < 9; i++) p.circle(790 + spark() * 160, 672 + spark() * 130, 2.6, '#fff6dd');
  // beetle burrow with its droplet pool
  p.ell(150, 756, 62, 30, '#57b6e8'); p.ell(150, 748, 48, 20, '#8fd4f2');
  p.curve([[112, 750], [150, 742], [188, 750]], 'rgba(255,255,255,.8)', 4);
  p.ell(252, 726, 40, 30, '#3f5a8a'); p.circle(290, 712, 17, '#2e4470');
  p.curve([[252, 700], [252, 752]], '#22345a', 5);
  p.circle(238, 714, 6, '#8fd4f2'); p.circle(266, 730, 5, '#8fd4f2');
  for (let i = -1; i <= 1; i++) p.line(240 + i * 18, 750, 228 + i * 24, 776, '#2e4470', 5);
  p.line(300, 700, 322, 676, '#2e4470', 4); p.circle(324, 674, 5, '#f2c14e');
  // the porter on the main highway: leaf or crumb
  const px = 515 + Math.sin(t * 0.0009) * 6;
  drawAnt(p, px, 378, 1.35, false);
  if (diff.has('leaf-carrier')) {
    p.path([[px + 18, 330], [px + 58, 318], [px + 66, 348], [px + 34, 362], [px + 14, 350]], '#e0aa5e');
    p.circle(px + 40, 338, 5, '#b97f36'); p.circle(px + 28, 348, 4, '#b97f36');
  } else {
    drawLeaf(p, px + 42, 332, 1.5, '#4c9440', -0.45);
  }
  drawAnt(p, 452, 486, 1.0, false); drawAnt(p, 660, 566, 0.95, true); drawAnt(p, 392, 620, 0.9, false);
}

export function drawAntObservatory(p, diff, t) {
  p.save();
  meadow(p, diff, t);
  underground(p, diff, t);
  p.restore();
}
