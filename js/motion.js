// Motion layer: Hero テキストスプリット + マグネティックホバー + 滑らかスクロール (Lenis)
// すべて prefers-reduced-motion 尊重

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ----------------------- Hero text split -----------------------
const splitHeroTitle = () => {
  const title = document.querySelector('.hero__title');
  if (!title) return;
  const original = title.innerHTML;
  // <em> など部分構造を保ちつつ 1 文字ずつ span 化
  const wrap = document.createElement('span');
  wrap.innerHTML = original;

  let charIndex = 0;
  const wrapText = (node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      const frag = document.createDocumentFragment();
      Array.from(node.textContent).forEach((ch) => {
        const span = document.createElement('span');
        span.className = ch === ' ' ? 'char char--space' : 'char';
        span.style.setProperty('--char-i', charIndex++);
        span.textContent = ch;
        frag.appendChild(span);
      });
      node.replaceWith(frag);
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      Array.from(node.childNodes).forEach(wrapText);
    }
  };
  Array.from(wrap.childNodes).forEach(wrapText);
  title.innerHTML = '';
  title.append(...wrap.childNodes);
  // 1フレーム遅らせて文字フェードを起動
  requestAnimationFrame(() => title.classList.add('is-in'));
};

// ----------------------- Magnetic hover (PC pointer 限定) -----------------------
const enableMagnetic = () => {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const targets = document.querySelectorAll('.btn--gold, .btn--lg');
  const STRENGTH = 0.18;
  const MAX = 6; // px

  targets.forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const rect = el.getBoundingClientRect();
      const dx = (e.clientX - rect.left - rect.width / 2) * STRENGTH;
      const dy = (e.clientY - rect.top - rect.height / 2) * STRENGTH;
      el.style.setProperty('--mag-x', `${Math.max(-MAX, Math.min(MAX, dx))}px`);
      el.style.setProperty('--mag-y', `${Math.max(-MAX, Math.min(MAX, dy))}px`);
    });
    el.addEventListener('pointerleave', () => {
      el.style.setProperty('--mag-x', '0px');
      el.style.setProperty('--mag-y', '0px');
    });
  });
};

// ----------------------- Lenis 滑らかスクロール -----------------------
const enableLenis = () => {
  if (typeof window.Lenis !== 'function') return;
  const lenis = new window.Lenis({
    duration: 1.1,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    smoothTouch: false,
  });
  const raf = (time) => {
    lenis.raf(time);
    requestAnimationFrame(raf);
  };
  requestAnimationFrame(raf);
};

// ----------------------- bootstrap -----------------------
const start = () => {
  if (reduce) return; // 全モーション無効
  splitHeroTitle();
  enableMagnetic();
  enableLenis();
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', start);
} else {
  start();
}
