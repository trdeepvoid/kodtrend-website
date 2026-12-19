(() => {
  const curated = (window.KodtrendPortfolio || []).slice();
  const homeGrid = document.getElementById('home-portfolio-grid');
  const gallery = document.getElementById('portfolio-gallery');

  const render = (items) => {
    if (homeGrid) homeGrid.innerHTML = items.slice(0,3).map(window.KodtrendPortfolioCard).join('');
    if (gallery) {
      const draw = (filter) => {
        const visible = filter === 'all' ? items : items.filter(item => item.filter === filter);
        gallery.innerHTML = visible.map(window.KodtrendPortfolioCard).join('');
        gallery.setAttribute('aria-label', visible.length + ' referans çalışması');
      };
      draw('all');
      document.querySelectorAll('[data-portfolio-filter]').forEach(button => {
        button.addEventListener('click', () => {
          document.querySelectorAll('[data-portfolio-filter]').forEach(other => {
            other.classList.toggle('is-active', other === button);
            other.setAttribute('aria-pressed', other === button ? 'true' : 'false');
          });
          draw(button.dataset.portfolioFilter);
        });
      });
    }
  };

  // New image uploads are published to a generated manifest by GitHub Actions.
  fetch('portfolio-uploads.json')
    .then(response => response.ok ? response.json() : [])
    .then(uploads => {
      const uploaded = Array.isArray(uploads) ? uploads : [];
      const known = new Set(uploaded.map(item => item.id));
      render([...uploaded, ...curated.filter(item => !known.has(item.id))]);
    })
    .catch(() => render(curated));
})();