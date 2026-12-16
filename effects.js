(() => {
  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s) => [...document.querySelectorAll(s)];
  const mk = (tag, cls) => Object.assign(document.createElement(tag), { className: cls });
  const m = { x: innerWidth / 2, y: innerHeight / 2, sx: innerWidth / 2, sy: innerHeight / 2, seen: false };
  const CARD = '.project-card,.team-card,.info-card,.contact-card,.process-card,.related-project-card,.hr-profile-card,.principle-grid article,.join-steps article,.keepo-track,.saqta-model-cards article,.eco-process-card,.eco-metric-grid article,.saqta-stats article,.eco-impact-grid article,.keepo-next-grid article';
  const MAG = '.button,.nav-join,.back-to-top,.saqta-button,.keepo-button';
  const HOT = 'a,button,summary,input,label';

  /* прогресс прокрутки */
  const bar = mk('div', 'fx-progress'); document.body.append(bar);
  const onScroll = () => { const t = document.documentElement.scrollHeight - innerHeight; bar.style.transform = `scaleX(${t > 0 ? scrollY / t : 0})`; };
  addEventListener('scroll', onScroll, { passive: true });

  /* исправления навигации: якоря внутри страниц и skip-link */
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]'); if (!a) return;
    const h = a.getAttribute('href');
    if (h !== '#main' && h !== '#eco-process') return;
    e.preventDefault();
    const t = document.getElementById(h.slice(1));
    t?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    if (h === '#main') t?.focus({ preventScroll: true });
  }, true);

  if (reduce) { decorateSoon(); return; }

  /* курсор */
  let ring, dot;
  if (fine) { ring = mk('div', 'fx-ring'); dot = mk('div', 'fx-dot'); document.body.append(ring, dot); }
  addEventListener('pointermove', (e) => {
    m.x = e.clientX; m.y = e.clientY;
    if (!m.seen) { m.seen = true; m.sx = m.x; m.sy = m.y; document.body.classList.add('fx-on'); }
    const card = e.target.closest?.('.fx-card');
    if (card) {
      const r = card.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
      card.style.setProperty('--mx', `${e.clientX - r.left}px`); card.style.setProperty('--my', `${e.clientY - r.top}px`);
      if (fine) card.style.rotate = `${-py} ${px} 0 ${(Math.hypot(px, py) * 12 + .001).toFixed(2)}deg`;
    }
    ring?.classList.toggle('is-hot', !!e.target.closest?.(HOT));
  }, { passive: true });
  document.addEventListener('pointerout', (e) => { const c = e.target.closest?.('.fx-card'); if (c && !c.contains(e.relatedTarget)) c.style.rotate = 'none'; });

  /* поднимающиеся «шевроны» Enactus: маленькие треугольники летят вверх, как стрелка логотипа */
  const cv = mk('canvas', 'fx-canvas'); document.body.append(cv);
  const cx = cv.getContext('2d'), dpr = Math.min(devicePixelRatio || 1, 1.5), COL = ['255,194,34', '255,154,85', '120,122,114'];
  let W, H, P = [];
  const spawn = (fresh) => ({ x: Math.random() * W, y: fresh ? Math.random() * H : H + 20, vx: (Math.random() - .5) * .12, vy: -(Math.random() * .35 + .12), s: Math.random() * 5 + 3, a0: -1.5708 + (Math.random() - .5) * .9, ph: Math.random() * 6.283, a: 0, c: COL[Math.random() * 3 | 0], fill: Math.random() < .55, o: Math.random() * .35 + .25 });
  const resize = () => { W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0); const n = Math.min(fine ? 46 : 20, Math.round(W * H / 30000)); while (P.length < n) P.push(spawn(true)); P.length = n; };
  addEventListener('resize', resize); resize();
  const tri = (p) => {
    cx.save(); cx.translate(p.x, p.y); cx.rotate(p.a); cx.beginPath();
    cx.moveTo(p.s, 0); cx.lineTo(-p.s * .8, p.s * .75); cx.lineTo(-p.s * .35, 0); cx.lineTo(-p.s * .8, -p.s * .75); cx.closePath();
    if (p.fill) { cx.fillStyle = `rgba(${p.c},${p.o})`; cx.fill(); } else { cx.strokeStyle = `rgba(${p.c},${p.o + .15})`; cx.lineWidth = 1.2; cx.stroke(); }
    cx.restore();
  };

  function frame() {
    requestAnimationFrame(frame);
    if (document.hidden) return;
    m.sx += (m.x - m.sx) * .16; m.sy += (m.y - m.sy) * .16; if (Math.abs(m.x - m.sx) < .4) m.sx = m.x; if (Math.abs(m.y - m.sy) < .4) m.sy = m.y;
    if (ring) { ring.style.transform = `translate3d(${m.sx}px,${m.sy}px,0)`; dot.style.transform = `translate3d(${m.x}px,${m.y}px,0)`; }
    const nx = m.sx / innerWidth - .5, ny = m.sy / innerHeight - .5;
    const hero = document.querySelector('.hero');
    if (hero && fine && scrollY < hero.offsetHeight) {
      const set = (sel, tx, ty) => { const el = hero.querySelector(sel); if (el) el.style.translate = `${tx}px ${ty}px`; };
      set('.orbit-core', nx * -26, ny * -22); set('.hero-note', nx * 34, ny * 26); set('.orbit', nx * 18, ny * 14);
      set('h1', nx * -8, ny * -6); set('.lead', nx * -4, ny * -3);
      const lc = hero.querySelector('.orbit-core'); if (lc) lc.style.rotate = `${-ny} ${nx} 0 ${(Math.hypot(nx, ny) * 30 + .001).toFixed(2)}deg`;
      const hr = hero.getBoundingClientRect(); hero.style.setProperty('--gx', `${m.sx - hr.left}px`); hero.style.setProperty('--gy', `${m.sy - hr.top}px`);
      const art = hero.querySelector('.hero-art'); if (art) art.style.translate = `0 ${scrollY * .08}px`;
    }
    if (fine) $(MAG).forEach((b) => {
      const r = b.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
      const dx = m.sx - (r.left + r.width / 2 - (b._tx || 0)), dy = m.sy - (r.top + r.height / 2 - (b._ty || 0)), near = Math.hypot(dx, dy) < 110 + r.width / 2;
      b._tx = near ? Math.max(-8, Math.min(8, dx * .18)) : 0; b._ty = near ? Math.max(-6, Math.min(6, dy * .25)) : 0;
      b.style.translate = `${b._tx.toFixed(2)}px ${b._ty.toFixed(2)}px`;
    });
    cx.clearRect(0, 0, W, H);
    for (const p of P) {
      p.x += p.vx; p.y += p.vy; p.ph += .012; p.a = p.a0 + Math.sin(p.ph) * .35;
      if (p.y < -20 || p.x < -20 || p.x > W + 20) Object.assign(p, spawn(false));
      const dx = p.x - m.sx, dy = p.y - m.sy, d = Math.hypot(dx, dy);
      if (d < 140 && d > 1) { p.x += dx / d * (140 - d) * .02; p.y += dy / d * (140 - d) * .02; }
      tri(p);
    }
  }
  requestAnimationFrame(frame);
  decorateSoon();

  /* оформление новых страниц: свечение карточек, фокус после перехода */
  function decorate() {
    $(CARD).forEach((c) => {
      if (c.dataset.fx) return; c.dataset.fx = 1; c.classList.add('fx-card');
      if (getComputedStyle(c).position === 'static') c.style.position = 'relative';
      const g = mk('i', 'fx-glow'); g.setAttribute('aria-hidden', 'true'); c.append(g);
      if (c.parentElement) c.parentElement.style.perspective = '1100px';
    });
    $(MAG).forEach((b) => b.classList.add('fx-mag'));
    const hero = document.querySelector('.hero');
    if (hero && !hero.querySelector('.fx-hero-glow')) hero.prepend(mk('div', 'fx-hero-glow'));
    const main = document.querySelector('main'); main?.setAttribute('tabindex', '-1');
    onScroll();
  }
  function decorateSoon() {
    const app = document.querySelector('#app'); if (!app) return;
    let last = location.hash;
    new MutationObserver(() => requestAnimationFrame(() => {
      decorate(); if (location.hash !== last) { last = location.hash; document.querySelector('main')?.focus({ preventScroll: true }); }
    })).observe(app, { childList: true });
    decorate();
  }
})();
