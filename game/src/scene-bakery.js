// Level 3 — Festival Bakery interior, the trickiest set.
import {
  W, circle, ellipse, roundRect, poly, line, seeded, cat, pottedPlant, sparkle,
} from './render-helpers.js';

export function drawFestivalBakery(ctx, diff) {
  drawRoom(ctx);
  drawWindow(ctx, diff.has('window-star'));
  drawBunting(ctx, diff.has('bunting-flag'));
  drawClock(ctx, diff.has('clock-hands'));
  drawShelves(ctx, diff.has('jar-color'));
  drawMenuBoard(ctx, diff.has('menu-cupcake'));
  drawHangingPans(ctx, diff.has('hanging-pan'));
  drawOven(ctx, diff.has('oven-fire'));
  drawCounter(ctx, diff);
  pottedPlant(ctx, 516, 196, 1.05, '#c65b39', '#3f9e5f');
  if (!diff.has('plant-flower')) {
    for (const [x, y] of [[500, 160], [530, 152], [516, 140]]) {
      for (let p = 0; p < 5; p++) {
        const a = (p / 5) * Math.PI * 2;
        circle(ctx, x + Math.cos(a) * 5, y + Math.sin(a) * 5, 4, '#ff7d9c');
      }
      circle(ctx, x, y, 3.2, '#ffd76a');
    }
  }
  // sleeping cat on the rug (difference: striped tail tip)
  ellipse(ctx, 118, 392, 86, 20, '#b03a4b');
  ellipse(ctx, 118, 390, 70, 15, '#c94f63');
  ellipse(ctx, 118, 388, 52, 11, '#e8a0ae');
  drawSleepingCat(ctx, diff.has('cat-tail-stripe'));
}

function drawRoom(ctx) {
  const wall = ctx.createLinearGradient(0, 0, 0, 320);
  wall.addColorStop(0, '#f7e3c3');
  wall.addColorStop(1, '#eecfa5');
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, W, 322);
  // wallpaper dots
  const rnd = seeded(5);
  ctx.fillStyle = '#e3bd8a';
  for (let i = 0; i < 90; i++) {
    ctx.globalAlpha = 0.5;
    ctx.beginPath();
    ctx.arc(rnd() * W, rnd() * 310, 2.4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  // tiled splashback strip
  for (let x = 0; x < W; x += 28) {
    roundRect(ctx, x + 1, 286, 26, 34, 3, (x / 28) % 2 ? '#a8d8c8' : '#bfe6d8');
  }
  // wooden floor
  const floor = ctx.createLinearGradient(0, 322, 0, 420);
  floor.addColorStop(0, '#a06a38');
  floor.addColorStop(1, '#7a4a21');
  ctx.fillStyle = floor;
  ctx.fillRect(0, 322, W, 98);
  for (let i = 0; i < 8; i++) line(ctx, i * 76, 322, i * 76 - 26, 420, '#5f3717', 3);
  line(ctx, 0, 322, W, 322, '#5f3717', 4);
}

function drawWindow(ctx, starMissing) {
  roundRect(ctx, 36, 56, 132, 150, 12, '#8a5a33');
  roundRect(ctx, 46, 66, 112, 130, 8, '#23235e');
  const g = ctx.createLinearGradient(0, 66, 0, 196);
  g.addColorStop(0, '#2c2c72');
  g.addColorStop(1, '#5e4470');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.roundRect(46, 66, 112, 130, 8);
  ctx.fill();
  circle(ctx, 128, 96, 17, '#ffeeb8');
  circle(ctx, 138, 90, 14, '#2c2c72');
  const rnd = seeded(9);
  for (let i = 0; i < 22; i++) circle(ctx, 52 + rnd() * 100, 72 + rnd() * 90, 1.5, '#ffffffcc');
  if (!starMissing) sparkle(ctx, 76, 96, 9, '#fff3c4');
  poly(ctx, [[46, 196], [84, 158], [122, 184], [158, 160], [158, 196]], '#1c1c46');
  line(ctx, 102, 66, 102, 196, '#8a5a33', 6);
  line(ctx, 46, 131, 158, 131, '#8a5a33', 6);
  // curtains
  poly(ctx, [[36, 50], [74, 50], [62, 150], [44, 196], [36, 196]], '#c73e5e');
  poly(ctx, [[168, 50], [130, 50], [142, 150], [160, 196], [168, 196]], '#c73e5e');
  roundRect(ctx, 30, 44, 144, 10, 5, '#7a4a21');
  circle(ctx, 30, 49, 7, '#ffc94d');
  circle(ctx, 174, 49, 7, '#ffc94d');
  // sill with herb pots
  roundRect(ctx, 30, 206, 144, 10, 4, '#8a5a33');
  pottedPlant(ctx, 66, 186, 0.62);
  pottedPlant(ctx, 140, 186, 0.62, '#2a9d8f');
}

function drawBunting(ctx, flagChanged) {
  const colors = ['#e63946', '#ffb84d', '#37d67a', '#4cc9f0', '#ff7d9c', '#8b5cf6', '#ffc94d', '#2fd4c4'];
  ctx.strokeStyle = '#8a6a45';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(0, 18);
  ctx.quadraticCurveTo(280, 74, 560, 14);
  ctx.stroke();
  for (let i = 0; i < 12; i++) {
    const t = (i + 0.5) / 12;
    const x = (1 - t) * (1 - t) * 0 + 2 * (1 - t) * t * 280 + t * t * 560;
    const y = (1 - t) * (1 - t) * 18 + 2 * (1 - t) * t * 74 + t * t * 14;
    const color = i === 5 && flagChanged ? '#3a3a55' : colors[i % colors.length];
    poly(ctx, [[x - 15, y], [x + 15, y - 1], [x, y + 30]], color);
    poly(ctx, [[x - 15, y], [x + 15, y - 1], [x + 8, y + 8], [x - 8, y + 8]], '#ffffff33');
  }
}

function drawClock(ctx, handsMoved) {
  circle(ctx, 478, 92, 36, '#8a5a33');
  circle(ctx, 478, 92, 30, '#fff8ea');
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    circle(ctx, 478 + Math.sin(a) * 24, 92 - Math.cos(a) * 24, i % 3 ? 1.8 : 3, '#7a4a21');
  }
  const hourA = handsMoved ? 2.6 : 0.9;
  const minA = handsMoved ? 5.4 : 3.6;
  line(ctx, 478, 92, 478 + Math.sin(hourA) * 15, 92 - Math.cos(hourA) * 15, '#3a2a1a', 4.5);
  line(ctx, 478, 92, 478 + Math.sin(minA) * 22, 92 - Math.cos(minA) * 22, '#3a2a1a', 3.2);
  circle(ctx, 478, 92, 4, '#c73e5e');
}

function drawShelves(ctx, jarChanged) {
  for (const shelfY of [128, 196]) {
    roundRect(ctx, 196, shelfY, 196, 9, 4, '#8a5a33');
    line(ctx, 210, shelfY + 9, 210, shelfY + 22, '#6e451f', 5);
    line(ctx, 378, shelfY + 9, 378, shelfY + 22, '#6e451f', 5);
  }
  const jars = [
    [216, '#e63946'], [248, '#ffb84d'], [280, '#37d67a'], [312, '#ff7d9c'], [344, '#4cc9f0'],
  ];
  jars.forEach(([x, c], i) => {
    const color = i === 2 && jarChanged ? '#8b5cf6' : c;
    roundRect(ctx, x, 92, 24, 36, 7, color);
    roundRect(ctx, x + 3, 84, 18, 10, 4, '#7a4a21');
    circle(ctx, x + 8, 104, 4, '#ffffff77');
    roundRect(ctx, x + 5, 112, 14, 10, 3, '#fff8ea');
  });
  // lower shelf: bowls, mugs, a teapot
  for (const [x, c] of [[222, '#4cc9f0'], [262, '#ff7d9c']]) {
    ctx.beginPath();
    ctx.arc(x, 178, 17, 0, Math.PI);
    ctx.fillStyle = c;
    ctx.fill();
    ellipse(ctx, x, 178, 17, 4.5, '#ffffff88');
  }
  for (const [x, c] of [[300, '#e63946'], [330, '#37d67a']]) {
    roundRect(ctx, x, 170, 20, 26, 5, c);
    ctx.strokeStyle = c;
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(x + 23, 183, 7, -1.2, 1.2); ctx.stroke();
  }
  ellipse(ctx, 372, 182, 19, 14, '#8b5cf6');
  poly(ctx, [[388, 178], [402, 168], [390, 190]], '#8b5cf6');
  ctx.strokeStyle = '#8b5cf6';
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(354, 180, 9, 1.4, 4.6); ctx.stroke();
  circle(ctx, 372, 166, 5, '#6d3fd4');
}

function drawMenuBoard(ctx, cupcakeMissing) {
  roundRect(ctx, 196, 226, 92, 66, 7, '#4a2f1d');
  roundRect(ctx, 202, 232, 80, 54, 5, '#2e4a44');
  ctx.fillStyle = '#fff8ea';
  ctx.font = 'bold 13px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('MENU', 242, 250);
  line(ctx, 216, 258, 268, 258, '#ffd76a', 2);
  for (let i = 0; i < 3; i++) {
    line(ctx, 214, 266 + i * 8, 252 - i * 6, 266 + i * 8, '#ffffffaa', 2.4);
    circle(ctx, 268, 266 + i * 8, 2, '#ffd76a');
  }
  if (!cupcakeMissing) {
    poly(ctx, [[262, 240], [276, 240], [272, 252], [266, 252]], '#ffb84d');
    ellipse(ctx, 269, 238, 9, 6, '#ff9db4');
    circle(ctx, 269, 231, 3.4, '#e63946');
  }
}

function drawHangingPans(ctx, panMissing) {
  line(ctx, 404, 118, 512, 118, '#6e451f', 5);
  const pans = [[420, 15, '#5a6a7d'], [456, 12, '#c96a3a'], [490, 14, '#5a6a7d']];
  pans.forEach(([x, r, c], i) => {
    if (i === 1 && panMissing) return;
    line(ctx, x, 118, x, 134, '#3a2a1a', 3.4);
    circle(ctx, x, 134 + r, r, c);
    circle(ctx, x, 134 + r, r * 0.72, '#2e3844');
    circle(ctx, x - r * 0.3, 134 + r * 0.7, r * 0.22, '#ffffff55');
  });
}

function drawOven(ctx, fireOut) {
  roundRect(ctx, 416, 238, 118, 112, 12, '#7d4a3a');
  roundRect(ctx, 416, 238, 118, 16, 8, '#96604a');
  for (const x of [438, 466, 494]) circle(ctx, x, 246, 6, '#3a2a1a');
  roundRect(ctx, 432, 264, 86, 62, 10, '#3a2418');
  if (!fireOut) {
    const g = ctx.createRadialGradient(475, 306, 4, 475, 306, 44);
    g.addColorStop(0, '#ffd76a');
    g.addColorStop(0.55, '#ff8a3d');
    g.addColorStop(1, '#c73e1d00');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.roundRect(436, 268, 78, 54, 8);
    ctx.fill();
    for (const [x, h] of [[456, 26], [475, 34], [494, 24]]) {
      poly(ctx, [[x - 8, 320], [x, 320 - h], [x + 8, 320]], '#ffcf5e');
      poly(ctx, [[x - 4, 320], [x, 320 - h * 0.55], [x + 4, 320]], '#fff3c4');
    }
    ellipse(ctx, 475, 296, 26, 7, '#e8a54b'); // loaf baking inside
  } else {
    ellipse(ctx, 475, 306, 26, 8, '#5a4232');
  }
  line(ctx, 432, 258, 518, 258, '#c9c2b8', 5);
  // kettle on top
  ellipse(ctx, 452, 228, 17, 13, '#4cc9f0');
  poly(ctx, [[466, 224], [480, 214], [468, 234]], '#4cc9f0');
  ctx.strokeStyle = '#2a7d9e';
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(452, 216, 11, Math.PI, Math.PI * 2); ctx.stroke();
}

function drawCounter(ctx, diff) {
  // counter block
  roundRect(ctx, 196, 330, 216, 14, 5, '#8a5a33');
  roundRect(ctx, 204, 344, 200, 66, 6, '#6e451f');
  for (let i = 0; i < 4; i++) roundRect(ctx, 216 + i * 48, 354, 38, 46, 5, '#7d5028');
  // stools
  for (const x of [238, 368]) {
    ellipse(ctx, x, 392, 22, 7, '#c73e5e');
    line(ctx, x - 12, 396, x - 16, 416, '#5a3a20', 5);
    line(ctx, x + 12, 396, x + 16, 416, '#5a3a20', 5);
  }
  drawCake(ctx, diff.has('cake-cherries'));
  // croissants + bread basket
  ellipse(ctx, 238, 326, 30, 9, '#a06a38');
  for (const dx of [-16, 0, 16]) {
    ellipse(ctx, 238 + dx, 318, 13, 7, '#e8a54b', dx * 0.02);
    line(ctx, 238 + dx - 5, 313, 238 + dx - 3, 322, '#b97a2e', 2);
    line(ctx, 238 + dx + 4, 313, 238 + dx + 6, 322, '#b97a2e', 2);
  }
  // cupcake stand
  line(ctx, 372, 330, 372, 306, '#c9c2b8', 4);
  ellipse(ctx, 372, 306, 30, 6, '#e8e2f2');
  for (const [dx, c] of [[-18, '#ff9db4'], [0, '#a5e6f5'], [18, '#c3f0c0']]) {
    poly(ctx, [[372 + dx - 9, 306], [372 + dx + 9, 306], [372 + dx + 6, 292], [372 + dx - 6, 292]], '#ffb84d');
    ellipse(ctx, 372 + dx, 290, 10, 7, c);
    circle(ctx, 372 + dx, 282, 3.6, '#e63946');
  }
}

function drawCake(ctx, cherriesMissing) {
  const x = 304;
  ellipse(ctx, x, 330, 44, 8, '#e8e2f2');       // plate
  line(ctx, x, 330, x, 338, '#c9c2b8', 5);
  roundRect(ctx, x - 36, 296, 72, 32, 8, '#8a4b6e');   // bottom tier
  roundRect(ctx, x - 36, 296, 72, 12, 6, '#ff9db4');   // icing drip
  for (let i = 0; i < 6; i++) circle(ctx, x - 28 + i * 11, 308, 4.4, '#ff9db4');
  roundRect(ctx, x - 26, 268, 52, 28, 8, '#a85a82');   // top tier
  roundRect(ctx, x - 26, 268, 52, 11, 6, '#fff1f6');
  for (let i = 0; i < 5; i++) circle(ctx, x - 19 + i * 9.5, 279, 3.8, '#fff1f6');
  const cherries = cherriesMissing ? [-16, 16] : [-16, 0, 16];
  for (const dx of cherries) {
    circle(ctx, x + dx, 262, 6.4, '#e63946');
    circle(ctx, x + dx - 2, 259.6, 2, '#ffb3ba');
    line(ctx, x + dx, 256, x + dx + 4, 248, '#3f7d52', 2);
  }
  // candles
  for (const dx of [-8, 8]) {
    roundRect(ctx, x + dx - 2.4, 240, 4.8, 16, 2, '#4cc9f0');
    ellipse(ctx, x + dx, 234, 3.6, 6, '#ffd76a');
    ellipse(ctx, x + dx, 236, 1.8, 3.4, '#fff3c4');
  }
}

function drawSleepingCat(ctx, stripeMissing) {
  const x = 118;
  const y = 384;
  ellipse(ctx, x, y, 44, 17, '#e8913a');                 // curled body
  ellipse(ctx, x - 34, y - 8, 17, 14, '#f0a04e');        // head
  poly(ctx, [[x - 46, y - 16], [x - 44, y - 30], [x - 34, y - 20]], '#e8913a');
  poly(ctx, [[x - 28, y - 20], [x - 22, y - 32], [x - 16, y - 18]], '#e8913a');
  ctx.strokeStyle = '#8a4b1d';
  ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.arc(x - 40, y - 10, 4.6, 0.3, Math.PI - 0.3); ctx.stroke();
  ctx.beginPath(); ctx.arc(x - 27, y - 10, 4.6, 0.3, Math.PI - 0.3); ctx.stroke();
  poly(ctx, [[x - 35, y - 3], [x - 31, y - 3], [x - 33, y]], '#ff7d9c');
  // back stripes
  for (const dx of [-6, 8, 22]) {
    ctx.strokeStyle = '#c96a24';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(x + dx, y - 4, 12, Math.PI * 1.15, Math.PI * 1.6);
    ctx.stroke();
  }
  // tail wrapped around the front (difference: dark tip stripe)
  ctx.strokeStyle = '#e8913a';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.ellipse(x + 6, y + 2, 42, 17, 0, Math.PI * 0.08, Math.PI * 0.72);
  ctx.stroke();
  if (!stripeMissing) {
    ctx.strokeStyle = '#8a4b1d';
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.ellipse(x + 6, y + 2, 42, 17, 0, Math.PI * 0.6, Math.PI * 0.72);
    ctx.stroke();
  }
  ctx.fillStyle = '#8a6a9e';
  ctx.font = 'bold 17px Georgia, serif';
  ctx.fillText('z', x - 58, y - 34);
  ctx.font = 'bold 23px Georgia, serif';
  ctx.fillText('z', x - 70, y - 52);
}
