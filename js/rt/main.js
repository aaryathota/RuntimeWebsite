// Runtime Solutions — site entry (vanilla JS + GSAP/ScrollTrigger)
import { loadComponents } from '../component-loader.js';
import { initCards } from '../filters.js';
import { initForms } from '../form-validation.js';
import { M, reduced, gsapReady, revealLines, splitChars, splitLines } from './motion.js';

const html = document.documentElement;
html.classList.add('js');

await loadComponents();
await injectReviews();
initForms();
document.addEventListener('error', e => {
  const t = e.target;
  if (t && t.matches && t.matches('.portfolio-card__screenshot')) { t.parentElement.classList.add('no-shot'); t.remove(); }
}, true);
initCards().then(() => window.ScrollTrigger?.refresh());
document.querySelectorAll('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });
markCurrentNav();
initDropdowns();
initMenu();
initHeader();
initTransitions();
initFaq();

try { await Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 1500))]); } catch (e) {}

if (gsapReady()) {
  const { gsap, ScrollTrigger } = window;
  gsap.registerPlugin(ScrollTrigger);
  gsap.config({ nullTargetWarn: false });
  if (!reduced()) {
    initPageHero();
    initReveals();
    initCountUp();
    initMagnetic();
    initTilt();
    initFooterWord();
    initGrade();
    initSteps();
    initTileLight();
    initSmoothScroll();
    if (!document.body.classList.contains('home')) initFlow();
  } else {
    document.querySelectorAll('[data-reveal]').forEach(el => el.classList.add('is-in'));
  }
} else {
  document.querySelectorAll('[data-reveal]').forEach(el => el.classList.add('is-in'));
}
if (document.querySelector('[data-case-dir]')) {
  try { (await import('./cases.js')).initCaseDir(); } catch (e) { console.error(e); }
}
html.classList.add('is-ready');
window.dispatchEvent(new CustomEvent('rt:ready'));
jumpToHash();

/* Links like /contact/#enquiry land on the form itself. Components load after the browser's own
   anchor jump, so the jump is redone once the page is built, below the fixed header. */
function jumpToHash() {
  if (location.hash.length < 2) return;
  let t;
  try { t = document.getElementById(decodeURIComponent(location.hash.slice(1))); } catch (e) { return; }
  if (!t) return;
  requestAnimationFrame(() => {
    const y = Math.max(0, t.getBoundingClientRect().top + scrollY - (document.querySelector('.hd')?.offsetHeight || 0));
    if (window.rtLenis) window.rtLenis.scrollTo(y, { immediate: true, force: true });
    else scrollTo(0, y);
  });
}

/* -------------------------------------------------------------------------- */

function markCurrentNav() {
  const path = location.pathname.replace(/index\.html$/, '');
  document.querySelectorAll('.hd__dd a, .mn a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === path) a.setAttribute('aria-current', 'page');
  });
}

function initDropdowns() {
  const items = [...document.querySelectorAll('.hd [data-dd]')];
  if (!items.length) return;
  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
  let timer;
  const close = (except) => items.forEach(it => { if (it !== except) { it.classList.remove('is-open'); it.querySelector('.hd__link').setAttribute('aria-expanded', 'false'); } });
  const open = it => { close(it); it.classList.add('is-open'); it.querySelector('.hd__link').setAttribute('aria-expanded', 'true'); };
  items.forEach(it => {
    const btn = it.querySelector('.hd__link');
    btn.addEventListener('click', () => it.classList.contains('is-open') ? close() : open(it));
    if (fine) {
      it.addEventListener('pointerenter', () => { clearTimeout(timer); open(it); });
      it.addEventListener('pointerleave', () => { timer = setTimeout(() => close(), 180); });
    }
    it.addEventListener('focusout', e => { if (!it.contains(e.relatedTarget)) { it.classList.remove('is-open'); btn.setAttribute('aria-expanded', 'false'); } });
  });
  addEventListener('keydown', e => { if (e.key === 'Escape') { const o = items.find(i => i.classList.contains('is-open')); close(); o?.querySelector('.hd__link').focus(); } });
  document.addEventListener('click', e => { if (!e.target.closest('.hd [data-dd]')) close(); });
}

function initHeader() {
  const hd = document.querySelector('[data-hd]');
  if (!hd) return;
  // light or dark type at the top of the page, from the first surface under the header
  const first = document.querySelector('main > section');
  if (first && /\bs-(ink|teal|walnut|lime)\b/.test(first.className)) hd.classList.add('hd--dark');
  let last = scrollY;
  const onScroll = () => {
    const y = scrollY;
    hd.classList.toggle('is-scrolled', y > 40);
    if (!html.classList.contains('menu-open') && !hd.querySelector('.is-open')) hd.classList.toggle('is-hidden', y > last && y > 240);
    last = y;
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

function initMenu() {
  const btn = document.querySelector('[data-menu-toggle]');
  const mn = document.querySelector('[data-mn]');
  if (!btn || !mn) return;
  const label = btn.querySelector('[data-menu-label]');
  const items = [...mn.querySelectorAll('[data-mn-item]')];
  mn.querySelectorAll('.mn__primary .w').forEach(w => splitChars(w));
  let open = false, tl = null;
  const focusables = () => [...mn.querySelectorAll('a,button')];

  const setOpen = state => {
    open = state;
    btn.setAttribute('aria-expanded', String(state));
    label.textContent = state ? 'Close' : 'Menu';
    html.classList.toggle('menu-open', state);
    const g = window.gsap;
    if (state) {
      mn.hidden = false;
      document.body.style.overflow = 'hidden';
      if (g && !reduced()) {
        tl?.kill();
        tl = g.timeline();
        tl.set(mn, { visibility: 'visible', clipPath: 'polygon(0% 0%,100% 0%,100% 0%,0% 0%)' })
          .to(mn, { clipPath: 'polygon(0% 0%,100% 0%,100% 100%,0% 100%)', duration: 1, ease: M.easeIO })
          .fromTo(items, { y: 70, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: M.ease, stagger: .05 }, '-=.45');
      } else {
        mn.style.visibility = 'visible';
        mn.style.clipPath = 'none';
      }
      setTimeout(() => focusables()[0]?.focus(), 350);
    } else {
      document.body.style.overflow = '';
      const done = () => { mn.hidden = true; mn.style.visibility = 'hidden'; };
      if (g && !reduced()) {
        tl?.kill();
        tl = g.timeline({ onComplete: done });
        tl.to(items, { y: -40, opacity: 0, duration: .45, ease: 'power2.in', stagger: .02 })
          .to(mn, { clipPath: 'polygon(0% 100%,100% 100%,100% 100%,0% 100%)', duration: .8, ease: M.easeIO }, '-=.2');
      } else done();
      btn.focus();
    }
  };
  btn.addEventListener('click', () => setOpen(!open));
  addEventListener('keydown', e => {
    if (!open) return;
    if (e.key === 'Escape') setOpen(false);
    if (e.key === 'Tab') {
      const f = [btn, ...focusables()];
      const i = f.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
    }
  });
  // char-roll hover on big links
  mn.querySelectorAll('.mn__primary a').forEach(a => {
    const chars = [...a.querySelectorAll('.ch')];
    a.addEventListener('mouseenter', () => {
      if (!window.gsap || reduced()) return;
      window.gsap.fromTo(chars, { yPercent: 0 }, { yPercent: -100, duration: .28, ease: 'power2.in', stagger: .018, onComplete() {
        window.gsap.fromTo(chars, { yPercent: 100 }, { yPercent: 0, duration: .4, ease: M.ease, stagger: .018 });
      } });
    });
  });
}

/* Page transitions: lime curtain wipes up on leave, away on arrive */
function initTransitions() {
  const curtain = document.querySelector('.curtain');
  if (!curtain) return;
  const g = window.gsap;
  if (html.classList.contains('pt-cover')) {
    if (g && !reduced()) {
      g.set(curtain, { clipPath: 'inset(0% 0% 0% 0%)' });
      html.classList.remove('pt-cover');
      g.to(curtain, { clipPath: 'inset(0% 0% 100% 0%)', duration: .9, ease: M.easeIO, delay: .1 });
    } else html.classList.remove('pt-cover');
  }
  if (reduced() || !g) return;
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    if (a.target === '_blank' || a.hasAttribute('download')) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || url.hash && url.pathname === location.pathname) return;
    e.preventDefault();
    try { sessionStorage.setItem('rt-pt', '1'); } catch (err) {}
    g.fromTo(curtain, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: .65, ease: M.easeIO, onComplete: () => { location.href = url.href; } });
  });
  addEventListener('pageshow', e => { if (e.persisted) g.set(curtain, { clipPath: 'inset(100% 0% 0% 0%)' }); });
}

/* Smooth open/close for <details class="faq"> */
function initFaq() {
  document.querySelectorAll('details.faq').forEach(d => {
    const s = d.querySelector('summary');
    s.addEventListener('click', e => {
      if (reduced() || !window.gsap) return;
      e.preventDefault();
      const body = [...d.children].filter(c => c !== s);
      if (d.open) {
        window.gsap.to(body, { height: 0, opacity: 0, duration: .45, ease: 'power3.inOut', onComplete() { d.open = false; window.gsap.set(body, { clearProps: 'all' }); } });
      } else {
        d.open = true;
        window.gsap.from(body, { height: 0, opacity: 0, duration: .6, ease: M.ease, clearProps: 'all' });
      }
    });
  });
}

/* Inner page hero: title lines rise, subject drops in, foot follows */
function initPageHero() {
  const ph = document.querySelector('.ph');
  if (!ph) return;
  const { gsap } = window;
  const title = ph.querySelector('.ph__title');
  const subj = ph.querySelector('.ph__subject');
  const lines = splitLines(title);
  const tl = gsap.timeline({ delay: html.classList.contains('was-covered') ? .5 : .15 });
  tl.from(ph.querySelector('.ph__crumb'), { y: 20, opacity: 0, duration: M.dur.m, ease: M.ease })
    .from(lines, { yPercent: 115, rotate: 3, duration: M.dur.xl, ease: M.ease, stagger: M.stagger.line }, '<.05');
  if (subj) {
    tl.from(subj, { clipPath: 'inset(100% 0% 0% 0% round 30px)', yPercent: 20, rotate: -10, scale: .85, duration: M.dur.xl, ease: M.ease }, '<.25');
    gsap.to(subj, { yPercent: -18, rotate: 7, ease: 'none', scrollTrigger: { trigger: ph, start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to(subj.querySelector('img'), { scale: 1.25, ease: 'none', scrollTrigger: { trigger: ph, start: 'top top', end: 'bottom top', scrub: true } });
  }
  tl.from(ph.querySelectorAll('.ph__foot > *'), { y: 40, opacity: 0, duration: M.dur.l, ease: M.ease, stagger: M.stagger.item }, '<.3');
  gsap.to(title, { yPercent: 12, ease: 'none', scrollTrigger: { trigger: ph, start: 'top top', end: 'bottom top', scrub: true } });
}

/* Scroll reveals across all pages */
function initReveals() {
  const { gsap, ScrollTrigger } = window;
  // headings: masked line reveal
  document.querySelectorAll('main h2, [data-split]').forEach(h => {
    if (h.closest('.ph, [data-no-split]') || h.closest('.hero')) return;
    revealLines(h);
  });
  // row lists: stagger
  document.querySelectorAll('.grid, .steps, .ticks, .facts, .stack, .cases, .timeline, .kv, .creds').forEach(list => {
    const kids = [...list.children].filter(k => !k.matches('template'));
    if (!kids.length) return;
    gsap.from(kids, { y: 28, opacity: 0, duration: M.dur.l, ease: M.ease, stagger: M.stagger.item, scrollTrigger: { trigger: list, start: 'top 85%', once: true } });
  });
  document.querySelectorAll('.faq').forEach((f, i) => {
    gsap.from(f, { y: 30, opacity: 0, duration: M.dur.m, ease: M.ease, scrollTrigger: { trigger: f, start: 'top 92%', once: true } });
  });
  document.querySelectorAll('.split .art, .section > .container > .art').forEach(a => {
    gsap.from(a, { clipPath: 'inset(18% 10% 18% 10% round 40px)', duration: M.dur.xl, ease: M.ease, scrollTrigger: { trigger: a, start: 'top 85%', once: true } });
  });
  document.querySelectorAll('.sec-head p, .sec-head .lead, .section > .container > p, .split p, .split .actions, .cta__btn').forEach(p => {
    gsap.from(p, { y: 30, opacity: 0, duration: M.dur.l, ease: M.ease, scrollTrigger: { trigger: p, start: 'top 90%', once: true } });
  });
  document.querySelectorAll('[data-reveal]').forEach(el => {
    ScrollTrigger.create({ trigger: el, start: 'top 88%', once: true, onEnter: () => el.classList.add('is-in') });
  });
  document.querySelectorAll('[data-parallax]').forEach(el => {
    const amt = parseFloat(el.dataset.parallax) || 12;
    gsap.fromTo(el, { yPercent: -amt }, { yPercent: amt, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  // portfolio cards rendered async
  const pg = document.querySelectorAll('.portfolio-grid');
  pg.forEach(g => {
    const mo = new MutationObserver(() => {
      const cards = g.querySelectorAll('.portfolio-card:not(.is-anim)');
      if (!cards.length) return;
      cards.forEach(c => c.classList.add('is-anim'));
      gsap.from(cards, { y: 60, opacity: 0, duration: M.dur.l, ease: M.ease, stagger: .06, scrollTrigger: { trigger: g, start: 'top 85%', once: true } });
      ScrollTrigger.refresh();
    });
    mo.observe(g, { childList: true });
  });
}

/* Magnetic pull for CTAs */
function initMagnetic() {
  if (!matchMedia('(hover:hover) and (pointer:fine)').matches) return;
  const { gsap } = window;
  document.querySelectorAll('[data-magnetic], .btn--accent, .btn--primary, .hd__menu').forEach(el => {
    const xTo = gsap.quickTo(el, 'x', { duration: .6, ease: 'elastic.out(1,.4)' });
    const yTo = gsap.quickTo(el, 'y', { duration: .6, ease: 'elastic.out(1,.4)' });
    const k = el.hasAttribute('data-magnetic') ? .35 : .2;
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - r.left - r.width / 2) * k);
      yTo((e.clientY - r.top - r.height / 2) * k);
    });
    el.addEventListener('pointerleave', () => { xTo(0); yTo(0); });
  });
}

/* Subject tilt — the physical "object" feel */
function initTilt() {
  if (!matchMedia('(hover:hover) and (pointer:fine)').matches) return;
  const { gsap } = window;
  document.querySelectorAll('[data-tilt]').forEach(el => {
    const host = el.closest('section') || document.body;
    const rx = gsap.quickTo(el, 'rotationX', { duration: 1, ease: 'power3.out' });
    const ry = gsap.quickTo(el, 'rotationY', { duration: 1, ease: 'power3.out' });
    gsap.set(el, { transformPerspective: 900 });
    host.addEventListener('pointermove', e => {
      const nx = e.clientX / innerWidth - .5, ny = e.clientY / innerHeight - .5;
      ry(nx * 14); rx(-ny * 10);
    });
    host.addEventListener('pointerleave', () => { rx(0); ry(0); });
  });
}

function initFooterWord() {
  const w = document.querySelector('[data-ft-word]');
  if (!w) return;
  const { gsap } = window;
  const chars = splitChars(w);
  gsap.from(chars, { yPercent: 100, duration: M.dur.xl, ease: M.ease, stagger: .05, scrollTrigger: { trigger: w, start: 'top 98%', once: true } });
}

/* Reviews (homepage + service/insight pages) */
async function injectReviews() {
  const path = location.pathname.replace(/index\.html$/, '');
  const want = path.startsWith('/services') || path.startsWith('/insights') || path.startsWith('/company/reviews');
  const mount = document.querySelector('[data-reviews-mount]');
  if (!mount && !want) return;
  let target = mount;
  if (!target) {
    target = document.createElement('div');
    const anchor = document.querySelector('[data-component="contact-cta"], [data-component="footer"]');
    if (!anchor) return;
    anchor.before(target);
  }
  target.dataset.component = 'reviews';
  delete target.dataset.componentLoaded;
  await loadComponents(target);
  const track = target.querySelector('[data-rv-track]');
  target.querySelectorAll('[data-rv]').forEach(b => b.addEventListener('click', () => {
    const card = track.querySelector('.rv__card');
    track.scrollBy({ left: (card.offsetWidth + 24) * Number(b.dataset.rv), behavior: reduced() ? 'auto' : 'smooth' });
  }));
  // drag to scroll
  let down = false, sx = 0, sl = 0;
  track.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; down = true; sx = e.clientX; sl = track.scrollLeft; track.style.scrollSnapType = 'none'; });
  addEventListener('pointerup', () => { if (!down) return; down = false; track.style.scrollSnapType = ''; });
  track.addEventListener('pointermove', e => { if (down) track.scrollLeft = sl - (e.clientX - sx); });
}

/* -------------------------------------------------------------------------- */
/* Premium layer — shared by every page family so each family stays consistent */

/* Page hero subject: brand duotone + grain, and on scroll the card straightens
   and grows as the giant title drifts away */
function initGrade() {
  const ph = document.querySelector('.ph');
  const subj = ph?.querySelector('.ph__subject');
  if (!subj) return;
  const { gsap } = window;
  subj.insertAdjacentHTML('beforeend', '<span class="ph__tone" aria-hidden="true"></span><span class="ph__grain" aria-hidden="true"></span>');
  const tone = subj.querySelector('.ph__tone');
  gsap.fromTo(tone, { opacity: .15 }, { opacity: .75, ease: 'none', scrollTrigger: { trigger: ph, start: 'top top', end: 'bottom top', scrub: true } });
  const title = ph.querySelector('.ph__title');
  if (title) gsap.to(title, { opacity: .25, ease: 'none', scrollTrigger: { trigger: ph, start: '20% top', end: 'bottom top', scrub: true } });
}

/* Process steps: a lime progress rail fills as the list scrolls through, lighting each step in turn */
function initSteps() {
  const { gsap, ScrollTrigger } = window;
  document.querySelectorAll('ol.steps').forEach(list => {
    const items = [...list.children];
    if (items.length < 2) return;
    list.classList.add('has-rail');
    const rail = document.createElement('i');
    rail.className = 'steps__rail';
    rail.setAttribute('aria-hidden', 'true');
    list.prepend(rail);
    // a row of steps lights left to right with the rail; a stacked list (phones) lights as each step arrives
    const light = p => items.forEach((li, i) => li.classList.toggle('is-lit', p >= i / items.length + .02));
    gsap.fromTo(rail, { '--p': 0 }, { '--p': 1, ease: 'none', scrollTrigger: { trigger: list, start: 'top 75%', end: 'bottom 40%', scrub: .4, onUpdate: self => light(self.progress), onLeave: () => light(1) } });
    light(0);
  });
}

/* Tiles and boxes: a soft light follows the pointer */
function initTileLight() {
  if (!matchMedia('(hover:hover) and (pointer:fine)').matches) return;
  document.querySelectorAll('.tile, .box, .portfolio-grid').forEach(el => {
    el.addEventListener('pointermove', e => {
      const t = e.target.closest('.tile, .box, .portfolio-card__link') || el;
      const r = t.getBoundingClientRect();
      t.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      t.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });
}

/* Cursor: a small ring that trails the pointer and grows over interactive things */
function initCursor() {
  if (!matchMedia('(hover:hover) and (pointer:fine)').matches) return;
  if (!document.body.classList.contains('home') && !/^\/(work|portfolio)\//.test(location.pathname)) return;
  const { gsap } = window;
  const c = document.createElement('div');
  c.className = 'cur';
  c.setAttribute('aria-hidden', 'true');
  c.innerHTML = '<span class="cur__label"></span>';
  document.body.append(c);
  const label = c.firstChild;
  const x = gsap.quickTo(c, 'x', { duration: .45, ease: 'power3.out' });
  const y = gsap.quickTo(c, 'y', { duration: .45, ease: 'power3.out' });
  addEventListener('pointermove', e => { x(e.clientX); y(e.clientY); c.classList.add('is-on'); }, { passive: true });
  document.addEventListener('pointerleave', () => c.classList.remove('is-on'));
  document.addEventListener('pointerover', e => {
    const card = e.target.closest('.portfolio-card__link, .pr__card, .cs__sheet, .cs-card');
    const link = e.target.closest('a, button, summary, [role="button"], input, select, textarea, label');
    c.classList.toggle('is-view', !!card);
    c.classList.toggle('is-link', !card && !!link);
    label.textContent = card ? 'View' : '';
  });
  addEventListener('pointerdown', () => c.classList.add('is-down'));
  addEventListener('pointerup', () => c.classList.remove('is-down'));
}

/* Section flow (same as the homepage): each section rises over the previous one with
   rounded shoulders while the one underneath drifts down and darkens */
function initFlow() {
  const { gsap, ScrollTrigger } = window;
  const secs = [...document.querySelectorAll('main > section')];
  const mobile = innerWidth < 861;
  const rad = mobile ? 18 : 32;
  const bgOf = el => getComputedStyle(el).backgroundColor;
  for (let i = 1; i < secs.length; i++) {
    const prev = secs[i - 1], next = secs[i];
    if (bgOf(prev) === bgOf(next)) continue;
    const shade = document.createElement('i');
    shade.className = 'flow-shade';
    shade.setAttribute('aria-hidden', 'true');
    prev.append(shade);
    next.classList.add('flow-next');
    const kids = [...prev.children].filter(k => k !== shade);
    const cfg = { trigger: next, start: 'top bottom', end: 'top top', scrub: true, invalidateOnRefresh: true };
    gsap.fromTo(kids, { y: 0 }, { y: () => innerHeight * (mobile ? .04 : .07), ease: 'none', immediateRender: false, scrollTrigger: cfg });
    gsap.fromTo(shade, { opacity: 0 }, { opacity: .28, ease: 'none', immediateRender: false, scrollTrigger: cfg });
    ScrollTrigger.create({
      trigger: next, start: 'top bottom', end: 'top 35%',
      onUpdate(self) {
        const q = 1 - self.progress;
        if (self.progress >= 1) { next.style.clipPath = ''; return; }
        document.body.style.backgroundColor = bgOf(prev);
        next.style.clipPath = `inset(0 ${q * 1.2}% 0 ${q * 1.2}% round ${q * rad}px ${q * rad}px 0 0)`;
      },
      onLeave() { next.style.clipPath = ''; },
      onLeaveBack() { next.style.clipPath = ''; }
    });
  }
}

/* Smooth wheel scrolling with Lenis (desktop pointers only; touch stays native and loads nothing).
   Lenis rides on native scroll, so sticky, pinning, anchors and find-in-page keep working.
   One driver: GSAP's ticker advances Lenis, and Lenis tells ScrollTrigger on every scroll. */
async function initSmoothScroll() {
  if (!matchMedia('(hover:hover) and (pointer:fine)').matches) return;
  let Lenis;
  try { ({ default: Lenis } = await import('../vendor/lenis.mjs')); } catch (e) { return; }
  const { gsap, ScrollTrigger } = window;
  const lenis = new Lenis({ autoRaf: false, lerp: .12, allowNestedScroll: true, stopInertiaOnNavigate: true });
  lenis.on('scroll', ScrollTrigger.update);
  // prioritised: Lenis moves the page before any tween writes styles, so each frame lays out once
  gsap.ticker.add(time => lenis.raf(time * 1000), false, true);
  gsap.ticker.lagSmoothing(0);
  // the full-screen menu locks the page: pause Lenis while it is open
  let menuOpen = false;
  new MutationObserver(() => {
    const now = html.classList.contains('menu-open');
    if (now === menuOpen) return; // ignore Lenis's own class changes on <html>
    menuOpen = now;
    now ? lenis.stop() : lenis.start();
  }).observe(html, { attributes: true, attributeFilter: ['class'] });
  addEventListener('popstate', () => lenis.reset?.());
  window.rtLenis = lenis;
}

/* Count-up on key figures, adapted from React Bits CountUp (MIT + Commons Clause).
   The real figure stays in the HTML for no-JS, reduced motion and screen readers; only plain
   numbers count (years like 2010, "<1s" and "24/7" are left as written). */
function initCountUp() {
  const { gsap } = window;
  document.querySelectorAll('.facts b').forEach(b => {
    const node = b.firstChild;
    if (!node || node.nodeType !== 3) return;
    const text = node.textContent.trim();
    const m = text.match(/^(\$?)(\d[\d,]*(?:\.\d+)?)([%M+]?)$/);
    if (!m || (/^(19|20)\d\d$/.test(text))) return;
    const [, pre, num, suf] = m;
    const end = parseFloat(num.replace(/,/g, ''));
    const dec = (num.split('.')[1] || '').length;
    const nf = new Intl.NumberFormat('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec, useGrouping: num.includes(',') });
    const fmt = v => pre + nf.format(v) + suf;
    const live = document.createElement('span');
    live.setAttribute('aria-hidden', 'true');
    live.textContent = fmt(0);
    const sr = document.createElement('span');
    sr.className = 'sr-only';
    sr.textContent = text;
    node.replaceWith(sr, live);
    const o = { v: 0 };
    gsap.to(o, {
      v: end, duration: Math.min(2.2, 1.2 + Math.log10(end + 1) * .25), ease: 'power3.out',
      onUpdate: () => { live.textContent = fmt(dec ? o.v : Math.round(o.v)); },
      scrollTrigger: { trigger: b, start: 'top 88%', once: true }
    });
  });
}
