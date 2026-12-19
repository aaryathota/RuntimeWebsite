// Runtime — homepage choreography
import { M, reduced, gsapReady, splitChars, splitWords } from './motion.js';

const start = () => {
  const html = document.documentElement;
  if (!gsapReady() || reduced()) {
    html.classList.add('is-intro', 'no-motion');
    staticFallbacks();
    return;
  }
  const { gsap, ScrollTrigger } = window;
  // capture the section order before pinning wraps any of them in pin-spacers
  const flowSecs = [...document.querySelectorAll('main > section, main > [data-reviews-mount]')];
  const hero = initHero(gsap, ScrollTrigger);
  initStatement(gsap, ScrollTrigger);
  initServices(gsap);
  initIndustries(gsap, ScrollTrigger);
  initProducts(gsap, ScrollTrigger);
  initLatest(gsap);
  initCaseFile(gsap, ScrollTrigger);
  initCta(gsap);
  initFlow(gsap, ScrollTrigger, flowSecs);
  hero.play();
  addEventListener('load', () => ScrollTrigger.refresh());
};

if (document.documentElement.classList.contains('is-ready')) start();
else window.addEventListener('rt:ready', start, { once: true });

/* ------------------------------------------------------------------------ */

function fitWord(hero) {
  const word = hero.querySelector('[data-hero-word]');
  const stage = hero.querySelector('.hero__stage');
  word.style.fontSize = '100px';
  const rg = document.createRange(); rg.selectNodeContents(word);
  const w = rg.getBoundingClientRect().width;
  const avail = innerWidth * (innerWidth < 861 ? .96 : .965);
  const fs = Math.min(100 * avail / w, innerHeight * .5);
  word.style.fontSize = fs + 'px';
  const wh = fs * .8;
  const top = parseFloat(getComputedStyle(word).top);
  const subj = hero.querySelector('[data-hero-subject]');
  subj.style.top = (top + wh * (innerWidth < 861 ? .8 : .5)) + 'px';
  hero.querySelectorAll('.hero__aside').forEach(a => { a.style.top = (top + wh + innerHeight * .045) + 'px'; });
  // keep the subject clear of the foot on short screens
  const foot = hero.querySelector('.hero__foot');
  if (innerWidth < 861) {
    const sh = subj.offsetHeight, st = parseFloat(subj.style.top);
    const footTop = stage.offsetHeight - foot.offsetHeight - 22;
    if (st + sh > footTop - 16) {
      const nsw = Math.max(150, (footTop - 16 - st) / 1.22);
      stage.style.setProperty('--sw', nsw + 'px');
    }
  }
}

function initHero(gsap, ScrollTrigger) {
  const hero = document.querySelector('[data-hero]');
  const html = document.documentElement;
  const word = hero.querySelector('[data-hero-word]');
  const subj = hero.querySelector('[data-hero-subject]');
  const frames = [...hero.querySelectorAll('.hero__frame')];
  const chapter = hero.querySelector('.hero__chapter');
  const words = [...hero.querySelectorAll('.hero__words .ln > span')];
  const note = hero.querySelector('.hero__chapter-note');
  const cap = hero.querySelector('.hero__cap');
  const label = hero.querySelector('[data-hero-label]');
  const count = hero.querySelector('[data-hero-count]');
  const ins = [...hero.querySelectorAll('[data-hero-in]')];
  const hd = document.querySelectorAll('.hd__bar > *');
  const chars = splitChars(word);
  fitWord(hero);

  let seen = false;
  try { seen = sessionStorage.getItem('rt-intro') === '1'; sessionStorage.setItem('rt-intro', '1'); } catch (e) {}

  gsap.set(subj, { xPercent: -50, x: 0 });
  html.classList.add('is-intro');

  // centre offsets so letters start "behind" the subject
  const centreX = innerWidth / 2;
  const offs = chars.map(c => { const r = c.getBoundingClientRect(); return centreX - (r.left + r.width / 2); });

  const tl = gsap.timeline({ paused: true, defaults: { ease: M.ease } });
  if (!seen) {
    gsap.set(frames, { clipPath: 'inset(100% 0% 0% 0%)' });
    tl.fromTo(subj, { scale: .5, clipPath: 'inset(50% 50% 50% 50% round 30px)' }, { clipPath: 'inset(0% 0% 0% 0% round 30px)', duration: .8, ease: M.easeIO })
      .to(frames, { clipPath: 'inset(0% 0% 0% 0%)', duration: .32, ease: 'power3.out', stagger: .15 }, .3)
      .to(subj, { scale: 1, duration: 1.1, ease: 'expo.inOut' }, '>-.2');
  } else {
    tl.fromTo(subj, { scale: .7, yPercent: 12, clipPath: 'inset(50% 50% 50% 50% round 30px)' }, { scale: 1, yPercent: 0, clipPath: 'inset(0% 0% 0% 0% round 30px)', duration: 1.2, ease: 'expo.inOut' });
  }
  tl.set(subj, { clearProps: 'clipPath' })
    .fromTo(chars, { x: (i) => offs[i], opacity: 0 }, { x: 0, opacity: 1, duration: 1.5, stagger: { each: .035, from: 'center' } }, '-=.75')
    .fromTo(word, { clipPath: 'inset(0% 50% 0% 50%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3, ease: 'expo.out' }, '<')
    .from(hd, { y: -90, opacity: 0, duration: 1.1, stagger: .08, clearProps: 'transform,opacity' }, '<.35')
    .from(ins, { y: 40, opacity: 0, duration: 1.1, stagger: .08 }, '<.1')
    .from(cap, { opacity: 0, y: 10, duration: .8 }, '<.2')
    .add(() => { word.style.clipPath = ''; startCycle(); });

  // idle image cycle (wipe up, like the intro cuts)
  let k = frames.length - 1, z = frames.length, timer = null, cycling = true;
  // only the image on top (plus the one it is wiping over) is drawn; the rest of the stack is hidden,
  // so the browser is not repainting eight full images every frame while the hero scrolls
  const settle = i => frames.forEach((f, j) => { f.style.visibility = j === i ? '' : 'hidden'; });
  const show = i => {
    const f = frames[i];
    f.style.zIndex = ++z;
    f.style.visibility = '';
    gsap.fromTo(f, { clipPath: 'inset(100% 0% 0% 0%)', scale: 1.12 }, { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, duration: 1.1, ease: M.easeIO, onComplete: () => settle(i) });
    label.textContent = f.dataset.label;
    count.textContent = `${String(i + 1).padStart(2, '0')} / ${String(frames.length).padStart(2, '0')}`;
  };
  function startCycle() {
    settle(k);
    clearInterval(timer);
    timer = setInterval(() => { if (!cycling || document.hidden) return; k = (k + 1) % frames.length; show(k); }, 3200);
  }

  // pointer tilt (desktop only, disabled once scrolling starts)
  let tiltOn = true;
  if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
    gsap.set(subj, { transformPerspective: 1000 });
    const rx = gsap.quickTo(subj, 'rotationX', { duration: 1, ease: 'power3.out' });
    const ry = gsap.quickTo(subj, 'rotationY', { duration: 1, ease: 'power3.out' });
    const wx = gsap.quickTo(word, 'x', { duration: 1.4, ease: 'power3.out' });
    hero.addEventListener('pointermove', e => {
      if (!tiltOn) return;
      const nx = e.clientX / innerWidth - .5, ny = e.clientY / innerHeight - .5;
      ry(nx * 16); rx(-ny * 12); wx(-nx * 30);
    });
    hero.addEventListener('pointerleave', () => { rx(0); ry(0); wx(0); });
  }

  // showreel: fetched and decoding in idle time after the intro, so scrolling never waits on it.
  // It plays (unseen, at opacity 0) only while the hero is on screen; the scroll then just fades it in.
  const reel = hero.querySelector('.hero__reel');
  let reelLoaded = false, heroOn = true;
  const playReel = () => { if (reel && reelLoaded && heroOn && !document.hidden) reel.play().catch(() => {}); };
  const loadReel = () => {
    if (reelLoaded || !reel) return;
    reelLoaded = true;
    reel.preload = 'auto';
    reel.src = reel.dataset.src;
    reel.addEventListener('canplay', playReel, { once: true });
    reel.load();
  };
  if (reel) {
    (window.requestIdleCallback || (f => setTimeout(f, 1200)))(loadReel, { timeout: 2500 });
    document.addEventListener('visibilitychange', () => (document.hidden ? reel.pause() : playReel()));
  }

  // scroll: subject expands to fill the screen, type scatters, the practice is spelled out over the frame
  gsap.set(words, { yPercent: 115 });
  const st = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: hero, start: 'top top', end: '+=180%', pin: true, scrub: 1, anticipatePin: 1, invalidateOnRefresh: true,
      onUpdate(self) {
        const p = self.progress; tiltOn = p < .02; cycling = p < .02; subj.style.zIndex = p > .001 ? 8 : '';
        // once the showreel fully covers the card, the images underneath stop being drawn at all
        subj.classList.toggle('is-reel', p > .62 && reel && reel.readyState >= 2);
        if (p > .05) loadReel(); // in case idle time never came
      },
      onLeave() { heroOn = false; reel?.pause(); },
      onEnterBack() { heroOn = true; playReel(); }
    }
  });
  // explicit start values (immediateRender:false) so scrolling back up always restores the full word,
  // whatever state the intro had left the letters in when this timeline was built
  const tone = hero.querySelector('.hero__tone');
  const sweep = hero.querySelector('.hero__sweep');
  st.to(subj, { rotationX: 0, rotationY: 0, duration: .05 }, 0)
    .fromTo(ins, { y: 0, opacity: 1 }, { y: -40, opacity: 0, duration: .12, immediateRender: false }, 0)
    .fromTo(cap, { opacity: 1 }, { opacity: 0, duration: .1, immediateRender: false }, 0)
    .to(subj, { left: 0, top: 0, xPercent: 0, width: () => innerWidth, height: () => hero.offsetHeight, borderRadius: 0, duration: .6, ease: 'power2.inOut' }, 0)
    .to(subj, { boxShadow: 'none', duration: .06 }, 0)
    .fromTo(chars, { yPercent: 0, opacity: 1 }, { yPercent: (i) => -40 - (i % 3) * 25, opacity: 0, duration: .4, stagger: { each: .02, from: 'edges' }, immediateRender: false }, 0)
    .fromTo(word, { x: 0 }, { x: 0, duration: .01, immediateRender: false }, 0)
    .to(hero, { backgroundColor: '#0B2A30', duration: .4 }, .1)
    .to(frames, { scale: 1.12, duration: 1 }, .2) // only the visible frame paints
    .fromTo(reel, { opacity: 0 }, { opacity: 1, duration: .25, immediateRender: false }, .35)
    .fromTo(tone, { opacity: 0 }, { opacity: .6, duration: .35, immediateRender: false }, .3)
    .fromTo(sweep, { xPercent: -120 }, { xPercent: 120, duration: .5, ease: 'power2.inOut', immediateRender: false }, .4)
    .to(chapter, { opacity: 1, duration: .15 }, .5)
    .to(words, { yPercent: 0, duration: .25, stagger: .08, ease: 'power3.out' }, .55)
    .fromTo(note, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: .15, immediateRender: false }, .85)
    .to({}, { duration: .2 });

  addEventListener('resize', debounce(() => { fitWord(hero); ScrollTrigger.refresh(); }, 200));
  return tl;
}

function initStatement(gsap, ScrollTrigger) {
  const big = document.querySelector('[data-fill]');
  if (!big) return;
  const words = splitWords(big);
  const pill = big.querySelector('.stmt__pill');
  ScrollTrigger.create({
    trigger: big, start: 'top 80%', end: 'bottom 45%', scrub: true,
    onUpdate(self) {
      const n = Math.round(self.progress * words.length);
      words.forEach((w, i) => w.classList.toggle('on', i < n));
    }
  });
  if (pill) gsap.from(pill, { width: 0, duration: 1.2, ease: M.ease, scrollTrigger: { trigger: big, start: 'top 70%', once: true } });
  gsap.from('.stmt__row > *', { y: 40, opacity: 0, duration: 1, ease: M.ease, stagger: .1, scrollTrigger: { trigger: '.stmt__row', start: 'top 90%', once: true } });
}

function initServices(gsap) {
  const list = document.querySelector('.svc__list');
  if (!list) return;
  gsap.from(list.querySelectorAll('.svc__row'), { y: 60, opacity: 0, duration: 1.1, ease: M.ease, stagger: .07, scrollTrigger: { trigger: list, start: 'top 85%', once: true } });
}

function initIndustries(gsap, ScrollTrigger) {
  const sec = document.querySelector('.ind');
  const track = sec?.querySelector('[data-ind-track]');
  if (!track) return;
  const items = [...track.querySelectorAll('.ind__item')];
  const imgs = [...sec.querySelectorAll('[data-ind-circle] img')];
  const count = sec.querySelector('[data-ind-count]');
  const desc = sec.querySelector('[data-ind-desc]');
  const circle = sec.querySelector('[data-ind-circle]');
  imgs.forEach(i => { i.loading = 'eager'; });
  let active = -1;
  const setActive = i => {
    if (i === active) return;
    active = i;
    imgs.forEach((im, j) => im.classList.toggle('on', j === i));
    items.forEach((it, j) => it.classList.toggle('is-dim', j !== i));
    count.textContent = `${String(i + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')}`;
    desc.textContent = items[i].dataset.desc;
  };
  setActive(0);
  const dist = () => {
    const last = items[items.length - 1];
    return last.offsetLeft + last.offsetWidth / 2 - innerWidth / 2;
  };
  const first = () => items[0].offsetLeft + items[0].offsetWidth / 2 - innerWidth / 2;
  gsap.set(track, { x: () => -first() });
  let centres = items.map(it => it.offsetLeft + it.offsetWidth / 2);
  gsap.timeline({
    scrollTrigger: {
      trigger: sec, start: 'top top', end: () => '+=' + (dist() - first()) * .5, pin: true, scrub: .7, invalidateOnRefresh: true,
      // item centres are measured once per refresh, never inside the scroll frame
      onRefresh: () => { centres = items.map(it => it.offsetLeft + it.offsetWidth / 2); }
    },
    onUpdate() {
      const x = -gsap.getProperty(track, 'x') + innerWidth / 2;
      let best = 0, bd = 1e9;
      centres.forEach((c, j) => { const d = Math.abs(c - x); if (d < bd) { bd = d; best = j; } });
      setActive(best);
    }
  }).fromTo(track, { x: () => -first() }, { x: () => -dist(), ease: 'none' })
    .to(circle, { rotation: 8, ease: 'none' }, 0);
  gsap.from(circle, { scale: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: sec, start: 'top 60%', once: true } });
  gsap.from(sec.querySelectorAll('.ind__title, .ind__top .btn'), { y: 40, opacity: 0, duration: 1, ease: M.ease, stagger: .1, scrollTrigger: { trigger: sec, start: 'top 70%', once: true } });
}

// stacked work cards (after cosmos.studio "Selected works"): each card is sticky; the next one slides
// over it while the one beneath sinks back and darkens.
function initProducts(gsap, ScrollTrigger) {
  const sec = document.querySelector('[data-pr]');
  if (!sec) return;
  const items = [...sec.querySelectorAll('.pr__item')];
  const stickTop = el => parseFloat(getComputedStyle(el).top) || 0;
  items.forEach((it, i) => {
    const card = it.querySelector('.pr__card');
    const media = card.querySelector('.pr__media');
    const sides = it.querySelectorAll('.pr__side');
    // the image settles as its card rises into place
    gsap.fromTo(media, { scale: 1.22, yPercent: -6 }, { scale: 1, yPercent: 0, ease: 'none', scrollTrigger: { trigger: it, start: 'top bottom', end: () => 'top ' + stickTop(it), scrub: true, invalidateOnRefresh: true } });
    const next = items[i + 1];
    if (!next) return;
    const st = { trigger: next, start: 'top bottom', end: () => 'top ' + stickTop(next), scrub: true, invalidateOnRefresh: true };
    gsap.fromTo(card, { scale: 1, '--dim': 0 }, { scale: .88, '--dim': .7, ease: 'none', immediateRender: false, scrollTrigger: st });
    gsap.fromTo(sides, { opacity: 1 }, { opacity: 0, ease: 'none', immediateRender: false, scrollTrigger: { ...st, end: () => 'top ' + (innerHeight * .5) } });
  });
}

function initLatest(gsap) {
  const sec = document.querySelector('[data-lp]');
  if (!sec) return;
  const items = [...sec.querySelectorAll('.lp__item')];
  const bds = [...sec.querySelectorAll('.lp__backdrop img')];
  const set = i => {
    items.forEach((it, j) => it.classList.toggle('is-active', j === i));
    bds.forEach((b, j) => b.classList.toggle('on', j === i));
  };
  set(0);
  items.forEach((it, i) => {
    it.addEventListener('pointerenter', () => set(i));
    it.addEventListener('focusin', () => set(i));
  });
  // the highlight follows the pointer and returns to the first card as soon as it leaves the row
  sec.querySelector('.lp__row')?.addEventListener('pointerleave', () => set(0));
  gsap.from(items, { y: 120, opacity: 0, duration: 1.3, ease: M.ease, stagger: .08, scrollTrigger: { trigger: sec.querySelector('.lp__row'), start: 'top 85%', once: true } });
}

// Case studies: the binder clip snaps off, the cover swings open, then the case files fan out of the
// folder into a ring that turns on its own around it.
function initCaseFile(gsap, ScrollTrigger) {
  const sec = document.querySelector('[data-cs]');
  if (!sec) return;
  const pin = sec.querySelector('.cs__pin');
  const obj = sec.querySelector('[data-cs-obj]');
  const cover = sec.querySelector('[data-cs-cover]');
  const clip = sec.querySelector('[data-cs-clip]');
  const sheets = [...sec.querySelectorAll('.cs__sheet')];
  const title = sec.querySelector('.cs__title');
  const face = cover.querySelector('.cs__face');
  const n = sheets.length;
  const small = () => innerWidth < 861;
  // resting stack inside the file (x %, rotation)
  const stack = [[-2, -2.2], [2, 1.4], [-1, -.8], [1.5, .6], [0, 1.8]];
  const st = { open: 0, lift: 0 };
  let spin = 0, vel = 0, hover = false, active = false;
  const clamp01 = v => Math.max(0, Math.min(1, v));
  const out3 = t => 1 - Math.pow(1 - t, 3);
  const lerp = (a, b, t) => a + (b - a) * t;

  function render() {
    const r = small() ? innerWidth * .6 : Math.min(innerWidth * .4, 760);
    const zc = -r * .62;
    sheets.forEach((el, i) => {
      // staggered burst: later files leave the folder a beat after earlier ones
      const e = out3(clamp01(st.open * 1.35 - (i / n) * .35));
      const a = spin + (i / n) * Math.PI * 2;
      const s = Math.sin(a), c = Math.cos(a);
      const [sx, sr] = stack[i % stack.length];
      const depth = (c + 1) / 2; // 1 = front, 0 = back
      gsap.set(el, {
        xPercent: lerp(sx, 0, e),
        yPercent: lerp(i * .9 - st.lift * (6 + i * 1.5), 0, e),
        x: r * s * e,
        y: lerp(0, c * r * .07 + r * .02, e),
        z: lerp(0, zc + r * c, e),
        rotation: lerp(sr, 0, e),
        rotationY: lerp(0, s * 32, e),
        scale: lerp(.92, 1, e),
        opacity: lerp(1, Math.min(1, .2 + depth * 1.6), e)
      });
      el.style.pointerEvents = e > .95 && depth < .35 ? 'none' : '';
    });
  }

  // The ring turns on its own. Hovering the files, or pressing anywhere around them, eases it to a stop;
  // while it is stopped it moves only by hand: a horizontal drag, or a sideways trackpad / shift-wheel scroll.
  let speed = 0, down = false;
  const BASE = .16;
  gsap.ticker.add((time, dms) => {
    if (!active) return;
    const dt = Math.min(dms, 50) / 1000;
    const target = hover || down ? 0 : BASE * st.open;
    speed += (target - speed) * Math.min(1, dt * 4);
    spin += dt * (speed + vel);
    vel *= Math.pow(.06, dt);
    render();
  });
  render();

  obj.addEventListener('pointerenter', () => {
    hover = true;
    if (st.open < .02) gsap.to(st, { lift: 1, duration: .5, ease: 'power3.out', onUpdate: render }); // lift on the closed file
  });
  obj.addEventListener('pointerleave', () => {
    hover = false;
    gsap.to(st, { lift: 0, duration: .5, ease: 'power3.out', onUpdate: render });
  });

  const ready = () => st.open > .95;
  const k = () => 2.4 / innerWidth * Math.PI;
  let lx = 0, moved = 0, lastT = 0;
  pin.addEventListener('pointerdown', e => {
    if (!ready() || e.button > 0) return;
    down = true; moved = 0; lx = e.clientX; lastT = performance.now(); vel = 0;
    pin.classList.add('is-dragging');
  });
  addEventListener('pointermove', e => {
    if (!down) return;
    const dx = e.clientX - lx, now = performance.now();
    lx = e.clientX; moved += Math.abs(dx);
    spin += dx * k();
    vel = dx * k() / Math.max(.016, (now - lastT) / 1000) * .3;
    lastT = now;
  });
  const release = () => { if (!down) return; down = false; pin.classList.remove('is-dragging'); };
  addEventListener('pointerup', release);
  addEventListener('pointercancel', release);
  // a drag is not a click on the file underneath
  obj.addEventListener('click', e => { if (moved > 6) { e.preventDefault(); e.stopPropagation(); moved = 0; } }, true);
  // sideways scrolling turns the ring; ordinary vertical scrolling keeps moving the page
  pin.addEventListener('wheel', e => {
    if (!ready()) return;
    const dx = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : (e.shiftKey ? e.deltaY : 0);
    if (!dx) return;
    e.preventDefault();
    spin -= dx * k() * .6;
    vel = 0;
  }, { passive: false });

  const tl = gsap.timeline({
    defaults: { ease: 'power2.inOut' },
    scrollTrigger: {
      trigger: sec, start: 'top top', end: '+=230%', pin: pin, scrub: .8, invalidateOnRefresh: true,
      onUpdate(self) {
        sec.classList.toggle('is-open', self.progress > .28);
        sec.classList.toggle('is-ring', st.open > .95);
        // the cover's printed face is only seen from the front; hide it once the cover has swung past 90°
        face.style.visibility = gsap.getProperty(cover, 'rotationY') < -90 ? 'hidden' : '';
        render();
      }
    }
  });
  // 1. the binder clip snaps off
  tl.to(clip, { x: () => obj.offsetWidth * .55, y: () => obj.offsetHeight * .5, rotation: 22, opacity: 0, duration: .14, ease: 'power3.in' }, .02)
    // 2. the cover swings open
    .to(cover, { rotationY: -172, duration: .22, ease: 'power3.inOut' }, .12)
    // 3. the files fan out into the revolving ring
    .to(st, { open: 1, duration: .36, ease: 'none' }, .28)
    // 4. the headline arrives above the ring
    .fromTo(title, { opacity: 0, y: 40, scale: .92 }, { opacity: 1, y: 0, scale: 1, duration: .22, ease: 'power3.out', immediateRender: false }, .5)
    .to({}, { duration: .3 });
  // created after the pin so its range includes the pin spacing
  ScrollTrigger.create({ trigger: sec, start: 'top bottom', end: 'bottom top', onToggle: self => { active = self.isActive; } });
}

// Continuous flow between sections: each section rises over the previous one with rounded shoulders,
// while the one it covers drifts down and darkens — no hard static cut between chapters.
function initFlow(gsap, ScrollTrigger, secs) {
  secs.forEach((next, i) => {
    if (i === 0) return;
    const prev = secs[i - 1];
    // Never transform a pinned element's wrapper: any transform (even translate(0,0)) becomes the
    // containing block for the position:fixed pin, so on reverse scroll the pin stops holding and the
    // section looks blank. Pinned sections keep their own motion instead.
    const kids = [...prev.children].filter(k => !k.classList.contains('flow-shade') && !k.classList.contains('pin-spacer') && !k.matches('[class$="__pin"]'));
    const shade = document.createElement('i');
    shade.className = 'flow-shade';
    shade.setAttribute('aria-hidden', 'true');
    prev.appendChild(shade);
    next.classList.add('flow-next');
    const cfg = { trigger: next, start: 'top bottom', end: 'top top', scrub: true, invalidateOnRefresh: true };
    gsap.fromTo(kids, { y: 0 }, { y: () => innerHeight * (innerWidth < 861 ? .12 : .22), ease: 'none', immediateRender: false, scrollTrigger: { ...cfg, onLeaveBack: () => gsap.set(kids, { clearProps: 'transform' }) } });
    gsap.fromTo(shade, { opacity: 0 }, { opacity: .6, ease: 'none', immediateRender: false, scrollTrigger: cfg });
    const rad = innerWidth < 861 ? 26 : 56;
    // the shoulders revealed beside the rising section take the colour of the section it covers
    const bgOf = el => {
      for (const n of [el, el.firstElementChild]) {
        const c = n && getComputedStyle(n).backgroundColor;
        if (c && c !== 'transparent' && !/rgba\(.*,\s*0\)$/.test(c)) return c;
      }
      return '';
    };
    let prevBg = '';
    ScrollTrigger.create({
      ...cfg,
      onRefresh: () => { prevBg = bgOf(prev); },
      onToggle: self => { if (self.isActive) document.body.style.backgroundColor = prevBg || (prevBg = bgOf(prev)); },
      onUpdate(self) {
        const p = self.progress;
        if (p >= 1) { next.style.clipPath = ''; return; }
        const q = 1 - p;
        next.style.clipPath = `inset(0 ${(q * 2.2).toFixed(2)}% 0 ${(q * 2.2).toFixed(2)}% round ${(q * rad).toFixed(1)}px ${(q * rad).toFixed(1)}px 0 0)`;
      },
      onLeave() { next.style.clipPath = ''; }
    });
  });
}

function initCta(gsap) {
  const w = document.querySelector('.cta__word');
  if (!w) return;
  gsap.fromTo(w, { xPercent: 12 }, { xPercent: -12, ease: 'none', scrollTrigger: { trigger: '.cta--home', start: 'top bottom', end: 'bottom top', scrub: true } });
}

function staticFallbacks() {
  const hero = document.querySelector('[data-hero]');
  if (hero) fitWordStatic(hero);
  document.querySelectorAll('.stmt__big').forEach(b => b.querySelectorAll('.wd').forEach(w => w.classList.add('on')));
  const desc = document.querySelector('[data-ind-desc]');
  const imgs = document.querySelectorAll('[data-ind-circle] img');
  if (imgs[0]) imgs[0].classList.add('on');
}
function fitWordStatic(hero) { try { fitWord(hero); } catch (e) {} }
function debounce(fn, t) { let id; return (...a) => { clearTimeout(id); id = setTimeout(() => fn(...a), t); }; }
