// data/projects.json をロードして Featured + Works Grid をレンダリング

const FEATURED_MOUNT = document.getElementById('featured-mount');
const WORKS_GRID = document.getElementById('works-grid');
const WORKS_COUNT = document.getElementById('works-count');

const escapeHtml = (str = '') => String(str).replace(/[&<>"']/g, (c) => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
}[c]));

const renderTechPills = (tech = []) => tech.map((t) => `<span class="pill pill--mono">${escapeHtml(t)}</span>`).join('');

const renderFeatured = (p) => {
  if (!p || !FEATURED_MOUNT) return;
  const liveLink = p.url
    ? `<a href="${escapeHtml(p.url)}" class="btn btn--gold" target="_blank" rel="noopener noreferrer">View Live <span class="btn__arrow" aria-hidden="true">↗</span></a>`
    : '';
  const githubLink = p.github
    ? `<a href="${escapeHtml(p.github)}" class="btn btn--ghost" target="_blank" rel="noopener noreferrer">View on GitHub <span class="btn__arrow" aria-hidden="true">↗</span></a>`
    : '';
  const urlText = p.url ? p.url.replace(/^https?:\/\//, '') : `${p.id}.local`;

  FEATURED_MOUNT.innerHTML = `
    <div class="featured__grid">
      <div class="reveal" style="--reveal-delay: 0ms;">
        <figure class="browser" aria-label="${escapeHtml(p.name)} preview">
          <div class="browser__bar">
            <span class="browser__dots" aria-hidden="true"><span></span><span></span><span></span></span>
            <span class="browser__url">${escapeHtml(urlText)}</span>
          </div>
          <div class="browser__body">
            <img
              src="${escapeHtml(p.screenshot)}"
              alt="${escapeHtml(p.name)} — preview"
              width="1280"
              height="800"
              loading="lazy"
              onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'ph',innerHTML:'<span>${escapeHtml(p.screenshot)}</span>'}));"
            />
          </div>
        </figure>
      </div>
      <div class="featured__body">
        <span class="eyebrow reveal" style="--reveal-delay: 60ms;">Featured Project</span>
        <h2 id="featured-title" class="featured__title reveal" style="--reveal-delay: 120ms;">${escapeHtml(p.name)}</h2>
        <p class="featured__desc reveal" style="--reveal-delay: 180ms;">${escapeHtml(p.description)}</p>
        <div class="pill-row reveal" style="--reveal-delay: 240ms;">${renderTechPills(p.tech)}</div>
        <div class="featured__ctas reveal" style="--reveal-delay: 300ms;">${liveLink}${githubLink}</div>
      </div>
    </div>
  `;
};

const renderWorks = (items = []) => {
  if (!WORKS_GRID) return;
  WORKS_GRID.innerHTML = items.map((w, i) => {
    const linkAttrs = w.url
      ? `href="${escapeHtml(w.url)}" target="_blank" rel="noopener noreferrer"`
      : 'href="#" aria-disabled="true" tabindex="-1"';
    return `
      <a class="work reveal" style="--reveal-delay: ${i * 80}ms;" ${linkAttrs} aria-labelledby="work-${escapeHtml(w.id)}">
        <div class="work__media">
          <img
            src="${escapeHtml(w.screenshot)}"
            alt="${escapeHtml(w.name)} — preview"
            width="1280"
            height="800"
            loading="lazy"
            onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'ph',innerHTML:'<span>${escapeHtml(w.screenshot)}</span>'}));"
          />
        </div>
        <div class="work__body">
          <span class="work__cat">${escapeHtml(w.category)}</span>
          <h3 class="work__title" id="work-${escapeHtml(w.id)}">${escapeHtml(w.name)}</h3>
          <p class="work__desc">${escapeHtml(w.description)}</p>
          <div class="work__foot">${renderTechPills(w.tech)}</div>
        </div>
      </a>
    `;
  }).join('');

  if (WORKS_COUNT) {
    WORKS_COUNT.textContent = String(items.length).padStart(2, '0');
  }
};

const renderError = (message) => {
  const errorHtml = `
    <div class="data-error" role="status">
      <p class="data-error__msg">${escapeHtml(message)}</p>
      <p class="data-error__hint">少し時間をおいてからリロードしてください。</p>
    </div>
  `;
  if (FEATURED_MOUNT) FEATURED_MOUNT.innerHTML = errorHtml;
  if (WORKS_GRID) WORKS_GRID.innerHTML = errorHtml;
};

const init = async () => {
  try {
    const res = await fetch('data/projects.json');
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const projects = await res.json();
    if (!Array.isArray(projects) || projects.length === 0) {
      throw new Error('projects.json が空、もしくは配列ではありません。');
    }
    const featured = projects.find((p) => p.featured) || null;
    const works = projects.filter((p) => !p.featured);
    renderFeatured(featured);
    renderWorks(works);
    document.dispatchEvent(new CustomEvent('projects:rendered'));
  } catch (err) {
    console.error('[projects] failed to load data/projects.json', err);
    renderError('プロジェクトデータの読み込みに失敗しました。');
  }
};

init();
