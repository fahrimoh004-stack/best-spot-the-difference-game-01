// DOM HUD: remaining counter, progress dots, score, timer, toasts
// and the level-complete overlay.
const el = (id) => document.getElementById(id);

export function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

export function renderHud(state) {
  const level = state.level;
  const total = level.differences.length;
  const found = state.found.size;
  el('remaining').textContent = String(total - found);
  el('found-label').textContent = found === total
    ? `All ${total} found — level complete!`
    : `Found ${found} of ${total} — click either picture where they differ`;
  el('score').textContent = String(state.score);
  el('streak').textContent = state.streak > 1 ? `streak ×${state.streak} 🔥` : `streak ×${state.streak}`;
  el('timer').textContent = formatTime(state.elapsed);
  el('misses').textContent = String(state.misses);
  el('level-blurb').textContent = level.blurb;
  const hintBtn = el('hint-btn');
  hintBtn.textContent = `Hint (H) · ${state.hintsLeft}`;
  hintBtn.disabled = state.hintsLeft <= 0 || state.finished;
  el('pause-btn').textContent = state.paused ? 'Resume (P)' : 'Pause (P)';
  document.querySelectorAll('.level-tab').forEach((tab, i) => {
    tab.classList.toggle('active', i === state.levelIndex);
  });
  const dots = el('progress-dots');
  if (dots.childElementCount !== total) {
    dots.innerHTML = '';
    for (let i = 0; i < total; i++) {
      const dot = document.createElement('span');
      dot.className = 'dot';
      dot.textContent = '✓';
      dots.appendChild(dot);
    }
  }
  [...dots.children].forEach((dot, i) => dot.classList.toggle('found', i < found));
}

let toastTimer = null;
export function showToast(text, ms = 2200) {
  const toast = el('toast');
  toast.textContent = text;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.hidden = true; }, ms);
}

export function showOverlay(state, stars) {
  const last = state.levelIndex === 2;
  el('overlay-stars').textContent = '★★★'.slice(0, stars) + '☆☆☆'.slice(0, 3 - stars);
  el('overlay-title').textContent = last ? 'You finished the game!' : `${state.level.name} complete!`;
  el('overlay-text').innerHTML =
    `All ${state.level.differences.length} differences found in <b>${formatTime(state.elapsed)}</b>` +
    ` with ${state.misses} miss${state.misses === 1 ? '' : 'es'}.<br>` +
    `Level score <b>${state.levelScore}</b> · total <b>${state.score}</b>`;
  el('overlay-next').textContent = last ? 'Back to level 1' : 'Next level →';
  el('overlay').hidden = false;
}

export function hideOverlay() {
  el('overlay').hidden = true;
}

export function shakePanel(side) {
  const wrap = el(side === 'left' ? 'wrap-left' : 'wrap-right');
  wrap.classList.remove('shake');
  void wrap.offsetWidth; // restart the animation
  wrap.classList.add('shake');
}
