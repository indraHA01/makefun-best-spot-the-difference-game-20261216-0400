// art-helpers.js — tiny painter toolkit shared by every diorama scene.
// Scenes draw in a 1000 x 885 "specimen card" space so a difference can be
// named once (as fractions of the panel) and painted at any panel size.

export function seededRandom(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function makePainter(ctx, ox, oy, w, h) {
  const sx = w / 1000;
  const sy = h / 885;
  const p = {
    c: ctx,
    X: (v) => ox + v * sx,
    Y: (v) => oy + v * sy,
    S: (v) => v * sx,
    save() { ctx.save(); ctx.beginPath(); ctx.rect(ox, oy, w, h); ctx.clip(); },
    restore() { ctx.restore(); },
    fill(color) { ctx.fillStyle = color; },
    stroke(color, width) { ctx.strokeStyle = color; ctx.lineWidth = Math.max(1, width * sx); },
    rect(x, y, rw, rh, color) { p.fill(color); ctx.fillRect(p.X(x), p.Y(y), rw * sx, rh * sy); },
    rr(x, y, rw, rh, r, color) {
      ctx.beginPath(); ctx.roundRect(p.X(x), p.Y(y), rw * sx, rh * sy, r * sx);
      p.fill(color); ctx.fill();
    },
    circle(x, y, r, color) {
      ctx.beginPath(); ctx.arc(p.X(x), p.Y(y), r * sx, 0, Math.PI * 2);
      p.fill(color); ctx.fill();
    },
    ring(x, y, r, color, width) {
      ctx.beginPath(); ctx.arc(p.X(x), p.Y(y), r * sx, 0, Math.PI * 2);
      p.stroke(color, width); ctx.stroke();
    },
    ell(x, y, rx, ry, color, rot = 0) {
      ctx.beginPath(); ctx.ellipse(p.X(x), p.Y(y), rx * sx, ry * sy, rot, 0, Math.PI * 2);
      p.fill(color); ctx.fill();
    },
    line(x1, y1, x2, y2, color, width) {
      ctx.beginPath(); ctx.moveTo(p.X(x1), p.Y(y1)); ctx.lineTo(p.X(x2), p.Y(y2));
      p.stroke(color, width); ctx.lineCap = 'round'; ctx.stroke();
    },
    path(points, color, close = true) {
      ctx.beginPath();
      points.forEach(([x, y], i) => (i ? ctx.lineTo(p.X(x), p.Y(y)) : ctx.moveTo(p.X(x), p.Y(y))));
      if (close) ctx.closePath();
      p.fill(color); ctx.fill();
    },
    curve(points, color, width) {
      ctx.beginPath(); ctx.moveTo(p.X(points[0][0]), p.Y(points[0][1]));
      for (let i = 1; i < points.length - 1; i++) {
        const mx = (points[i][0] + points[i + 1][0]) / 2;
        const my = (points[i][1] + points[i + 1][1]) / 2;
        ctx.quadraticCurveTo(p.X(points[i][0]), p.Y(points[i][1]), p.X(mx), p.Y(my));
      }
      const last = points[points.length - 1];
      ctx.lineTo(p.X(last[0]), p.Y(last[1]));
      p.stroke(color, width); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke();
    },
    text(str, x, y, size, color, align = 'center', weight = 700, font = 'Georgia, serif') {
      ctx.font = `${weight} ${size * sx}px ${font}`;
      ctx.textAlign = align; ctx.textBaseline = 'middle';
      p.fill(color); ctx.fillText(str, p.X(x), p.Y(y));
    },
    grad(x, y, rw, rh, stops) {
      const g = ctx.createLinearGradient(0, p.Y(y), 0, p.Y(y + rh));
      stops.forEach(([at, color]) => g.addColorStop(at, color));
      ctx.fillStyle = g; ctx.fillRect(p.X(x), p.Y(y), rw * sx, rh * sy);
    },
  };
  return p;
}

// ---- little creatures, drawn the same way in every diorama ----

export function drawAnt(p, x, y, scale, flip, body = '#4a2c17') {
  const d = flip ? -1 : 1;
  for (let i = -1; i <= 1; i++) {
    p.line(x + i * 9 * scale, y + 4 * scale, x + (i * 13 - 6) * scale * d, y + 20 * scale, body, 3.4 * scale);
    p.line(x + i * 9 * scale, y + 4 * scale, x + (i * 13 + 8) * scale * d, y + 20 * scale, body, 3.4 * scale);
  }
  p.ell(x - 20 * scale * d, y, 17 * scale, 12 * scale, body);
  p.ell(x, y + 1 * scale, 11 * scale, 9 * scale, '#5d3a1e');
  p.circle(x + 17 * scale * d, y - 3 * scale, 9.5 * scale, body);
  p.curve([[x + 22 * scale * d, y - 10 * scale], [x + 32 * scale * d, y - 22 * scale], [x + 40 * scale * d, y - 18 * scale]], body, 3 * scale);
  p.curve([[x + 20 * scale * d, y - 11 * scale], [x + 27 * scale * d, y - 25 * scale], [x + 35 * scale * d, y - 27 * scale]], body, 3 * scale);
  p.circle(x + 20 * scale * d, y - 5 * scale, 2.2 * scale, '#f6e7c8');
}

export function drawBee(p, x, y, scale, flip, stripes = 3, pollen = null) {
  const d = flip ? -1 : 1;
  p.ell(x - 4 * scale * d, y - 16 * scale, 17 * scale, 8 * scale, 'rgba(235,248,255,.75)', -0.5 * d);
  p.ell(x + 8 * scale * d, y - 15 * scale, 13 * scale, 7 * scale, 'rgba(235,248,255,.55)', 0.4 * d);
  p.ell(x, y, 21 * scale, 15 * scale, '#f2b63c');
  for (let i = 0; i < stripes; i++) {
    const bx = x + (-11 + i * 9) * scale * d;
    p.c.save(); p.c.beginPath();
    p.c.ellipse(p.X(x), p.Y(y), 21 * scale * p.S(1), 15 * scale * p.S(1), 0, 0, Math.PI * 2);
    p.c.clip(); p.rect(bx - 3.4 * scale, y - 16 * scale, 6.8 * scale, 32 * scale, '#3a2a16');
    p.c.restore();
  }
  p.circle(x + 20 * scale * d, y - 2 * scale, 8.5 * scale, '#3a2a16');
  p.circle(x + 22 * scale * d, y - 4 * scale, 2 * scale, '#fff6dd');
  if (pollen) { p.circle(x - 6 * scale, y + 16 * scale, 6 * scale, pollen); p.circle(x + 6 * scale, y + 16 * scale, 6 * scale, pollen); }
}

export function drawFlower(p, x, y, scale, petal, center = '#f7c948') {
  p.line(x, y + 34 * scale, x, y + 4 * scale, '#3f7a3a', 4 * scale);
  p.ell(x - 11 * scale, y + 22 * scale, 11 * scale, 5 * scale, '#4c8a44', -0.6);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    p.ell(x + Math.cos(a) * 13 * scale, y + Math.sin(a) * 13 * scale, 10 * scale, 7 * scale, petal, a);
  }
  p.circle(x, y, 7.5 * scale, center);
}

export function drawLeaf(p, x, y, scale, color, rot = 0) {
  p.c.save(); p.c.translate(p.X(x), p.Y(y)); p.c.rotate(rot);
  p.c.beginPath();
  p.c.moveTo(-26 * scale * p.S(1), 0);
  p.c.quadraticCurveTo(0, -20 * scale * p.S(1), 28 * scale * p.S(1), 0);
  p.c.quadraticCurveTo(0, 18 * scale * p.S(1), -26 * scale * p.S(1), 0);
  p.fill(color); p.c.fill();
  p.c.beginPath(); p.c.moveTo(-24 * scale * p.S(1), 0); p.c.lineTo(26 * scale * p.S(1), 0);
  p.stroke('rgba(20,60,25,.45)', 2.4 * scale); p.c.stroke();
  p.c.restore();
}

export function drawShell(p, x, y, scale, base, stripe) {
  for (let i = 0; i < 5; i++) {
    const a = Math.PI * (0.08 + i * 0.21);
    p.ell(x + Math.cos(a) * 4 * scale, y - Math.sin(a) * 3 * scale, 30 * scale, 24 * scale, i % 2 ? stripe : base, 0);
  }
  p.ell(x, y, 30 * scale, 24 * scale, base);
  for (let i = -2; i <= 2; i++) p.curve([[x, y + 20 * scale], [x + i * 11 * scale, y], [x + i * 13 * scale, y - 21 * scale]], stripe, 3.4 * scale);
  p.ell(x, y + 19 * scale, 13 * scale, 6 * scale, stripe);
}

export function drawStarfish(p, x, y, scale, color, arms = 5) {
  for (let i = 0; i < arms; i++) {
    const a = -Math.PI / 2 + (i / arms) * Math.PI * 2;
    p.ell(x + Math.cos(a) * 20 * scale, y + Math.sin(a) * 20 * scale, 21 * scale, 10 * scale, color, a);
  }
  p.circle(x, y, 14 * scale, color);
  const rnd = seededRandom(77);
  for (let i = 0; i < 16; i++) p.circle(x + (rnd() - 0.5) * 52 * scale, y + (rnd() - 0.5) * 52 * scale, 2.1 * scale, 'rgba(255,240,210,.85)');
}
