// Shared drawing primitives for the three procedural scenes.
// Every scene is drawn by one function; the right panel passes a set of
// difference ids so both pictures stay perfectly registered.
export const W = 560;
export const H = 420;

export function skyGradient(ctx, stops) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  for (const [at, color] of stops) g.addColorStop(at, color);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
}

export function circle(ctx, x, y, r, fill) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

export function ellipse(ctx, x, y, rx, ry, fill, rot = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

export function roundRect(ctx, x, y, w, h, r, fill) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
}

export function poly(ctx, points, fill) {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}

export function line(ctx, x1, y1, x2, y2, stroke, width = 2) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.stroke();
}

// Deterministic pseudo-random from a seed, so stars / blossoms / sprinkles
// land in exactly the same place on both panels.
export function seeded(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function starField(ctx, seed, count, maxY, color = '#ffffff') {
  const rnd = seeded(seed);
  for (let i = 0; i < count; i++) {
    const x = rnd() * W;
    const y = rnd() * maxY;
    const r = 0.8 + rnd() * 1.7;
    ctx.globalAlpha = 0.45 + rnd() * 0.55;
    circle(ctx, x, y, r, color);
    if (r > 2) {
      line(ctx, x - r * 2.4, y, x + r * 2.4, y, color, 1);
      line(ctx, x, y - r * 2.4, x, y + r * 2.4, color, 1);
    }
  }
  ctx.globalAlpha = 1;
}

export function sparkle(ctx, x, y, r, color) {
  poly(ctx, [[x, y - r], [x + r * 0.28, y - r * 0.28], [x + r, y], [x + r * 0.28, y + r * 0.28],
    [x, y + r], [x - r * 0.28, y + r * 0.28], [x - r, y], [x - r * 0.28, y - r * 0.28]], color);
}

// A hanging paper lantern with a warm glow; `color` is the paper colour.
export function lantern(ctx, x, y, r, color, glow = true) {
  if (glow) {
    const g = ctx.createRadialGradient(x, y, 2, x, y, r * 2.6);
    g.addColorStop(0, color + 'aa');
    g.addColorStop(1, color + '00');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r * 2.6, 0, Math.PI * 2);
    ctx.fill();
  }
  ellipse(ctx, x, y, r, r * 0.82, color);
  ctx.strokeStyle = '#00000033';
  ctx.lineWidth = 1.4;
  for (const f of [-0.62, -0.32, 0, 0.32, 0.62]) {
    ctx.beginPath();
    ctx.ellipse(x, y, Math.abs(f) * r + 1.5, r * 0.82, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  roundRect(ctx, x - r * 0.42, y - r * 0.95, r * 0.84, r * 0.24, 2, '#7a4a21');
  roundRect(ctx, x - r * 0.42, y + r * 0.72, r * 0.84, r * 0.24, 2, '#7a4a21');
  line(ctx, x, y + r * 0.96, x, y + r * 1.35, '#e8b64c', 2);
  circle(ctx, x, y + r * 1.42, r * 0.16, '#e8b64c');
}

// A sitting cat silhouette with ears, tail and (optionally) a collar bell.
export function cat(ctx, x, y, s, body, opts = {}) {
  const { tailUp = true, bell = null, eyes = '#ffe9ad', flip = 1 } = opts;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flip * s, s);
  // tail
  ctx.strokeStyle = body;
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  if (tailUp) { ctx.moveTo(16, 2); ctx.quadraticCurveTo(34, -6, 30, -34); }
  else { ctx.moveTo(16, 4); ctx.quadraticCurveTo(38, 8, 44, -4); }
  ctx.stroke();
  ellipse(ctx, 0, -6, 19, 17, body);            // haunch
  ellipse(ctx, -4, -24, 13, 16, body);          // chest
  circle(ctx, -6, -46, 13, body);               // head
  poly(ctx, [[-17, -52], [-15, -66], [-6, -56]], body);  // ear L
  poly(ctx, [[2, -56], [6, -68], [10, -53]], body);      // ear R
  poly(ctx, [[-14.5, -55], [-13.5, -62], [-8.5, -56]], '#ff9db4');
  poly(ctx, [[3.5, -57], [5.5, -63], [7.5, -55]], '#ff9db4');
  ellipse(ctx, -14, 8, 9, 4.5, body);           // front paw
  ellipse(ctx, 8, 9, 10, 4.5, body);
  circle(ctx, -11, -47, 2.1, eyes);
  circle(ctx, -2, -47, 2.1, eyes);
  poly(ctx, [[-7.5, -41], [-5, -41], [-6.2, -39]], '#ff7d9c');
  line(ctx, -16, -40, -25, -42, '#ffffff88', 1.2);
  line(ctx, -16, -37, -24, -35, '#ffffff88', 1.2);
  if (bell) {
    ctx.strokeStyle = '#c73e5e';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(-6, -35, 9, 0.25, Math.PI - 0.25);
    ctx.stroke();
    circle(ctx, -6, -26, 4, bell);
    circle(ctx, -7.4, -27.4, 1.3, '#fff6d8');
  }
  ctx.restore();
}

// String of festoon bulbs along a sagging wire between two points.
export function festoon(ctx, x1, y1, x2, y2, sag, colors, bulbs = 9, skip = -1) {
  const midX = (x1 + x2) / 2;
  const midY = Math.max(y1, y2) + sag;
  ctx.strokeStyle = '#2b1c4d';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo(midX, midY, x2, y2);
  ctx.stroke();
  for (let i = 0; i < bulbs; i++) {
    if (i === skip) continue;
    const t = (i + 0.5) / bulbs;
    const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * midX + t * t * x2;
    const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * midY + t * t * y2;
    const color = colors[i % colors.length];
    const g = ctx.createRadialGradient(x, y + 7, 1, x, y + 7, 15);
    g.addColorStop(0, color + 'cc');
    g.addColorStop(1, color + '00');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y + 7, 15, 0, Math.PI * 2);
    ctx.fill();
    line(ctx, x, y, x, y + 4, '#2b1c4d', 2);
    circle(ctx, x, y + 8, 4.6, color);
    circle(ctx, x - 1.4, y + 6.4, 1.5, '#ffffffcc');
  }
}

// Striped market awning with a scalloped hem.
export function awning(ctx, x, y, w, h, colorA, colorB, stripes = 7) {
  const sw = w / stripes;
  for (let i = 0; i < stripes; i++) {
    ctx.fillStyle = i % 2 ? colorB : colorA;
    ctx.beginPath();
    ctx.moveTo(x + i * sw, y);
    ctx.lineTo(x + (i + 1) * sw, y);
    ctx.lineTo(x + (i + 1) * sw + 5, y + h);
    ctx.lineTo(x + i * sw - 5, y + h);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x + (i + 0.5) * sw, y + h, sw / 2, 0, Math.PI);
    ctx.fill();
  }
}

export function woodenCrate(ctx, x, y, w, h, tone = '#9a6633') {
  roundRect(ctx, x, y, w, h, 3, tone);
  ctx.strokeStyle = '#6e451f';
  ctx.lineWidth = 2.4;
  ctx.strokeRect(x + 2, y + 2, w - 4, h - 4);
  line(ctx, x + 2, y + 2, x + w - 2, y + h - 2, '#6e451f', 2);
  line(ctx, x + w - 2, y + 2, x + 2, y + h - 2, '#6e451f', 2);
}

export function fruitPile(ctx, x, y, colors, count, r = 7) {
  const rows = [count, Math.max(1, count - 2), Math.max(1, count - 4)];
  let placed = 0;
  for (let row = 0; row < 3 && placed < count; row++) {
    const n = Math.min(rows[row], count - placed);
    for (let i = 0; i < n; i++) {
      const fx = x + (i - (n - 1) / 2) * r * 1.72;
      const fy = y - row * r * 1.45;
      circle(ctx, fx, fy, r, colors[(placed + row) % colors.length]);
      circle(ctx, fx - r * 0.35, fy - r * 0.35, r * 0.3, '#ffffff77');
      placed++;
    }
  }
}

export function pottedPlant(ctx, x, y, s, pot = '#c65b39', leaf = '#3f9e5f') {
  poly(ctx, [[x - 13 * s, y], [x + 13 * s, y], [x + 9 * s, y + 22 * s], [x - 9 * s, y + 22 * s]], pot);
  roundRect(ctx, x - 15 * s, y - 6 * s, 30 * s, 8 * s, 3 * s, pot);
  for (const [dx, dy, rot] of [[-11, -20, -0.7], [0, -28, 0], [11, -20, 0.7], [-6, -24, -0.35], [6, -24, 0.35]]) {
    ellipse(ctx, x + dx * s, y + dy * s, 6 * s, 13 * s, leaf, rot);
  }
}

export function cloudPuff(ctx, x, y, s, color) {
  ellipse(ctx, x, y, 34 * s, 13 * s, color);
  ellipse(ctx, x - 20 * s, y + 3 * s, 22 * s, 10 * s, color);
  ellipse(ctx, x + 22 * s, y + 3 * s, 24 * s, 11 * s, color);
  ellipse(ctx, x + 2 * s, y - 8 * s, 22 * s, 12 * s, color);
}
