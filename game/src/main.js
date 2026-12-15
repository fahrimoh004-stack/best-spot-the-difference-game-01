// Moonlit Market — Spot the Difference.
// Two panels, one scene painter: the right panel switches on every
// difference in the level catalogue, the left switches on none.
import { LEVELS, differenceById } from './scenes.js';
import {
  drawFoundMarker, drawHintPulse, drawMissCross, drawKeyboardLens, Confetti,
} from './effects.js';
import { renderHud, showToast, showOverlay, hideOverlay, shakePanel } from './hud.js';
import { bindPanels, bindKeys, clampLens } from './input.js';
import { playFound, playMiss, playHint, playWin, playClick } from './audio.js';

const leftCanvas = document.getElementById('panel-left');
const rightCanvas = document.getElementById('panel-right');
const leftCtx = leftCanvas.getContext('2d');
const rightCtx = rightCanvas.getContext('2d');
const confetti = new Confetti();
const params = new URLSearchParams(location.search);
const shotMode = params.get('shot');

const state = {
  levelIndex: 0,
  level: LEVELS[0],
  found: new Set(),
  foundAt: new Map(),
  misses: [],
  missCount: 0,
  score: 0,
  levelScore: 0,
  streak: 0,
  hintsLeft: LEVELS[0].hints,
  hintId: null,
  hintUntil: 0,
  elapsed: 0,
  paused: false,
  finished: false,
  lens: { x: 280, y: 210, visible: false },
};

function startLevel(index, keepScore = true) {
  state.levelIndex = index;
  state.level = LEVELS[index];
  state.found = new Set();
  state.foundAt = new Map();
  state.misses = [];
  state.missCount = 0;
  state.streak = 0;
  state.hintsLeft = state.level.hints;
  state.hintId = null;
  state.elapsed = 0;
  state.paused = false;
  state.finished = false;
  state.levelScore = 0;
  if (!keepScore) state.score = 0;
  hideOverlay();
  renderHud(hudState());
}

function hudState() {
  return { ...state, misses: state.missCount };
}

function guess(x, y, side) {
  if (state.paused || state.finished) return;
  const hit = state.level.differences.find(
    (d) => !state.found.has(d.id) && Math.hypot(d.x - x, d.y - y) <= d.r,
  );
  const already = state.level.differences.find(
    (d) => state.found.has(d.id) && Math.hypot(d.x - x, d.y - y) <= d.r,
  );
  if (already) {
    showToast('Already found — keep hunting!');
    return;
  }
  if (!hit) {
    state.missCount += 1;
    state.streak = 0;
    state.score = Math.max(0, state.score - 25);
    state.misses.push({ x, y, side, at: performance.now() });
    shakePanel(side);
    playMiss();
    showToast('Not there — −25 points', 1300);
    renderHud(hudState());
    return;
  }
  state.found.add(hit.id);
  state.foundAt.set(hit.id, performance.now());
  state.streak += 1;
  const gained = 100 + (state.streak - 1) * 20;
  state.score += gained;
  state.levelScore += gained;
  if (state.hintId === hit.id) state.hintId = null;
  confetti.burst(hit.x, hit.y);
  playFound(state.streak);
  const remaining = state.level.differences.length - state.found.size;
  showToast(`✓ ${hit.label} (+${gained})${remaining ? ` · ${remaining} to go` : ''}`);
  renderHud(hudState());
  if (remaining === 0) finishLevel();
}

function finishLevel() {
  state.finished = true;
  const timeBonus = Math.max(0, Math.round((state.level.parSeconds - state.elapsed) * 2));
  state.score += timeBonus;
  state.levelScore += timeBonus;
  const stars = state.missCount === 0 && state.elapsed <= state.level.parSeconds ? 3
    : state.missCount <= 3 ? 2 : 1;
  playWin();
  confetti.burst(280, 180, 70);
  renderHud(hudState());
  setTimeout(() => showOverlay(hudState(), stars), shotMode ? 0 : 650);
}

function useHint() {
  if (state.paused || state.finished || state.hintsLeft <= 0) return;
  const remaining = state.level.differences.filter((d) => !state.found.has(d.id));
  if (!remaining.length) return;
  const pick = remaining[Math.floor(Math.random() * remaining.length)];
  state.hintsLeft -= 1;
  state.hintId = pick.id;
  state.hintUntil = performance.now() + 2600;
  state.score = Math.max(0, state.score - 40);
  playHint();
  showToast('Hint: watch the golden ring (−40)', 1600);
  renderHud(hudState());
}

function togglePause() {
  if (state.finished) return;
  state.paused = !state.paused;
  playClick();
  showToast(state.paused ? 'Paused — press P to resume' : 'Back to the hunt!', 1200);
  renderHud(hudState());
}

function drawPanel(ctx, diffSet, now, dt, side) {
  state.level.draw(ctx, diffSet);
  for (const id of state.found) {
    drawFoundMarker(ctx, differenceById(state.level, id), now, state.foundAt.get(id) || 0);
  }
  if (state.hintId && now < state.hintUntil) {
    drawHintPulse(ctx, differenceById(state.level, state.hintId), now);
  }
  for (const miss of state.misses) {
    if (miss.side === side) drawMissCross(ctx, miss, now);
  }
  drawKeyboardLens(ctx, state.lens, now);
  if (side === 'right') confetti.draw(ctx, now, dt);
  if (state.paused) {
    ctx.fillStyle = 'rgba(16,8,38,0.72)';
    ctx.fillRect(0, 0, 560, 420);
    ctx.fillStyle = '#ffe9ad';
    ctx.font = 'bold 40px Trebuchet MS, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('⏸ PAUSED', 280, 218);
  }
}

let lastFrame = performance.now();
let hudTick = 0;
function frame(now) {
  const dt = Math.min(0.05, (now - lastFrame) / 1000);
  lastFrame = now;
  if (!state.paused && !state.finished && !shotMode) {
    state.elapsed += dt;
    if (now - hudTick > 250) {
      hudTick = now;
      renderHud(hudState());
    }
  }
  const allDiffs = new Set(state.level.differences.map((d) => d.id));
  drawPanel(leftCtx, new Set(), now, dt, 'left');
  drawPanel(rightCtx, allDiffs, now, dt, 'right');
  requestAnimationFrame(frame);
}

// --- screenshot staging: real game state, set up for the camera ---
function stageShot() {
  const stage = (levelIndex, foundIds, opts = {}) => {
    startLevel(levelIndex, false);
    const now = performance.now() - 1000;
    for (const id of foundIds) {
      state.found.add(id);
      state.foundAt.set(id, now);
    }
    state.score = opts.score ?? foundIds.length * 140;
    state.levelScore = state.score;
    state.streak = opts.streak ?? foundIds.length;
    state.missCount = opts.misses ?? 1;
    state.elapsed = opts.elapsed ?? 47;
    state.hintsLeft = opts.hints ?? state.level.hints;
    if (opts.hintId) {
      state.hintId = opts.hintId;
      state.hintUntil = Infinity;
    }
    renderHud(hudState());
  };
  if (shotMode === 'cover') {
    stage(0, ['moon', 'lantern-color', 'awning-color', 'cat-bell'],
      { score: 640, streak: 4, misses: 1, elapsed: 47, hints: 2 });
  } else if (shotMode === 'garden') {
    stage(1, ['sun-rays', 'blossom-color', 'koi'],
      { score: 1080, streak: 3, misses: 2, elapsed: 63, hints: 2, hintId: 'butterfly' });
  } else if (shotMode === 'bakery') {
    stage(2, ['clock-hands', 'jar-color', 'oven-fire', 'cake-cherries', 'bunting-flag'],
      { score: 1720, streak: 5, misses: 1, elapsed: 88, hints: 1 });
  } else if (shotMode === 'win') {
    stage(0, LEVELS[0].differences.map((d) => d.id),
      { score: 1240, streak: 8, misses: 1, elapsed: 74, hints: 2 });
    state.finished = true;
    state.levelScore = 1240;
    renderHud(hudState());
    showOverlay(hudState(), 3);
  }
}

// --- wiring ---
bindPanels(leftCanvas, rightCanvas, guess);
bindKeys({
  hint: useHint,
  pause: togglePause,
  restart: () => { playClick(); startLevel(state.levelIndex); },
  level: (i) => { playClick(); startLevel(i); },
  moveLens: (dx, dy) => {
    state.lens.x += dx;
    state.lens.y += dy;
    clampLens(state.lens);
  },
  confirmLens: () => {
    if (state.lens.visible) guess(state.lens.x, state.lens.y, 'left');
  },
});
document.getElementById('hint-btn').addEventListener('click', useHint);
document.getElementById('pause-btn').addEventListener('click', togglePause);
document.getElementById('restart-btn').addEventListener('click', () => {
  playClick();
  startLevel(state.levelIndex);
});
document.querySelectorAll('.level-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    playClick();
    startLevel(Number(tab.dataset.level));
  });
});
document.getElementById('overlay-next').addEventListener('click', () => {
  playClick();
  startLevel((state.levelIndex + 1) % LEVELS.length);
});
document.getElementById('overlay-replay').addEventListener('click', () => {
  playClick();
  startLevel(state.levelIndex);
});

if (shotMode) stageShot();
else startLevel(0, false);
requestAnimationFrame(frame);
