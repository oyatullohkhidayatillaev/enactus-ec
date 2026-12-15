(() => {
  const route = () => location.hash.replace(/^#\/?/, '');
  const $ = (s) => [...document.querySelectorAll(s)];
  const mk = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h) e.innerHTML = h; return e; };
  /* память прокрутки для кнопки «Назад» */
  const pos = {}; let lastY = 0, clicked = 0, prevH = location.hash;
  addEventListener('scroll', () => { lastY = scrollY; }, { passive: true });
  document.addEventListener('click', (e) => { if (e.target.closest('a,button')) clicked = performance.now(); }, true);
  addEventListener('hashchange', () => {
    pos[prevH] = lastY; const h = location.hash; const back = performance.now() - clicked > 500 && pos[h] != null; prevH = h;
    if (back) setTimeout(() => scrollTo({ top: pos[h], behavior: 'instant' }), 80);
  });
  /* форма: проверка и подготовка сообщения без отправки на сервер */
  /* порядок заголовков, 404, дубли */
  function tidy() {
    let pl = 0, shift = 0, from = 0;
    $('h1,h2,h3,h4').forEach((h) => {
      const l = +h.tagName[1]; h.removeAttribute('aria-level');
      if (shift && l < from) shift = 0;
      let e = l - shift; if (pl && e > pl + 1) { shift = l - (pl + 1); from = l; e = pl + 1; }
      if (shift) h.setAttribute('aria-level', e); pl = e;
    });
    const pm = document.querySelector('main.page-hero'), h1 = pm?.querySelector('h1');
    if (h1 && h1.textContent.trim() === 'Раздел' && !pm.dataset.nf) {
      pm.dataset.nf = 1; h1.textContent = 'Страница не найдена'; pm.querySelector('.lead').textContent = 'Такого раздела нет. Вернитесь на главную или откройте проекты.';
      document.title = 'Страница не найдена — Enactus EC';
      const a = mk('a', 'button button-dark', 'Проекты'); a.href = '#/projects'; a.style.marginLeft = '.7rem'; pm.querySelector('.button').after(a);
    }
  }
  new MutationObserver(() => requestAnimationFrame(tidy)).observe(document.querySelector('#app'), { childList: true });
  tidy();
})();
