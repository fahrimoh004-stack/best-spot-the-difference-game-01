// Overlay drawing: found markers, hint pulse, miss crosses, the
// keyboard lens and confetti particles. Drawn on both panels so a
// find reads identically on the original and the changed picture.

export function drawFoundMarker(ctx, d, now, bornAt) {
  const age = Math.min(1, (now - bornAt) / 420);
  const pop = 1 + Math.sin(age * Math.PI) * 0.35;
  const r = Math.max(24, d.r * 0.78) * pop;
  ctx.save();
  ctx.strokeStyle = '#37d67a';
  ctx.lineWidth = 5;
  ctx.shadowColor = '#37d67a';
  ctx.shadowBlur = 12;
  ctx.beginPath();
  ctx.arc(d.x, d.y, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.shadowBlur = 0;
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(d.x, d.y, r + 4.5, 0, Math.PI * 2);
  ctx.stroke();
  // check badge at the top-right of the ring
  const bx = d.x + r * 0.72;
  const by = d.y - r * 0.72;
  ctx.beginPath();
  ctx.arc(bx, by, 11, 0, Math.PI * 2);
  ctx.fillStyle = '#37d67a';
  ctx.fill();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2.4;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(bx - 5, by);
  ctx.lineTo(bx - 1.4, by + 4);
  ctx.lineTo(bx + 5.4, by - 4.4);
  ctx.strokeStyle = '#063d1e';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.stroke();
  ctx.restore();
}

export function drawHintPulse(ctx, d, now) {
  const phase = (now % 900) / 900;
  const r = 18 + phase * 34;
  ctx.save();
  ctx.strokeStyle = `rgba(255,201,77,${1 - phase})`;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(d.x, d.y, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = '#ffc94d';
  ctx.lineWidth = 3;
  ctx.setLineDash([7, 7]);
  ctx.lineDashOffset = -now / 28;
  ctx.beginPath();
  ctx.arc(d.x, d.y, 30, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

export function drawMissCross(ctx, miss, now) {
  const age = (now - miss.at) / 650;
  if (age >= 1) return;
  ctx.save();
  ctx.globalAlpha = 1 - age;
  ctx.strokeStyle = '#ff4757';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  const r = 13 + age * 7;
  ctx.beginPath();
  ctx.moveTo(miss.x - r, miss.y - r);
  ctx.lineTo(miss.x + r, miss.y + r);
  ctx.moveTo(miss.x + r, miss.y - r);
  ctx.lineTo(miss.x - r, miss.y + r);
  ctx.stroke();
  ctx.restore();
}

export function drawKeyboardLens(ctx, lens, now) {
  if (!lens.visible) return;
  ctx.save();
  ctx.strokeStyle = '#ffc94d';
  ctx.lineWidth = 3;
  ctx.setLineDash([8, 6]);
  ctx.lineDashOffset = -now / 40;
  ctx.beginPath();
  ctx.arc(lens.x, lens.y, 26, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = '#ffc94d';
  ctx.beginPath();
  ctx.arc(lens.x, lens.y, 3.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export class Confetti {
  constructor() {
    this.pieces = [];
  }

  burst(x, y, count = 26) {
    const colors = ['#ffc94d', '#ff7d9c', '#37d67a', '#4cc9f0', '#fff3c4'];
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const speed = 60 + Math.random() * 190;
      this.pieces.push({
        x, y,
        vx: Math.cos(a) * speed,
        vy: Math.sin(a) * speed - 130,
        rot: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 12,
        size: 4 + Math.random() * 6,
        color: colors[i % colors.length],
        born: performance.now(),
      });
    }
  }

  draw(ctx, now, dt) {
    this.pieces = this.pieces.filter((p) => now - p.born < 1500);
    for (const p of this.pieces) {
      p.vy += 430 * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.rot += p.vr * dt;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = Math.max(0, 1 - (now - p.born) / 1500);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
      ctx.restore();
    }
    ctx.globalAlpha = 1;
  }
}
