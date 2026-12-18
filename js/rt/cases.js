// Case-study directory on /work/: industry chips, 9-per-page paging, and the site's reveal motion.
// Every card is in the HTML, so the page works without JS; this only filters and pages.
import { M, reduced, gsapReady } from './motion.js';

const ROWS = 3; // rows of cards per page

export function initCaseDir(root = document.querySelector('[data-case-dir]')) {
  if (!root) return () => {};
  const chips = [...root.querySelectorAll('.cs-chips [data-f]')];
  const cards = [...root.querySelectorAll('[data-grid] .cs-card')];
  const count = root.querySelector('[data-count]');
  const pager = root.querySelector('[data-pager]');
  const animate = gsapReady() && !reduced();
  const g = window.gsap;
  const label = Object.fromEntries(chips.map(c => [c.dataset.f, c.firstChild.textContent.trim()]));

  const params = new URLSearchParams(location.search);
  let sector = label[params.get('sector')] ? params.get('sector') : 'all';
  let page = Math.max(1, parseInt(params.get('page'), 10) || 1);
  let busy = false;

  const matches = () => cards.filter(c => sector === 'all' || c.dataset.sector === sector);

  // Pages hold whole rows only: cards that would leave a half-empty row move to the next page
  const grid = root.querySelector('[data-grid]');
  const cols = () => Math.max(1, getComputedStyle(grid).gridTemplateColumns.split(' ').filter(Boolean).length);
  function chunk(list) {
    const c = cols(), per = c === 1 ? 6 : c * ROWS, out = [];
    for (let i = 0; i < list.length;) {
      const rem = list.length - i;
      const take = rem >= per ? per : rem >= c ? Math.floor(rem / c) * c : rem;
      out.push(list.slice(i, i + take));
      i += take;
    }
    return out.length ? out : [[]];
  }

  function paint() {
    const list = matches();
    const chunks = chunk(list);
    const pages = chunks.length;
    page = Math.min(page, pages);
    const shown = chunks[page - 1];
    const from = chunks.slice(0, page - 1).reduce((n, p) => n + p.length, 0);
    cards.forEach(c => { c.hidden = !shown.includes(c); });
    chips.forEach(c => c.setAttribute('aria-pressed', String(c.dataset.f === sector)));
    const where = sector === 'all' ? '' : ` in ${label[sector]}`;
    count.textContent = pages > 1
      ? `Showing ${from + 1}–${from + shown.length} of ${list.length} case studies${where}`
      : `Showing ${list.length} case ${list.length === 1 ? 'study' : 'studies'}${where}`;
    renderPager(pages);
    const q = new URLSearchParams(location.search);
    sector === 'all' ? q.delete('sector') : q.set('sector', sector);
    page === 1 ? q.delete('page') : q.set('page', page);
    const qs = q.toString();
    history.replaceState(null, '', location.pathname + (qs ? `?${qs}` : '') + location.hash);
    return shown;
  }

  function renderPager(pages) {
    pager.hidden = pages < 2;
    if (pages < 2) { pager.replaceChildren(); return; }
    const btn = (text, to, attrs = {}) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = text;
      b.dataset.page = to;
      Object.entries(attrs).forEach(([k, v]) => b.setAttribute(k, v));
      return b;
    };
    const items = [btn('←', page - 1, { 'aria-label': 'Previous page' })];
    if (page === 1) items[0].disabled = true;
    for (let i = 1; i <= pages; i++) items.push(btn(String(i), i, i === page ? { 'aria-current': 'page', 'aria-label': `Page ${i}` } : { 'aria-label': `Page ${i}` }));
    const next = btn('→', page + 1, { 'aria-label': 'Next page' });
    if (page === pages) next.disabled = true;
    items.push(next);
    pager.replaceChildren(...items);
  }

  // Swap the visible set: old cards drop out, new ones rise in with the site's stagger
  async function change(update, scroll) {
    if (busy) return; // only while the old set is leaving (~.4s); arrivals can be interrupted
    busy = true;
    const before = cards.filter(c => !c.hidden);
    if (animate) {
      g.killTweensOf(cards);
      await g.to(before, { opacity: 0, y: -14, duration: .26, ease: 'power2.in', stagger: .015, overwrite: true });
    }
    update();
    const shown = paint();
    busy = false;
    if (scroll) {
      const y = root.getBoundingClientRect().top + scrollY - (parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 84) + 1;
      if (scrollY > y) window.rtLenis ? window.rtLenis.scrollTo(y, { immediate: !animate }) : scrollTo(0, y);
    }
    window.ScrollTrigger?.refresh();
    if (animate) {
      g.set(before, { clearProps: 'opacity,transform' });
      g.fromTo(shown, { opacity: 0, y: 46 }, { opacity: 1, y: 0, duration: .9, ease: M.ease, stagger: .06, clearProps: 'opacity,transform' });
    }
  }

  const onChip = e => {
    const b = e.target.closest('[data-f]');
    if (!b || b.dataset.f === sector) return;
    change(() => { sector = b.dataset.f; page = 1; }, false);
  };
  const onPage = e => {
    const b = e.target.closest('[data-page]');
    if (!b || b.disabled || +b.dataset.page === page) return;
    change(() => { page = +b.dataset.page; }, true);
  };
  root.querySelector('.cs-chips').addEventListener('click', onChip);
  pager.addEventListener('click', onPage);

  const first = paint();

  // Column count changes with width: re-page, keeping the first visible card on screen
  let lastCols = cols(), rt;
  const onResize = () => {
    clearTimeout(rt);
    rt = setTimeout(() => {
      if (cols() === lastCols) return;
      lastCols = cols();
      const anchor = cards.find(c => !c.hidden);
      const chunks = chunk(matches());
      page = Math.max(1, chunks.findIndex(p => p.includes(anchor)) + 1);
      paint();
      window.ScrollTrigger?.refresh();
    }, 150);
  };
  addEventListener('resize', onResize);

  // First reveal: chips, count and the opening cards stagger up as the section enters
  if (animate) {
    const st = g.timeline({ scrollTrigger: { trigger: root, start: 'top 78%', once: true } });
    st.from(chips, { y: 24, opacity: 0, duration: .8, ease: M.ease, stagger: .035, clearProps: 'opacity,transform' })
      .from(count, { opacity: 0, duration: .6, clearProps: 'opacity' }, '-=.5')
      .from(first, { y: 60, opacity: 0, duration: 1.1, ease: M.ease, stagger: .07, clearProps: 'opacity,transform' }, '-=.55');
  }

  return () => {
    root.querySelector('.cs-chips').removeEventListener('click', onChip);
    pager.removeEventListener('click', onPage);
    removeEventListener('resize', onResize);
  };
}
