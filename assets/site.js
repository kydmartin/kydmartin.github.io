(() => {
  const root = document.documentElement;
  const themeButton = document.querySelector('.theme');
  const themeColor = document.querySelector('meta[name="theme-color"]');
  let explicitTheme = false;
  try { explicitTheme = ['light', 'dark'].includes(localStorage.getItem('mk-portfolio-theme')); } catch (_) {}

  function syncTheme() {
    const dark = root.dataset.theme === 'dark';
    themeButton.setAttribute('aria-label', `Switch to ${dark ? 'light' : 'dark'} theme`);
    themeButton.title = `Switch to ${dark ? 'light' : 'dark'} theme`;
    themeColor.content = dark ? '#151c25' : '#ffffff';
  }
  syncTheme();
  themeButton.hidden = false;
  themeButton.addEventListener('click', () => {
    explicitTheme = true;
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('mk-portfolio-theme', root.dataset.theme); } catch (_) {}
    syncTheme();
  });
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (event) => {
    if (!explicitTheme) {
      root.dataset.theme = event.matches ? 'dark' : 'light';
      syncTheme();
    }
  });

  const filters = [...document.querySelectorAll('.filter')];
  const publications = [...document.querySelectorAll('.pub')];
  const count = document.getElementById('publication-count');
  document.querySelector('.filters').hidden = false;
  filters.forEach((button) => button.addEventListener('click', () => {
    filters.forEach((filter) => filter.setAttribute('aria-pressed', String(filter === button)));
    publications.forEach((publication) => {
      publication.hidden = button.dataset.filter !== 'all' && publication.dataset.type !== button.dataset.filter;
    });
    const visible = publications.filter((publication) => !publication.hidden).length;
    const label = { all: 'publications', conference: 'conference papers', journal: 'journal articles' }[button.dataset.filter];
    count.textContent = `${visible} ${label}`;
  }));
})();
