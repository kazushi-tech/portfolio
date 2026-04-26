// 初期化: reveal アニメーションの IntersectionObserver
// 動的に追加された要素 (projects.js のレンダリング後) もキャッチする

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const observeReveals = (root = document) => {
  const items = root.querySelectorAll('.reveal:not(.is-in)');

  if (reduce) {
    items.forEach((el) => el.classList.add('is-in'));
    return;
  }

  // 初回ペイント時に Hero / Header はすぐに反映
  requestAnimationFrame(() => {
    document.querySelectorAll('.hero .reveal, .header .reveal').forEach((el) => el.classList.add('is-in'));
  });

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      }
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.05 });

    items.forEach((el) => {
      if (!el.classList.contains('is-in')) io.observe(el);
    });
  } else {
    items.forEach((el) => el.classList.add('is-in'));
  }
};

// 静的要素 (Hero / About / Contact / Footer) を観測
observeReveals(document);

// projects.js が Featured / Works を生成した後に追加観測
document.addEventListener('projects:rendered', () => {
  observeReveals(document);
});

// 現在年のフッター反映
const yearEl = document.getElementById('current-year');
if (yearEl) yearEl.textContent = String(new Date().getFullYear());
