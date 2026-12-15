// Level 1 — Moonlit Harbor Market.
// `diff` is the set of difference ids switched on for the changed panel.
import {
  W, circle, ellipse, roundRect, poly, line, skyGradient, starField,
  lantern, cat, festoon, awning, woodenCrate, fruitPile, cloudPuff, seeded,
} from './render-helpers.js';

export function drawHarborMarket(ctx, diff) {
  skyGradient(ctx, [[0, '#1b1450'], [0.55, '#3a2a7d'], [0.78, '#7a4470'], [1, '#2a1c5e']]);
  starField(ctx, 42, 90, 210);
  cloudPuff(ctx, 120, 52, 1.1, '#ffffff14');
  cloudPuff(ctx, 330, 34, 0.85, '#ffffff10');

  drawMoon(ctx, diff.has('moon'));
  drawLighthouse(ctx, diff.has('lighthouse-window'));
  drawHillsAndSea(ctx);
  drawBoat(ctx, diff.has('sail-stripe'));
  drawStall(ctx, diff);
  drawSecondStall(ctx);
  drawSign(ctx, diff.has('sign-fish'));
  drawDock(ctx, diff);

  // festoon lights strung over the market
  festoon(ctx, 8, 96, 300, 78, 46, ['#ffc94d', '#ff7d9c', '#6ee7d8', '#ffb84d'], 11);
  festoon(ctx, 300, 78, 556, 104, 40, ['#6ee7d8', '#ffc94d', '#ff7d9c'], 10);

  // the big paper lantern on its pole (difference: paper colour)
  line(ctx, 92, 96, 92, 330, '#4a2f1d', 6);
  line(ctx, 92, 104, 128, 116, '#4a2f1d', 5);
  line(ctx, 122, 114, 122, 128, '#2b1c4d', 2);
  lantern(ctx, 122, 152, 24, diff.has('lantern-color') ? '#2fd4c4' : '#ff5d5d');
}

function drawMoon(ctx, full) {
  const g = ctx.createRadialGradient(472, 64, 8, 472, 64, 78);
  g.addColorStop(0, '#fff3c466');
  g.addColorStop(1, '#fff3c400');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(472, 64, 78, 0, Math.PI * 2);
  ctx.fill();
  circle(ctx, 472, 64, 33, '#ffeeb8');
  circle(ctx, 460, 54, 6, '#f2d894');
  circle(ctx, 484, 76, 4.5, '#f2d894');
  circle(ctx, 478, 48, 3.4, '#f2d894');
  if (!full) circle(ctx, 492, 52, 29, '#2c1e63'); // crescent shadow
}

function drawLighthouse(ctx, windowDark) {
  poly(ctx, [[6, 262], [86, 262], [70, 228], [22, 228]], '#3d3168'); // rock
  poly(ctx, [[30, 232], [62, 232], [57, 150], [35, 150]], '#f4ead8');
  poly(ctx, [[33.4, 196], [58.6, 196], [57.6, 174], [34.4, 174]], '#e14b73');
  poly(ctx, [[31.6, 232], [60.4, 232], [59.6, 216], [32.4, 216]], '#e14b73');
  roundRect(ctx, 40, 198, 12, 16, 5, windowDark ? '#241a4d' : '#ffd76a');
  roundRect(ctx, 32, 140, 28, 12, 3, '#4a2f1d');
  roundRect(ctx, 38, 122, 16, 19, 3, '#ffe9ad');
  poly(ctx, [[34, 122], [58, 122], [46, 106]], '#c73e5e');
  circle(ctx, 46, 104, 3.4, '#ffc94d');
  // light beam
  ctx.globalAlpha = 0.16;
  poly(ctx, [[54, 128], [250, 96], [250, 150]], '#ffeeb8');
  ctx.globalAlpha = 1;
}

function drawHillsAndSea(ctx) {
  poly(ctx, [[0, 258], [90, 216], [190, 248], [300, 210], [420, 246], [560, 218], [560, 262], [0, 262]], '#2e2364');
  const g = ctx.createLinearGradient(0, 258, 0, 340);
  g.addColorStop(0, '#274b8f');
  g.addColorStop(1, '#17305f');
  ctx.fillStyle = g;
  ctx.fillRect(0, 258, W, 82);
  const rnd = seeded(7);
  for (let i = 0; i < 46; i++) {
    const x = rnd() * W;
    const y = 264 + rnd() * 68;
    const len = 8 + rnd() * 26;
    ctx.globalAlpha = 0.25 + rnd() * 0.5;
    line(ctx, x, y, x + len, y, i % 5 ? '#9fd8ff' : '#ffeeb8', 2.2);
  }
  ctx.globalAlpha = 1;
  // moon glitter path
  for (let i = 0; i < 12; i++) {
    const y = 266 + i * 6;
    line(ctx, 452 + (i % 3) * 8, y, 492 - (i % 2) * 10, y, '#ffeeb8aa', 2.6);
  }
}

function drawBoat(ctx, stripeMissing) {
  line(ctx, 452, 262, 452, 158, '#5a3a20', 5); // mast
  // main sail
  poly(ctx, [[458, 164], [458, 254], [516, 254]], '#fff4dc');
  if (!stripeMissing) poly(ctx, [[458, 196], [458, 216], [490, 216], [476, 196]], '#ff7d9c');
  poly(ctx, [[446, 176], [446, 254], [404, 254]], '#ffe3ec'); // jib
  poly(ctx, [[452, 158], [478, 164], [452, 172]], '#ffc94d'); // pennant
  // hull
  poly(ctx, [[392, 262], [528, 262], [506, 292], [414, 292]], '#8a4b2a');
  poly(ctx, [[392, 262], [528, 262], [522, 272], [398, 272]], '#c73e5e');
  for (const x of [428, 458, 488]) circle(ctx, x, 281, 5.5, '#ffd76a');
  ellipse(ctx, 460, 300, 62, 6, '#0e2247');
  lantern(ctx, 402, 238, 9, '#ffb84d');
}

function drawStall(ctx, diff) {
  // posts + back cloth
  roundRect(ctx, 64, 226, 188, 128, 6, '#5e3a63');
  for (let i = 0; i < 6; i++) roundRect(ctx, 72 + i * 31, 234, 16, 112, 4, '#6e4672');
  line(ctx, 70, 240, 70, 356, '#4a2f1d', 7);
  line(ctx, 246, 240, 246, 356, '#4a2f1d', 7);
  // awning (difference: stripe colour)
  awning(ctx, 52, 206, 212, 34, diff.has('awning-color') ? '#8b5cf6' : '#e14b73', '#fff1d6', 7);
  // counter
  roundRect(ctx, 58, 316, 200, 14, 4, '#7a4a21');
  roundRect(ctx, 64, 330, 188, 34, 4, '#5f3717');
  for (let i = 0; i < 5; i++) line(ctx, 92 + i * 36, 334, 92 + i * 36, 360, '#4a2a10', 3);
  // goods: jars, bread, cheese wheel
  for (const [x, c] of [[86, '#ff9f43'], [108, '#e14b73'], [130, '#37d67a']]) {
    roundRect(ctx, x, 288, 17, 28, 5, c);
    roundRect(ctx, x + 2, 282, 13, 8, 3, '#7a4a21');
    circle(ctx, x + 8.5, 300, 4.5, '#ffffff88');
  }
  ellipse(ctx, 172, 306, 20, 10, '#e8a54b');
  line(ctx, 160, 300, 166, 308, '#b97a2e', 2.4);
  line(ctx, 172, 298, 178, 306, '#b97a2e', 2.4);
  poly(ctx, [[196, 316], [232, 316], [232, 292]], '#ffd76a');
  circle(ctx, 222, 308, 4, '#e8b64c');
  circle(ctx, 212, 311, 3, '#e8b64c');
  // apples on the counter (difference: how many)
  fruitPile(ctx, 214, 282, ['#e63946', '#ff5964'], diff.has('apple-count') ? 5 : 8, 7.5);
  // hanging dried fish + herbs
  line(ctx, 84, 244, 84, 262, '#2b1c4d', 2);
  ellipse(ctx, 84, 272, 6, 11, '#9fd8ff');
  poly(ctx, [[84, 282], [76, 292], [92, 292]], '#6fb7e8');
  for (const x of [226, 240]) {
    line(ctx, x, 244, x, 258, '#2b1c4d', 2);
    ellipse(ctx, x, 268, 6, 12, '#3f9e5f');
  }
}

function drawSecondStall(ctx) {
  roundRect(ctx, 330, 252, 128, 102, 6, '#274b63');
  line(ctx, 336, 262, 336, 356, '#4a2f1d', 6);
  line(ctx, 452, 262, 452, 356, '#4a2f1d', 6);
  awning(ctx, 322, 234, 144, 28, '#2a9d8f', '#eafaf1', 6);
  roundRect(ctx, 328, 320, 132, 12, 4, '#7a4a21');
  roundRect(ctx, 334, 332, 120, 30, 4, '#5f3717');
  // spice bowls
  for (const [x, c] of [[356, '#e63946'], [392, '#ffb84d'], [428, '#8b5cf6']]) {
    ellipse(ctx, x, 314, 16, 7, '#8a5a33');
    ellipse(ctx, x, 310, 13, 6, c);
  }
  // bottles on a shelf
  roundRect(ctx, 344, 292, 100, 6, 3, '#7a4a21');
  for (const [x, c] of [[354, '#37d67a'], [376, '#4cc9f0'], [398, '#ff7d9c'], [420, '#ffc94d']]) {
    roundRect(ctx, x, 268, 13, 24, 4, c);
    roundRect(ctx, x + 4, 260, 5, 9, 2, c);
  }
  lantern(ctx, 344, 282, 10, '#ff7d9c');
}

function drawSign(ctx, fishFlipped) {
  line(ctx, 292, 190, 292, 356, '#4a2f1d', 6);
  line(ctx, 292, 196, 336, 196, '#4a2f1d', 5);
  line(ctx, 306, 196, 306, 208, '#2b1c4d', 2);
  line(ctx, 328, 196, 328, 208, '#2b1c4d', 2);
  roundRect(ctx, 296, 208, 48, 34, 6, '#7a4a21');
  roundRect(ctx, 300, 212, 40, 26, 4, '#96622f');
  // painted fish (difference: which way it swims)
  ctx.save();
  ctx.translate(320, 225);
  ctx.scale(fishFlipped ? -1 : 1, 1);
  ellipse(ctx, 0, 0, 13, 6.5, '#ffd76a');
  poly(ctx, [[11, 0], [19, -7], [19, 7]], '#ffb84d');
  circle(ctx, -7, -1.5, 2, '#3a1e00');
  ctx.restore();
}

function drawDock(ctx, diff) {
  const g = ctx.createLinearGradient(0, 340, 0, 420);
  g.addColorStop(0, '#6e4a2a');
  g.addColorStop(1, '#4a2f1a');
  ctx.fillStyle = g;
  ctx.fillRect(0, 354, W, 66);
  for (let i = 0; i < 9; i++) line(ctx, i * 70, 354, i * 70 - 18, 420, '#3a2412', 3);
  line(ctx, 0, 356, W, 356, '#8a5f36', 4);
  // crates, barrel, sacks
  woodenCrate(ctx, 24, 372, 52, 40);
  woodenCrate(ctx, 480, 368, 56, 44, '#8a5a33');
  fruitPile(ctx, 508, 364, ['#ffb84d', '#ff9f43'], 6, 8);
  roundRect(ctx, 128, 366, 40, 48, 10, '#7a4a21');
  line(ctx, 128, 380, 168, 380, '#4a2f1d', 4);
  line(ctx, 128, 400, 168, 400, '#4a2f1d', 4);
  ellipse(ctx, 196, 398, 24, 16, '#c9a86a');
  ellipse(ctx, 232, 402, 20, 13, '#b8945a');
  // coiled rope + bucket
  ctx.strokeStyle = '#c9a86a';
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.ellipse(420, 402, 26, 9, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(420, 400, 17, 6, 0, 0, Math.PI * 2); ctx.stroke();
  poly(ctx, [[452, 384], [478, 384], [474, 412], [456, 412]], '#4cc9f0');
  // the market cat on its crate (difference: collar bell)
  woodenCrate(ctx, 262, 366, 58, 46, '#96622f');
  cat(ctx, 292, 366, 0.92, '#2e2a4a', { bell: diff.has('cat-bell') ? null : '#ffc94d' });
  // gull on a post
  line(ctx, 540, 330, 540, 372, '#4a2f1d', 6);
  ellipse(ctx, 538, 322, 15, 9, '#f4f6fb', -0.15);
  circle(ctx, 552, 314, 7, '#f4f6fb');
  poly(ctx, [[558, 314], [568, 317], [558, 320]], '#ffb84d');
  circle(ctx, 554, 312, 1.8, '#222');
  ellipse(ctx, 534, 322, 10, 5.5, '#c7d2e8', -0.2);
}
