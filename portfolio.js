(() => {
  const items = (window.KodtrendPortfolio || []).slice().sort((a,b) => b.date.localeCompare(a.date));
  const homeGrid = document.getElementById('home-portfolio-grid');
  if (homeGrid) homeGrid.innerHTML = items.slice(0,3).map(window.KodtrendPortfolioCard).join('');
  const gallery = document.getElementById('portfolio-gallery');
  if (gallery) {
    const render = (filter) => {
      const visible = filter === 'all' ? items : items.filter(item => item.filter === filter);
      gallery.innerHTML = visible.map(window.KodtrendPortfolioCard).join('');
      gallery.setAttribute('aria-label', visible.length + ' referans çalışması');
    };
    render('all');
    document.querySelectorAll('[data-portfolio-filter]').forEach(button => {
      button.addEventListener('click', () => {
        document.querySelectorAll('[data-portfolio-filter]').forEach(other => {
          other.classList.toggle('is-active', other === button);
          other.setAttribute('aria-pressed', other === button ? 'true' : 'false');
        });
        render(button.dataset.portfolioFilter);
      });
    });
  }
})();