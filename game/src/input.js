// Pointer + keyboard input. Both panels report clicks in panel
// coordinates (560×420) whichever side was tapped.
import { W, H } from './render-helpers.js';

export function panelPoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * W,
    y: ((event.clientY - rect.top) / rect.height) * H,
  };
}

export function bindPanels(leftCanvas, rightCanvas, onGuess) {
  for (const [canvas, side] of [[leftCanvas, 'left'], [rightCanvas, 'right']]) {
    canvas.addEventListener('pointerdown', (event) => {
      event.preventDefault();
      const { x, y } = panelPoint(canvas, event);
      onGuess(x, y, side);
    });
  }
}

export function bindKeys(handlers) {
  window.addEventListener('keydown', (event) => {
    const key = event.key.toLowerCase();
    if (key === 'h') handlers.hint();
    else if (key === 'p') handlers.pause();
    else if (key === 'r') handlers.restart();
    else if (key >= '1' && key <= '3') handlers.level(Number(key) - 1);
    else if (key === 'enter' || key === ' ') {
      event.preventDefault();
      handlers.confirmLens();
    } else if (key.startsWith('arrow')) {
      event.preventDefault();
      const step = event.shiftKey ? 28 : 13;
      const dx = key === 'arrowleft' ? -step : key === 'arrowright' ? step : 0;
      const dy = key === 'arrowup' ? -step : key === 'arrowdown' ? step : 0;
      handlers.moveLens(dx, dy);
    }
  });
}

export function clampLens(lens) {
  lens.x = Math.max(16, Math.min(W - 16, lens.x));
  lens.y = Math.max(16, Math.min(H - 16, lens.y));
  lens.visible = true;
}
