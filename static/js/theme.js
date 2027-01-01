(() => {
  const root = document.documentElement;
  const KEY = 'personal-site-theme';
  const safe = fn => { try { return fn(); } catch {} };
  const applyTheme = mode => { root.dataset.theme = mode; };
  applyTheme(safe(() => localStorage.getItem(KEY)) === 'dark' ? 'dark' : 'light');

  document.getElementById('themeToggle').addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    safe(() => localStorage.setItem(KEY, next));
  });

  const links = [...document.querySelectorAll('.nav-links a[href^="#"]')];
  const sections = links.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window && sections.length) {
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
    }), { rootMargin: '-30% 0px -60% 0px' });
    sections.forEach(s => io.observe(s));
  }
})();
