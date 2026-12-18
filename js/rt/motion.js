// Runtime motion system — shared tokens + text splitting + reveal helpers.
export const M = {
  ease: 'expo.out',
  easeIO: 'power4.inOut',
  dur: { s: .6, m: .9, l: 1.2, xl: 1.6 },
  stagger: { ch: .028, word: .06, line: .09, item: .08 }
};

export const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
export const gsapReady = () => typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';

/* Split an element's text into words (keeps <em>/<br>/<a> inline structure) */
export function splitWords(el) {
  if (el.dataset.splitDone) return [...el.querySelectorAll('.wd')];
  const walk = node => {
    [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const parts = n.textContent.split(/(\s+)/);
        const frag = document.createDocumentFragment();
        parts.forEach(p => {
          if (!p) return;
          if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(' ')); return; }
          const s = document.createElement('span');
          s.className = 'wd';
          s.style.display = 'inline-block';
          s.textContent = p;
          frag.appendChild(s);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1 && n.tagName !== 'BR') {
        walk(n);
      }
    });
  };
  walk(el);
  el.dataset.splitDone = '1';
  return [...el.querySelectorAll('.wd')];
}

/* Group words into masked lines: <span class="ln"><span>…</span></span> */
export function splitLines(el) {
  if (el.dataset.linesDone) return [...el.querySelectorAll(':scope .ln > span')];
  const label = el.textContent.replace(/\s+/g, ' ').trim();
  const words = splitWords(el);
  if (!words.length) return [];
  const lines = [];
  let top = null, cur = null;
  words.forEach(w => {
    const t = Math.round(w.offsetTop);
    if (top === null || Math.abs(t - top) > 4) { cur = []; lines.push(cur); top = t; }
    cur.push(w);
  });
  // rebuild: keep each word inside its original inline parent (em/a) by wrapping per line
  const html = lines.map(ws => {
    const inner = ws.map(w => {
      const p = w.parentElement;
      if (p !== el && p.tagName !== 'SPAN') {
        const tag = p.tagName.toLowerCase();
        const attrs = [...p.attributes].map(a => `${a.name}="${a.value}"`).join(' ');
        return `<${tag}${attrs ? ' ' + attrs : ''}>${w.outerHTML}</${tag}>`;
      }
      return w.outerHTML;
    }).join(' ');
    return `<span class="ln"><span>${inner}</span></span>`;
  }).join('');
  el.innerHTML = html;
  el.setAttribute('aria-label', label);
  [...el.children].forEach(c => c.setAttribute('aria-hidden', 'true'));
  el.dataset.linesDone = '1';
  return [...el.querySelectorAll(':scope .ln > span')];
}

/* Split into characters (used for giant words + menu hover) */
export function splitChars(el) {
  if (el.dataset.charsDone) return [...el.querySelectorAll('.ch')];
  const text = el.textContent;
  el.setAttribute('aria-label', text.trim());
  el.innerHTML = [...text].map(c => c === ' ' ? ' ' : `<span class="ch" aria-hidden="true">${c}</span>`).join('');
  el.dataset.charsDone = '1';
  return [...el.querySelectorAll('.ch')];
}

/* Line-mask reveal for a heading */
export function revealLines(el, opts = {}) {
  const { gsap } = window;
  const lines = splitLines(el);
  gsap.set(lines, { yPercent: 115, rotate: 2.5 });
  return gsap.to(lines, {
    yPercent: 0, rotate: 0, duration: opts.duration || M.dur.l, ease: M.ease,
    stagger: M.stagger.line, delay: opts.delay || 0,
    scrollTrigger: opts.trigger === false ? undefined : { trigger: opts.trigger || el, start: opts.start || 'top 88%', once: true }
  });
}
