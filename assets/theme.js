// Apply a saved preference before the first paint. Storage can be unavailable.
(() => {
  let saved;
  try { saved = localStorage.getItem('mk-portfolio-theme'); } catch (_) {}
  const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  document.documentElement.dataset.theme = ['light', 'dark'].includes(saved) ? saved : (systemDark ? 'dark' : 'light');
})();
