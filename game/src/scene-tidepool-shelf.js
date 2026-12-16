// scene-tidepool-shelf.js — Diorama III: a rockpool at golden hour, the hardest
// set. Eleven differences, several of them small enough to argue about.

import { seededRandom, drawShell, drawStarfish } from './art-helpers.js';

export const tidepoolDifferences = [
  { id: 'lighthouse-lamp', x: 0.125, y: 0.17, r: 0.07, label: 'the lighthouse lamp is lit' },
  { id: 'gull', x: 0.68, y: 0.13, r: 0.07, label: 'a gull crossed the sky' },
  { id: 'castle-flag', x: 0.855, y: 0.42, r: 0.065, label: 'the sandcastle flies a flag' },
  { id: 'bucket', x: 0.755, y: 0.575, r: 0.07, label: 'the bucket changed colour' },
  { id: 'starfish-arms', x: 0.22, y: 0.62, r: 0.075, label: 'the starfish grew a sixth arm' },
  { id: 'crab-claw', x: 0.5, y: 0.7, r: 0.08, label: "the crab's claw turned violet" },
  { id: 'anemone', x: 0.345, y: 0.78, r: 0.07, label: 'the anemone blushed pink' },
  { id: 'oyster-pearl', x: 0.625, y: 0.815, r: 0.07, label: 'the oyster is hiding a pearl' },
  { id: 'pool-fish', x: 0.335, y: 0.685, r: 0.065, label: 'a fish slipped into the pool' },
  { id: 'shell-stripes', x: 0.115, y: 0.845, r: 0.065, label: 'the big shell changed its stripes' },
  { id: 'seaweed-frond', x: 0.885, y: 0.76, r: 0.07, label: 'the seaweed grew another frond' },
];

function skyAndSea(p, diff, t) {
  p.grad(0, 0, 1000, 430, [[0, '#ffd9a0'], [0.55, '#ffb98a'], [1, '#ff9d7a']]);
  p.circle(500, 392, 74, '#fff0c0'); p.circle(500, 392, 58, '#ffe08a');
  p.ell(300, 110, 110, 26, 'rgba(255,244,224,.85)'); p.ell(790, 76, 92, 22, 'rgba(255,244,224,.75)');
  p.grad(0, 400, 1000, 150, [[0, '#3fa8b8'], [1, '#2a7f96']]);
  const rnd = seededRandom(1234);
  for (let i = 0; i < 40; i++) {
    const x = rnd() * 1000, y = 416 + rnd() * 118;
    p.curve([[x, y], [x + 26, y - 5], [x + 52, y]], 'rgba(255,255,255,.5)', 3.4);
  }
  p.path([[452, 400], [548, 400], [586, 548], [414, 548]], 'rgba(255,224,138,.4)');
  // lighthouse on its rock
  p.path([[28, 430], [70, 356], [190, 356], [232, 430]], '#6b5a6e');
  p.path([[92, 362], [104, 196], [156, 196], [168, 362]], '#fdf6e3');
  p.path([[98, 308], [162, 308], [166, 362], [94, 362]], '#d94f3d');
  p.path([[101, 238], [159, 238], [161, 282], [99, 282]], '#d94f3d');
  p.rr(104, 158, 52, 42, 6, '#43302a');
  if (diff.has('lighthouse-lamp')) {
    p.circle(130, 179, 17, '#ffe95e');
    p.path([[146, 164], [330, 120], [330, 196], [146, 194]], 'rgba(255,233,94,.26)');
    p.ring(130, 179, 26, 'rgba(255,233,94,.65)', 5);
  } else {
    p.circle(130, 179, 13, '#8a97a3');
  }
  p.path([[96, 160], [130, 122], [164, 160]], '#43302a');
  p.rr(118, 322, 24, 40, 10, '#43302a');
  // gulls: two residents, one visitor on the twin
  const gull = (x, y, s) => {
    p.curve([[x - 34 * s, y], [x - 12 * s, y - 16 * s], [x, y]], '#fffaf0', 6 * s);
    p.curve([[x, y], [x + 14 * s, y - 16 * s], [x + 36 * s, y - 2 * s]], '#fffaf0', 6 * s);
    p.ell(x, y + 3 * s, 15 * s, 7 * s, '#fffaf0');
    p.circle(x + 15 * s, y, 6 * s, '#fffaf0');
    p.path([[x + 20 * s, y], [x + 32 * s, y + 3 * s], [x + 20 * s, y + 6 * s]], '#f28c28');
  };
  gull(356, 150, 1); gull(884, 196, 0.8);
  if (diff.has('gull')) gull(680, 115 + Math.sin(t * 0.002) * 5, 1.15);
  // a little sail on the horizon
  p.path([[742, 402], [742, 338], [786, 402]], '#fffaf0');
  p.path([[734, 402], [734, 356], [706, 402]], '#f6d8a8');
  p.path([[696, 404], [796, 404], [776, 426], [714, 426]], '#8a5c33');
}

function shore(p, diff, t) {
  p.grad(0, 520, 1000, 365, [[0, '#f2d49b'], [1, '#dfb877']]);
  const rnd = seededRandom(777);
  for (let i = 0; i < 160; i++) p.circle(rnd() * 1000, 535 + rnd() * 340, 2 + rnd() * 3, 'rgba(160,110,50,.3)');
  // the pool itself, ringed with wet rock
  p.ell(470, 688, 372, 168, '#7a6a72');
  p.ell(470, 682, 344, 148, '#5d4f5e');
  p.ell(470, 680, 318, 132, '#2f9db8');
  p.ell(470, 664, 288, 112, '#45b8cc');
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    p.ell(470 + Math.cos(a) * 348, 684 + Math.sin(a) * 150, 52, 30, i % 2 ? '#8a7a82' : '#6e5c68', a * 0.2);
  }
  for (let i = 0; i < 16; i++) {
    const x = 220 + rnd() * 500, y = 600 + rnd() * 150;
    p.curve([[x, y], [x + 20, y - 4], [x + 40, y]], 'rgba(255,255,255,.55)', 3.2);
  }
  if (diff.has('pool-fish')) {
    const fx = 335 + Math.sin(t * 0.0014) * 12;
    p.ell(fx, 606, 34, 15, '#f28c28');
    p.path([[fx - 30, 606], [fx - 56, 586], [fx - 56, 626]], '#e06a1e');
    p.circle(fx + 18, 601, 4.5, '#43302a');
    p.curve([[fx + 4, 592], [fx - 2, 606], [fx + 4, 620]], '#c9551a', 4);
  }
  drawStarfish(p, 220, 549, 1.25, '#f28c4c', diff.has('starfish-arms') ? 6 : 5);
  drawStarfish(p, 724, 640, 0.8, '#c95f8a', 5);
  // anemone: a crown of tentacles
  const anem = diff.has('anemone') ? '#ef7aa0' : '#3fb6a8';
  const anemDark = diff.has('anemone') ? '#c94f78' : '#2a8a7e';
  p.ell(345, 712, 40, 20, anemDark);
  for (let i = 0; i < 15; i++) {
    const a = Math.PI * (0.04 + (i / 14) * 0.92);
    const x = 345 + Math.cos(a) * 42, y = 706 - Math.sin(a) * 52;
    p.curve([[345 + Math.cos(a) * 14, 706], [345 + Math.cos(a) * 34, 706 - Math.sin(a) * 30], [x, y]], anem, 9);
    p.circle(x, y, 7, anem);
  }
  p.circle(345, 700, 12, anemDark);
  // crab, one claw violet on the twin
  p.ell(500, 632, 56, 36, '#d94f3d');
  p.ell(500, 620, 44, 26, '#e86a52');
  for (let i = -1; i <= 1; i++) {
    p.curve([[452, 644 + i * 8], [412, 664 + i * 14], [388, 650 + i * 18]], '#c93f2e', 8);
    p.curve([[548, 644 + i * 8], [588, 664 + i * 14], [612, 650 + i * 18]], '#c93f2e', 8);
  }
  p.circle(452, 596, 24, '#d94f3d'); p.path([[438, 578], [414, 552], [448, 566]], '#c93f2e');
  const claw = diff.has('crab-claw') ? '#9a6ae8' : '#d94f3d';
  p.circle(552, 596, 27, claw); p.path([[566, 576], [594, 548], [556, 564]], diff.has('crab-claw') ? '#7a4fd0' : '#c93f2e');
  p.line(482, 600, 478, 574, '#c93f2e', 6); p.line(518, 600, 522, 574, '#c93f2e', 6);
  p.circle(478, 570, 9, '#fffaf0'); p.circle(522, 570, 9, '#fffaf0');
  p.circle(478, 570, 4, '#43302a'); p.circle(522, 570, 4, '#43302a');
  p.curve([[482, 640], [500, 650], [518, 640]], '#8a2a1e', 4);
  // oyster, pearl inside on the twin
  p.path([[566, 748], [590, 706], [656, 700], [684, 742], [640, 766], [590, 762]], '#9a8a96');
  p.path([[572, 742], [600, 716], [650, 714], [676, 740], [640, 756], [596, 754]], '#c9b8c4');
  if (diff.has('oyster-pearl')) {
    p.circle(625, 721, 16, '#fffaf4'); p.ell(618, 713, 6, 4, 'rgba(190,220,255,.9)', -0.6);
    p.ring(625, 721, 16, '#d8c8d4', 3);
  }
  // seaweed at the pool's edge
  const frond = (x, h, lean) => {
    p.curve([[x, 760], [x + lean, 760 - h * 0.55], [x - lean * 0.4, 760 - h]], '#2e7d5b', 13);
    p.curve([[x, 760], [x + lean, 760 - h * 0.55], [x - lean * 0.4, 760 - h]], '#45a874', 6);
  };
  frond(856, 120, 22); frond(906, 92, -18);
  if (diff.has('seaweed-frond')) frond(884, 152, 4);
  // sandcastle and bucket on the dry sand
  p.path([[800, 520], [816, 448], [852, 448], [852, 420], [884, 420], [884, 448], [918, 448], [934, 520]], '#e8c476');
  p.curve([[800, 520], [816, 448], [852, 448]], '#b98a3e', 4);
  p.curve([[884, 448], [918, 448], [934, 520]], '#b98a3e', 4);
  p.rr(852, 398, 34, 30, 4, '#e8c476');
  p.path([[856, 520], [856, 472], [869, 458], [882, 472], [882, 520]], '#8a5c33');
  p.circle(832, 478, 7, '#8a5c33'); p.circle(904, 478, 7, '#8a5c33');
  if (diff.has('castle-flag')) {
    p.line(869, 398, 869, 352, '#8a5c33', 5);
    p.path([[869, 352], [916, 364], [869, 380]], '#d92b4f');
  }
  const bucket = diff.has('bucket') ? '#3fb6c9' : '#d94f3d';
  p.path([[712, 486], [800, 486], [786, 566], [726, 566]], bucket);
  p.curve([[714, 488], [756, 440], [798, 488]], '#8a97a3', 7);
  p.ell(756, 488, 44, 11, '#e8c476');
  p.line(800, 540, 852, 586, '#f2c14e', 13);
  p.path([[840, 572], [884, 596], [862, 628], [826, 604]], '#f2c14e');
  drawShell(p, 115, 748, 1.15, '#f6d8c8', diff.has('shell-stripes') ? '#3fb6c9' : '#e8879a');
  drawShell(p, 262, 812, 0.8, '#fdf0d8', '#d9a94f');
  drawShell(p, 660, 826, 0.7, '#f6d8c8', '#b48ce8');
  p.ell(96, 620, 40, 24, '#8a7a82'); p.ell(930, 612, 46, 27, '#7a6a72');
}

export function drawTidepoolShelf(p, diff, t) {
  p.save();
  skyAndSea(p, diff, t);
  shore(p, diff, t);
  p.restore();
}
