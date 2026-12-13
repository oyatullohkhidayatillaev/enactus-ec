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
  function form() {
    if (route() !== 'contacts' || document.querySelector('.fx-form-wrap')) return;
    const grid = document.querySelector('.contact-grid'); if (!grid) return;
    const w = mk('section', 'fx-form-wrap', `<div class="section-heading"><div><span class="eyebrow">Присоединиться</span><h2>Оставьте заявку.</h2></div><p>Данные нигде не сохраняются: сообщение готовится здесь, а отправляете вы сами — в Instagram или по телефону.</p></div>
<form class="fx-form" novalidate>
<label>Имя<input name="n" autocomplete="name" required /><span class="fx-err" aria-live="polite"></span></label>
<label>Кто вы<select name="s"><option>Студент колледжа</option><option>Студент университета</option><option>Другое</option></select><span class="fx-err"></span></label>
<label>Направление<select name="d"><option>PR</option><option>HR</option><option>Fundraising</option><option>Проекты</option><option>Пока не знаю</option></select><span class="fx-err"></span></label>
<label>Как с вами связаться<input name="c" placeholder="Телефон или Instagram" required /><span class="fx-err" aria-live="polite"></span></label>
<label class="wide">Сообщение (необязательно)<textarea name="m" rows="3" maxlength="400"></textarea><span class="fx-err"></span></label>
<p class="hint">Участвовать могут действующие студенты инженерного колледжа и связанного с ним университета.</p>
<div class="wide"><button class="button button-primary" type="submit">Подготовить сообщение <span aria-hidden="true">↗</span></button></div></form>`);
    grid.after(w);
    const f = w.querySelector('form');
    f.addEventListener('submit', (e) => {
      e.preventDefault(); let ok = true;
      const chk = (el, bad, msg) => { const er = el.parentElement.querySelector('.fx-err'); el.setAttribute('aria-invalid', bad); er.textContent = bad ? msg : ''; if (bad) { if (ok) el.focus(); ok = false; } };
      chk(f.n, f.n.value.trim().length < 2, 'Введите имя (минимум 2 символа).');
      const c = f.c.value.trim(); chk(f.c, !(/^[+\d][\d\s()-]{6,}$/.test(c) || /^@?[\w.]{3,}$/.test(c)), 'Укажите телефон или Instagram.');
      if (!ok) return;
      const text = `Здравствуйте! Меня зовут ${f.n.value.trim()}. Я ${f.s.value.toLowerCase()}, интересует направление: ${f.d.value}. Связаться со мной: ${c}.${f.m.value.trim() ? ' ' + f.m.value.trim() : ''}`;
      const r = mk('div', 'fx-result', '<h3>Сообщение готово</h3><p>Оно ещё не отправлено. Скопируйте текст и отправьте команде в Instagram, либо позвоните.</p><pre></pre><div class="row"></div>');
      r.querySelector('pre').textContent = text;
      const row = r.querySelector('.row');
      const cp = mk('button', 'button button-primary', 'Скопировать'); cp.type = 'button';
      cp.onclick = async () => { try { await navigator.clipboard.writeText(text); cp.textContent = 'Скопировано ✓'; } catch { const s = getSelection(), g = document.createRange(); g.selectNodeContents(r.querySelector('pre')); s.removeAllRanges(); s.addRange(g); cp.textContent = 'Выделено — нажмите Ctrl+C'; } };
      const ig = mk('a', 'button button-dark', 'Открыть Instagram ↗'); ig.href = 'https://www.instagram.com/enactus_ec/'; ig.target = '_blank'; ig.rel = 'noreferrer';
      const tl = mk('a', 'button button-dark', 'Позвонить'); tl.href = 'tel:0226083646';
      const back = mk('button', 'button button-dark', 'Изменить'); back.type = 'button'; back.onclick = () => { r.replaceWith(f); };
      row.append(cp, ig, tl, back); f.replaceWith(r);
    });
  }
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
    form();
  }
  new MutationObserver(() => requestAnimationFrame(tidy)).observe(document.querySelector('#app'), { childList: true });
  tidy();
})();
