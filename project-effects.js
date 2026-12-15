(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
  const $ = (s) => [...document.querySelectorAll(s)];
  const mk = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h) e.innerHTML = h; return e; };
  const ORDER = ['easygo', 'eco-brew', 'keepo', 'saqta'];
  const NAME = { easygo: 'easygo', 'eco-brew': 'EcoBrew', keepo: 'Keepo', saqta: 'Saqta' };
  const THEME = { easygo: ['#ae00ff', '#09060e'], 'eco-brew': ['#b8e820', '#0a1204'], keepo: ['#f5b832', '#101a2c'], saqta: ['#f1b36e', '#123d34'] };
  const route = () => location.hash.replace(/^#\/?/, '');
  const proj = () => { const r = route(); return r.startsWith('project/') ? r.slice(8) : null; };
  const m = { x: innerWidth / 2, y: innerHeight / 2, sx: innerWidth / 2, sy: innerHeight / 2 };
  addEventListener('pointermove', (e) => { m.x = e.clientX; m.y = e.clientY; }, { passive: true });

  /* заставка при входе в проект */
  let prev = location.hash;
  addEventListener('hashchange', () => {
    const was = prev; prev = location.hash;
    const k = proj(); if (!k || reduce || was === location.hash || !NAME[k]) return;
    document.querySelector('.fx-curtain')?.remove();
    const c = mk('div', 'fx-curtain', `<span>0${ORDER.indexOf(k) + 1} / 04</span><b>${NAME[k]}</b><i></i>`);
    c.style.setProperty('--cc', THEME[k][0]); c.style.setProperty('--cb', THEME[k][1]);
    document.body.append(c); setTimeout(() => c.remove(), 1800);
  });

  /* боковая навигация по разделам */
  let railIO;
  function rail() {
    document.querySelector('.fx-rail')?.remove(); railIO?.disconnect();
    if (!proj()) return;
    const secs = $('main > section').filter((s) => s.querySelector('h1,h2') && s.offsetHeight > 120);
    if (secs.length < 3) return;
    const nav = mk('nav', 'fx-rail'); nav.setAttribute('aria-label', 'Разделы проекта');
    const bs = secs.map((s) => {
      const t = s.querySelector('h1,h2').textContent.replace(/\s+/g, ' ').trim().slice(0, 30);
      const b = mk('button'); b.type = 'button'; b.dataset.t = t; b.setAttribute('aria-label', t);
      b.onclick = () => s.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); nav.append(b); return b;
    });
    document.body.append(nav);
    railIO = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) bs.forEach((b, i) => b.classList.toggle('is-on', secs[i] === e.target)); }), { rootMargin: '-35% 0px -55% 0px' });
    secs.forEach((s) => railIO.observe(s));
  }

  /* страница easygo: живой макет вместо заглушки */
  function easygo() {
    if (proj() !== 'easygo' || document.querySelector('.fx-easy')) return;
    const hero = document.querySelector('.page-hero'); if (!hero) return;
    const letters = [...'easygo'].map((c) => `<span class="fx-letter">${c}</span>`).join('');
    const s = mk('section', 'fx-easy', `<div class="container fx-easy-grid"><div><span class="eyebrow">Проект Enactus EC · 01 / 04</span><h1 class="fx-word" aria-label="easygo">${letters}</h1><p class="lead">Мобильное приложение и цифровой продукт. Команда развивает приложение и его функции.</p><div class="fx-chips"><span>Мобильное приложение</span><span class="is-live">Разработка</span></div></div><div class="fx-phone" aria-hidden="true"><div class="fx-screen"><div class="fx-sk a"></div><div class="fx-list"><div class="fx-sk o"></div><div class="fx-sk"></div><div class="fx-sk"></div><div class="fx-sk"></div></div><div class="fx-bar"><i></i><i></i><i></i><i></i></div></div><div class="fx-cap">Макет интерфейса · реальные экраны появятся позже</div></div></div>`);
    s.querySelectorAll('.fx-word span').forEach((l) => l.setAttribute('aria-hidden', 'true'));
    hero.replaceWith(s);
  }

  /* переход к следующему проекту */
  function next() {
    document.querySelector('.fx-next')?.remove();
    const k = proj(); if (!k || !NAME[k]) return;
    const n = ORDER[(ORDER.indexOf(k) + 1) % 4];
    const a = mk('a', 'fx-next', `<div><small>Следующий проект · 0${ORDER.indexOf(n) + 1} / 04</small><b>${NAME[n]}</b></div><em aria-hidden="true">↗</em>`);
    a.href = `#/project/${n}`; a.style.setProperty('--c', THEME[n][0]);
    document.querySelector('main')?.append(a);
  }

  /* анимация цифр */
  let cuIO;
  function counters() {
    cuIO?.disconnect();
    if (reduce) return;
    cuIO = new IntersectionObserver((es) => es.forEach((e) => { if (!e.isIntersecting) return; cuIO.unobserve(e.target); run(e.target); }), { threshold: .5 });
    $('.saqta-stats strong,.eco-metric-grid strong,.eco-impact-grid strong,.eco-stat-grid strong,.saqta-model-cards strong,.saqta-showcase-points b,.eco-callout strong').forEach((el) => {
      if (el.dataset.cu) return;
      const n = [...el.childNodes].find((x) => x.nodeType === 3 && /\d/.test(x.textContent)); if (!n) return;
      const mt = n.textContent.match(/^(\D*)(\d(?:[\d\s\u00a0]*\d)?(?:[.,]\d+)?)([\s\S]*)$/); if (!mt) return;
      el.dataset.cu = 1; el._cu = { n, pre: mt[1], suf: mt[3], raw: mt[2] };
      const f = (v) => fmt(el._cu, v); n.textContent = f(0); cuIO.observe(el);
    });
  }
  function fmt(c, v) {
    const clean = c.raw.replace(/[\s\u00a0]/g, ''), dec = (clean.split(/[.,]/)[1] || '').length, sep = c.raw.includes(',') ? ',' : '.';
    let s = v.toFixed(dec).replace('.', sep);
    if (/[\s\u00a0]/.test(c.raw)) s = s.replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0');
    return c.pre + s + c.suf;
  }
  function run(el) {
    const c = el._cu, end = parseFloat(c.raw.replace(/[\s\u00a0]/g, '').replace(',', '.')), t0 = performance.now();
    const step = (t) => { const p = Math.min((t - t0) / 1400, 1); c.n.textContent = fmt(c, end * (1 - Math.pow(1 - p, 4))); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }

  /* 3D-движение главных блоков проекта за мышью + «живые» буквы easygo */
  const PT = [['.eco-product-stage img', -30, -24, 14], ['.eco-product-note', 34, 22, 0], ['.keepo-device', -24, -18, 16], ['.keepo-location-card', 36, 24, 0], ['.saqta-app-demo', -14, -10, 8], ['.fx-phone', -22, -16, 14], ['.eg-phone--front', -18, -12, 10], ['.eg-phone--back', 14, 10, 8]];
  function loop() {
    requestAnimationFrame(loop);
    if (document.hidden || !fine || reduce) return;
    m.sx += (m.x - m.sx) * .14; m.sy += (m.y - m.sy) * .14; if (Math.abs(m.x - m.sx) < .4) m.sx = m.x; if (Math.abs(m.y - m.sy) < .4) m.sy = m.y;
    const nx = m.sx / innerWidth - .5, ny = m.sy / innerHeight - .5;
    PT.forEach(([sel, tx, ty, tilt]) => {
      const el = document.querySelector(sel); if (!el) return;
      const r = el.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
      if (el.parentElement && !el.parentElement.style.perspective) el.parentElement.style.perspective = '1000px';
      el.style.translate = `${nx * tx}px ${ny * ty}px`;
      if (tilt) el.style.rotate = `${-ny} ${nx} 0 ${(Math.hypot(nx, ny) * tilt * 2 + .001).toFixed(2)}deg`;
    });
    $('.fx-letter').forEach((l) => {
      const r = l.getBoundingClientRect(), d = Math.hypot(m.sx - (r.left + r.width / 2), m.sy - (r.top + r.height / 2)), k = Math.max(0, 1 - d / 230);
      l.style.setProperty('--k', k.toFixed(3)); l.style.transform = `translateY(${-k * 26}px) scale(${1 + k * .3})`;
    });
  }
  requestAnimationFrame(loop);

  const app = document.querySelector('#app');
  const all = () => { easygo(); next(); rail(); counters(); };
  new MutationObserver(() => requestAnimationFrame(all)).observe(app, { childList: true });
  all();
})();
