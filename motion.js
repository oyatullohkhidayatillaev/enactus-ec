/* Анимации в духе Enactus: появление блоков, бейджи на ленте,
   линия «от идеи к действию», шевроны при переходе между страницами. */
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const app = document.querySelector('#app');
  if (!app) return;
  document.documentElement.classList.add('m-on');

  const RISE = [
    '.section-heading', '.project-card', '.process-card', '.principle-grid article', '.join-steps article',
    '.award-card', '.info-card', '.contact-card', '.role-card', '.awards-teaser', '.story-panel', '.cta-band',
    '.related-project-card', '.faq-list details', '.leadership-chart', '.impact-grid article',
  ].join(',');
  const DROP = '.badge';
  const WIPE = '.expo-photo';
  let io;

  function setup() {
    io?.disconnect();
    io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      (e.target._mKids || [e.target]).forEach((el) => el.classList.add('m-in'));
      io.unobserve(e.target);
    }), { rootMargin: '0px 0px -6% 0px', threshold: 0.08 });

    document.querySelectorAll(`${RISE},${DROP},${WIPE}`).forEach((el) => {
      if (el.dataset.m || el.classList.contains('reveal-ready') || el.closest('.reveal-ready')) return;
      el.dataset.m = 1;
      const kind = el.matches(DROP) ? 'm-drop' : el.matches(WIPE) ? 'm-wipe' : 'm-rise';
      const sibs = [...el.parentElement.children];
      el.style.setProperty('--d', `${Math.min(sibs.indexOf(el), 6) * 90}ms`);
      el.classList.add(kind);
      // полностью обрезанный элемент наблюдатель не видит, поэтому шторку запускает родитель
      if (kind === 'm-wipe') {
        const host = el.parentElement;
        if (!host._mKids) { host._mKids = []; io.observe(host); }
        host._mKids.push(el);
      } else io.observe(el);
    });
    onScroll();
  }

  /* линия процесса заполняется по мере прокрутки */
  function onScroll() {
    document.querySelectorAll('.process-flow').forEach((flow) => {
      const r = flow.getBoundingClientRect();
      const p = Math.max(0, Math.min(1, (innerHeight * 0.82 - r.top) / (r.height + innerHeight * 0.3)));
      flow.style.setProperty('--p', p.toFixed(3));
      const cards = flow.querySelectorAll('.process-card');
      cards.forEach((c, i) => c.classList.toggle('m-reached', p >= (i + 0.35) / cards.length));
    });
  }
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);

  /* переход между страницами: жёлтый и тёмный шевроны проносятся по экрану */
  addEventListener('hashchange', () => {
    if (location.hash.startsWith('#/project/')) return; // у проектов своя заставка
    const sweep = Object.assign(document.createElement('div'), { className: 'm-sweep' });
    sweep.setAttribute('aria-hidden', 'true');
    sweep.innerHTML = '<i></i><i></i>';
    document.body.append(sweep);
    sweep.lastChild.addEventListener('animationend', () => sweep.remove());
  });

  new MutationObserver(() => requestAnimationFrame(setup)).observe(app, { childList: true });
  setup();
})();
