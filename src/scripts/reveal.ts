// Scroll reveals: elements carry data-reveal; CSS hides them only when <html> has .reveal-on.
const GLYPHS = '01<>/\\[]{}#*+=-_$%&ABCDEFX';

function decrypt(el: HTMLElement) {
  const text = el.textContent ?? '';
  const total = Math.min(900, 18 * text.length);
  const start = performance.now();
  el.setAttribute('aria-label', text);
  const tick = (now: number) => {
    const p = Math.min(1, (now - start) / total);
    const solved = Math.floor(text.length * p);
    let out = text.slice(0, solved);
    for (let i = solved; i < text.length; i++) out += text[i] === ' ' ? ' ' : GLYPHS[(Math.random() * GLYPHS.length) | 0];
    el.textContent = out;
    if (p < 1) requestAnimationFrame(tick);
    else { el.textContent = text; el.removeAttribute('aria-label'); }
  };
  requestAnimationFrame(tick);
}

export function initReveal() {
  const root = document.documentElement;
  if (!root.classList.contains('reveal-on')) return;
  const els = document.querySelectorAll<HTMLElement>('[data-reveal]');
  const io = new IntersectionObserver(entries => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      const el = e.target as HTMLElement;
      el.classList.add('in');
      io.unobserve(el);
      el.querySelectorAll<HTMLElement>('[data-decrypt]').forEach(d => setTimeout(() => decrypt(d), 420));
    }
  }, { rootMargin: '0px 0px -12% 0px', threshold: 0.12 });
  els.forEach(el => io.observe(el));
}
