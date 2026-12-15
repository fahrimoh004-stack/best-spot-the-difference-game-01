// Level 2 — Sakura Cat Garden at dawn.
import {
  W, circle, ellipse, roundRect, poly, line, skyGradient, seeded,
  cat, cloudPuff, sparkle,
} from './render-helpers.js';

export function drawSakuraGarden(ctx, diff) {
  skyGradient(ctx, [[0, '#8ec9e8'], [0.45, '#cdeffd'], [0.72, '#ffe9d6'], [1, '#ffd9c4']]);
  drawSun(ctx, diff.has('sun-rays'));
  cloudPuff(ctx, 210, 48, 0.9, '#ffffffcc');
  if (!diff.has('small-cloud')) cloudPuff(ctx, 352, 66, 0.62, '#ffffffb8');
  cloudPuff(ctx, 500, 36, 0.75, '#ffffffc4');
  drawDistantHills(ctx);
  drawPagoda(ctx, diff.has('pagoda-window'));
  drawSakuraTree(ctx, diff.has('blossom-color'));
  drawGroundAndPond(ctx, diff);
  drawBridge(ctx, diff);
  drawFlowerBeds(ctx, diff.has('tulip-color'));
  drawStoneLantern(ctx, 96, 300, !diff.has('lantern-flame'));
  drawStoneLantern(ctx, 478, 306, true);
  if (!diff.has('butterfly')) drawButterfly(ctx, 252, 168);
  drawButterfly(ctx, 408, 196, '#8b5cf6');
  fallingPetals(ctx);
}

function drawSun(ctx, raysMissing) {
  const g = ctx.createRadialGradient(84, 66, 6, 84, 66, 84);
  g.addColorStop(0, '#fff3c4cc');
  g.addColorStop(1, '#fff3c400');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(84, 66, 84, 0, Math.PI * 2); ctx.fill();
  if (!raysMissing) {
    ctx.strokeStyle = '#ffb84d';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + 0.4;
      ctx.beginPath();
      ctx.moveTo(84 + Math.cos(a) * 40, 66 + Math.sin(a) * 40);
      ctx.lineTo(84 + Math.cos(a) * 54, 66 + Math.sin(a) * 54);
      ctx.stroke();
    }
  }
  circle(ctx, 84, 66, 33, '#ffd76a');
  circle(ctx, 74, 62, 3.4, '#a86a00');
  circle(ctx, 94, 62, 3.4, '#a86a00');
  ctx.strokeStyle = '#a86a00';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(84, 70, 11, 0.25, Math.PI - 0.25); ctx.stroke();
  ellipse(ctx, 64, 72, 6, 3.6, '#ffb3a0');
  ellipse(ctx, 104, 72, 6, 3.6, '#ffb3a0');
}

function drawDistantHills(ctx) {
  poly(ctx, [[0, 252], [110, 196], [230, 240], [350, 192], [470, 238], [560, 206], [560, 300], [0, 300]], '#9fd3a8');
  poly(ctx, [[0, 282], [150, 240], [320, 278], [560, 246], [560, 330], [0, 330]], '#7cc48c');
  // tiny pines on the hills
  for (const [x, y, s] of [[70, 238, 1], [196, 252, 0.8], [330, 236, 0.9], [520, 252, 0.85]]) {
    line(ctx, x, y, x, y - 14 * s, '#5a3a20', 4);
    poly(ctx, [[x - 16 * s, y - 10 * s], [x + 16 * s, y - 10 * s], [x, y - 34 * s]], '#3f7d52');
    poly(ctx, [[x - 12 * s, y - 24 * s], [x + 12 * s, y - 24 * s], [x, y - 44 * s]], '#4c915f');
  }
}

function drawPagoda(ctx, windowDark) {
  const x = 452;
  roundRect(ctx, x - 34, 238, 68, 62, 4, '#f7ead2');
  roundRect(ctx, x - 27, 190, 54, 50, 4, '#f7ead2');
  roundRect(ctx, x - 20, 148, 40, 44, 4, '#f7ead2');
  for (const [y, w] of [[238, 92], [190, 76], [148, 60]]) {
    poly(ctx, [[x - w / 2, y], [x + w / 2, y], [x + w / 2 - 14, y - 16], [x - w / 2 + 14, y - 16]], '#b03a4b');
    poly(ctx, [[x - w / 2, y], [x - w / 2 + 6, y - 9], [x - w / 2 + 14, y - 2]], '#8f2c3c');
    poly(ctx, [[x + w / 2, y], [x + w / 2 - 6, y - 9], [x + w / 2 - 14, y - 2]], '#8f2c3c');
  }
  line(ctx, x, 132, x, 104, '#7a4a21', 4);
  circle(ctx, x, 100, 5, '#ffc94d');
  roundRect(ctx, x - 9, 160, 18, 22, 7, windowDark ? '#4a3a5e' : '#ffd76a'); // top window
  roundRect(ctx, x - 10, 204, 20, 24, 8, '#ffd76a');
  roundRect(ctx, x - 12, 262, 24, 38, 10, '#8a4b2a');
  circle(ctx, x + 6, 282, 2.6, '#ffc94d');
  for (const dx of [-24, 24]) roundRect(ctx, x + dx - 7, 258, 14, 18, 6, '#ffe9ad');
}

function drawSakuraTree(ctx, blossomWhite) {
  // trunk and branches
  ctx.strokeStyle = '#5a3a2a';
  ctx.lineCap = 'round';
  ctx.lineWidth = 17;
  ctx.beginPath(); ctx.moveTo(128, 330); ctx.quadraticCurveTo(118, 250, 140, 190); ctx.stroke();
  ctx.lineWidth = 10;
  ctx.beginPath(); ctx.moveTo(136, 216); ctx.quadraticCurveTo(90, 176, 52, 158); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(140, 198); ctx.quadraticCurveTo(196, 162, 238, 150); ctx.stroke();
  ctx.lineWidth = 7;
  ctx.beginPath(); ctx.moveTo(142, 186); ctx.quadraticCurveTo(150, 140, 138, 112); ctx.stroke();
  // blossom canopy: clusters of pink puffs
  const clusters = [
    [62, 140, 40], [116, 108, 48], [178, 122, 44], [232, 148, 34],
    [88, 176, 36], [196, 168, 36], [140, 150, 42],
  ];
  const rnd = seeded(11);
  clusters.forEach(([cx, cy, r], idx) => {
    const base = idx === 2 && blossomWhite ? '#ffffff' : '#ffb7cd';
    const deep = idx === 2 && blossomWhite ? '#e8e2f2' : '#ff8fab';
    for (let i = 0; i < 15; i++) {
      const a = rnd() * Math.PI * 2;
      const d = rnd() * r * 0.72;
      circle(ctx, cx + Math.cos(a) * d, cy + Math.sin(a) * d * 0.72,
        r * (0.3 + rnd() * 0.26), i % 3 ? base : deep);
    }
    circle(ctx, cx, cy, r * 0.42, base);
  });
  // swing hanging from a branch
  line(ctx, 222, 156, 214, 222, '#8a6a45', 2.4);
  line(ctx, 240, 160, 246, 222, '#8a6a45', 2.4);
  roundRect(ctx, 206, 222, 48, 8, 3, '#a06a38');
  cat(ctx, 230, 222, 0.62, '#f2f2f2', { bell: '#ffc94d', eyes: '#333' });
}

function drawGroundAndPond(ctx, diff) {
  ctx.fillStyle = '#69b877';
  ctx.fillRect(0, 296, W, 124);
  const rnd = seeded(23);
  for (let i = 0; i < 130; i++) {
    const x = rnd() * W;
    const y = 302 + rnd() * 112;
    line(ctx, x, y, x + 2, y - 6 - rnd() * 5, i % 4 ? '#57a568' : '#8fd49a', 1.8);
  }
  // stepping-stone path
  for (const [x, y, rx] of [[300, 404, 30], [318, 378, 24], [330, 356, 19]]) {
    ellipse(ctx, x, y, rx, rx * 0.36, '#cfc8bd');
    ellipse(ctx, x, y - 2, rx * 0.8, rx * 0.27, '#e3ddd2');
  }
  // pond
  ellipse(ctx, 150, 378, 138, 38, '#7fd4e8');
  ellipse(ctx, 150, 374, 128, 33, '#a5e6f5');
  for (const [x, y, rx] of [[96, 366, 26], [214, 388, 20], [150, 396, 30]]) {
    ctx.strokeStyle = '#ffffff99';
    ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.ellipse(x, y, rx, rx * 0.3, 0, 0, Math.PI * 2); ctx.stroke();
  }
  // lily pads + lotus
  for (const [x, y] of [[76, 388], [238, 366], [118, 356]]) {
    ellipse(ctx, x, y, 17, 7, '#3f9e5f');
    poly(ctx, [[x, y], [x + 17, y - 3], [x + 12, y + 5]], '#a5e6f5');
  }
  for (const dx of [-7, 0, 7]) ellipse(ctx, 238 + dx, 358, 5.5, 9, '#ff9db4', dx * 0.05);
  circle(ctx, 238, 360, 3.6, '#ffd76a');
  // koi (difference: the orange one vanishes)
  drawKoi(ctx, 128, 384, '#f4f6fb', '#e14b73', 1);
  if (!diff.has('koi')) drawKoi(ctx, 186, 368, '#ff9f43', '#fff1d6', -1);
  drawKoi(ctx, 92, 402, '#ffd76a', '#ff9f43', 1);
  // cat watching the pond
  cat(ctx, 292, 402, 0.8, '#3a3a55', { bell: '#ffc94d' });
  // rocks
  for (const [x, y, rx, ry] of [[26, 352, 24, 13], [512, 356, 30, 16], [402, 398, 22, 11]]) {
    ellipse(ctx, x, y, rx, ry, '#9a94a8');
    ellipse(ctx, x - rx * 0.25, y - ry * 0.35, rx * 0.55, ry * 0.5, '#b8b2c4');
  }
}

function drawKoi(ctx, x, y, body, patch, dir) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(dir, 1);
  ellipse(ctx, 0, 0, 17, 6.5, body);
  poly(ctx, [[15, 0], [26, -7], [26, 7]], body);
  ellipse(ctx, -4, -1, 7, 4, patch);
  circle(ctx, -12, -1.6, 1.9, '#223');
  ctx.restore();
}

function drawBridge(ctx, diff) {
  // arched vermilion bridge over the pond's right arm
  ctx.strokeStyle = '#c73e3e';
  ctx.lineWidth = 13;
  ctx.beginPath();
  ctx.arc(392, 392, 96, Math.PI * 1.18, Math.PI * 1.82);
  ctx.stroke();
  ctx.strokeStyle = '#e05252';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(392, 392, 96, Math.PI * 1.18, Math.PI * 1.82);
  ctx.stroke();
  // planks + rails
  for (let i = 0; i <= 8; i++) {
    const a = Math.PI * (1.2 + i * 0.075);
    const x = 392 + Math.cos(a) * 96;
    const y = 392 + Math.sin(a) * 96;
    line(ctx, x, y - 4, x, y - 30, '#a82f2f', 4.5);
    circle(ctx, x, y - 32, 4, '#7a1f1f');
  }
  ctx.strokeStyle = '#a82f2f';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(392, 392, 126, Math.PI * 1.2, Math.PI * 1.8);
  ctx.stroke();
  // cat on the bridge (difference: tail up or down)
  cat(ctx, 392, 300, 0.78, '#e8913a', {
    tailUp: !diff.has('cat-tail'), bell: '#c73e5e', eyes: '#3a1e00',
  });
}

function drawFlowerBeds(ctx, tulipPurple) {
  // left bed
  ellipse(ctx, 66, 414, 74, 16, '#5d8f4e');
  const colors = ['#e63946', '#ffb84d', '#ff7d9c', '#e63946', '#ffd76a', '#ff7d9c'];
  colors.forEach((c, i) => {
    const x = 22 + i * 17;
    const color = i === 3 && tulipPurple ? '#8b5cf6' : c;
    line(ctx, x, 414, x, 392, '#3f7d52', 3);
    ellipse(ctx, x - 5, 404, 6, 3, '#4c915f', -0.6);
    poly(ctx, [[x - 6, 382], [x - 6, 394], [x, 398], [x + 6, 394], [x + 6, 382], [x + 3, 388], [x, 382], [x - 3, 388]], color);
  });
  // right bed of daisies
  ellipse(ctx, 500, 414, 66, 15, '#5d8f4e');
  const rnd = seeded(31);
  for (let i = 0; i < 12; i++) {
    const x = 452 + rnd() * 96;
    const y = 392 + rnd() * 18;
    line(ctx, x, 416, x, y + 4, '#3f7d52', 2.4);
    for (let p = 0; p < 6; p++) {
      const a = (p / 6) * Math.PI * 2;
      circle(ctx, x + Math.cos(a) * 5, y + Math.sin(a) * 5, 3.6, i % 3 ? '#ffffff' : '#ffd6e8');
    }
    circle(ctx, x, y, 3.4, '#ffc94d');
  }
  // bamboo fence behind the right bed
  for (let i = 0; i < 7; i++) {
    const x = 466 + i * 14;
    roundRect(ctx, x, 322, 9, 58, 4, '#c9b06a');
    line(ctx, x, 340, x + 9, 340, '#a8904e', 2.4);
    line(ctx, x, 362, x + 9, 362, '#a8904e', 2.4);
  }
  line(ctx, 462, 334, 560, 334, '#8a6a45', 4);
  line(ctx, 462, 368, 560, 368, '#8a6a45', 4);
}

function drawStoneLantern(ctx, x, y, lit) {
  roundRect(ctx, x - 14, y + 44, 28, 10, 3, '#8d8798');
  roundRect(ctx, x - 6, y + 16, 12, 30, 3, '#9a94a8');
  roundRect(ctx, x - 16, y - 8, 32, 26, 5, '#a8a2b4');
  roundRect(ctx, x - 9, y - 2, 18, 15, 4, lit ? '#ffd76a' : '#4a4258');
  if (lit) sparkle(ctx, x, y + 5, 6, '#fff3c4');
  poly(ctx, [[x - 22, y - 8], [x + 22, y - 8], [x + 10, y - 24], [x - 10, y - 24]], '#7d7690');
  circle(ctx, x, y - 28, 5, '#8d8798');
  ellipse(ctx, x - 12, y + 50, 10, 4, '#69b877');
}

function drawButterfly(ctx, x, y, color = '#ff7d9c') {
  ellipse(ctx, x - 9, y - 6, 10, 6, color, -0.6);
  ellipse(ctx, x + 9, y - 6, 10, 6, color, 0.6);
  ellipse(ctx, x - 7, y + 5, 7, 4.6, color, 0.5);
  ellipse(ctx, x + 7, y + 5, 7, 4.6, color, -0.5);
  ellipse(ctx, x, y, 2.6, 9, '#3a2a4a');
  line(ctx, x, y - 8, x - 6, y - 16, '#3a2a4a', 1.6);
  line(ctx, x, y - 8, x + 6, y - 16, '#3a2a4a', 1.6);
  circle(ctx, x - 9, y - 6, 2.4, '#ffffff');
  circle(ctx, x + 9, y - 6, 2.4, '#ffffff');
}

function fallingPetals(ctx) {
  const rnd = seeded(53);
  ctx.fillStyle = '#ffc2d4';
  for (let i = 0; i < 26; i++) {
    const x = 30 + rnd() * 330;
    const y = 120 + rnd() * 240;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rnd() * Math.PI);
    ctx.beginPath();
    ctx.ellipse(0, 0, 5, 3, 0, 0, Math.PI * 2);
    ctx.globalAlpha = 0.55 + rnd() * 0.4;
    ctx.fill();
    ctx.restore();
  }
  ctx.globalAlpha = 1;
}
