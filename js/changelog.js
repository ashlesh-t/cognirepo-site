/* ── Changelog: filter buttons ── */
const filterBar = document.getElementById('clFilterBar');
if (filterBar) {
  filterBar.addEventListener('click', (e) => {
    const btn = e.target.closest('.cl-filter');
    if (!btn) return;
    filterBar.querySelectorAll('.cl-filter').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    document.querySelectorAll('.cl-entry').forEach(entry => {
      if (filter === 'all') {
        entry.style.display = '';
      } else {
        entry.style.display = entry.dataset.semver === filter ? '' : 'none';
      }
    });
  });
}

/* ── TOC active link highlight on scroll ── */
const entries = document.querySelectorAll('.cl-entry[id]');
const tocLinks = document.querySelectorAll('.cl-toc-link');

const tocObserver = new IntersectionObserver(
  (obs) => {
    obs.forEach(entry => {
      if (entry.isIntersecting) {
        tocLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
        });
      }
    });
  },
  { rootMargin: '-10% 0px -70% 0px' }
);
entries.forEach(e => tocObserver.observe(e));

/* ── Keyboard shortcut: press F to toggle filter ── */
document.addEventListener('keydown', (e) => {
  if (e.key === 'f' && !e.ctrlKey && !e.metaKey && document.activeElement.tagName !== 'INPUT') {
    const filters = ['all', 'major', 'minor', 'patch'];
    const active = filterBar?.querySelector('.cl-filter.active');
    if (!active) return;
    const idx = filters.indexOf(active.dataset.filter);
    const next = filters[(idx + 1) % filters.length];
    filterBar.querySelector(`[data-filter="${next}"]`)?.click();
  }
});
