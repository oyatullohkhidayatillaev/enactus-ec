const navItems = [
  ['Команда', 'team'],
  ['PR', 'pr'],
  ['HR', 'hr'],
  ['Fundraising', 'fundraising'],
  ['Проекты', 'projects'],
  ['Достижения', 'achievements'],
];

const app = document.querySelector('#app');

const advisorProfiles = {
  business: {
    role: 'Бизнес-адвайзер',
    name: 'Саткеев Максим Алексеевич',
    summary: 'Поддержка развития проектов',
    details: [
      { label: 'Знакомство и образование', value: 'Около 15 лет назад Максим и Рамиль Агаев познакомились, когда вместе учились в Турецком лицее, и с тех пор поддерживали знакомство. После окончания лицея Максим уехал в США продолжать образование и изучал турецкий и английский языки. До знакомства с Enactus он также пробовал поступать в зарубежные университеты.' },
      { label: 'Путь к Enactus', value: 'В 2020 году, во время пандемии, Максиму стало не хватать общения и активной деятельности. О предстоящем Enactus Day ему рассказала знакомая — так началось знакомство с организацией. Сначала он хотел чаще бывать на мероприятиях и знакомиться с людьми, а со временем Enactus стал для него местом, где он получил новый опыт, раскрыл способности и лучше понял себя.' },
      { label: 'Работа в команде', value: 'В медианаправлении Enactus Максим монтировал видео, создавал подкасты и выполнял другие медиазадачи. У него также есть опыт работы в сфере продаж.' },
      { label: 'Международный опыт Enactus', value: 'Максим рассказал о соревнованиях Enactus в Лондоне в 2018 году. Участница команды Эжешка представила проект по получению электроэнергии с использованием удобрений: команда показала чертежи, объяснила процесс реализации идеи и представила проект потенциальным партнёрам. Идея заинтересовала представителей мероприятия, которые выразили готовность профинансировать её реализацию.' },
      { label: 'После Enactus', value: 'Позже Максим уехал за границу, а около двух лет назад вернулся. Полученный в Enactus опыт остался важной частью его личного и профессионального развития. Для него организация стала местом, где он социализировался, приобрёл полезные навыки и нашёл единомышленников.' },
    ],
  },
  academic: { role: 'Академический адвайзер', name: 'ФИО будет добавлено', summary: 'Поддержка учебной стороны', details: [] },
};

const projectMeta = {
  easygo: { type: 'Мобильное приложение', status: 'Разработка', number: '01', idea: 'Команда развивает цифровой продукт и его функции.', task: 'Подробности задачи команда добавит после согласования.', audience: 'Подробности об аудитории уточняются.', participants: 'Состав проекта скоро появится на странице.' },
  'eco-brew': { type: 'Экологичный продукт', status: 'Идея продукта', number: '02', idea: 'Повторно использовать кофейный жмых.', task: 'Изучить, как превратить остатки кофе в удобрение.', audience: 'Люди, которые выращивают растения, и кофейни.', participants: 'Участники проекта скоро появятся на странице.' },
  keepo: { type: 'Технологический проект', status: 'Концепция', number: '03', idea: 'Носимое устройство и приложение для связи с близкими.', task: 'Продумать удобные сценарии передачи сигнала и местоположения.', audience: 'Люди, которым важна связь с доверенными контактами.', participants: 'Участники проекта скоро появятся на странице.' },
  saqta: { type: 'Сервис сокращения пищевых отходов', status: 'MVP · подготовка пилота', number: '04', idea: 'Продавать свежую еду, которая остаётся к закрытию.', task: 'Соединить кафе с покупателями через боксы со скидкой от 50%.', audience: 'Кофейни, пекарни и жители Бишкека, особенно студенты.', participants: 'Студенческая команда Saqta готовит первые партнёрства.' },
};

function currentRoute() {
  return window.location.hash.startsWith('#/')
    ? window.location.hash.slice(2).replace(/\/$/, '')
    : '';
}

function breadcrumb(route) {
  if (!route) return '';
  const parts = route.split('/');
  const pageLabels = { team: 'Команда', pr: 'PR', hr: 'HR', fundraising: 'Fundraising', projects: 'Проекты', achievements: 'Достижения', contacts: 'Контакты' };
  const items = [{ label: 'Главная', href: '#/' }];
  if (parts[0] === 'project') {
    items.push({ label: 'Проекты', href: '#/projects' });
    items.push({ label: projectNames[parts[1]] || parts[1] || 'Проект' });
  } else items.push({ label: pageLabels[parts[0]] || parts[0] });
  return `<nav class="breadcrumbs container" aria-label="Навигационная цепочка">${items.map((item, index) => `${index ? '<span class="breadcrumb-divider" aria-hidden="true">/</span>' : ''}${item.href ? `<a href="${item.href}">${item.label}</a>` : `<span aria-current="page">${item.label}</span>`}`).join('')}</nav>`;
}

function projectDetails(key) {
  const meta = projectMeta[key];
  if (!meta) return '';
  const name = projectNames[key];
  const otherProjects = Object.entries(projectNames).filter(([id]) => id !== key);
  return `<section class="project-overview"><div class="container">
    <div class="project-meta-panel" data-reveal><div class="project-meta-heading"><span class="project-geometry geometry-${key}">${key === 'easygo' ? '↗' : key === 'eco-brew' ? '✳' : key === 'keepo' ? '⌖' : '◒'}</span><div><span class="eyebrow">Карточка проекта</span><h2>${name}</h2></div></div><dl class="project-meta-table"><div><dt>Тип</dt><dd>${meta.type}</dd></div><div><dt>Номер</dt><dd>${meta.number} / 04</dd></div><div><dt>Статус</dt><dd><span class="status-chip">${meta.status}</span></dd></div></dl></div>
    <div class="project-soon-heading"><span class="eyebrow">Кратко о проекте</span><h2>Главное — на одной странице.</h2></div>
    <div class="project-facts-grid"><article data-reveal><span>01 · ИДЕЯ</span><h3>${meta.idea}</h3></article><article data-reveal><span>02 · ЗАДАЧА</span><h3>${meta.task}</h3></article><article data-reveal><span>03 · АУДИТОРИЯ</span><h3>${meta.audience}</h3></article><article data-reveal><span>04 · УЧАСТНИКИ</span><h3>${meta.participants}</h3></article></div>
    <div class="related-projects"><div class="section-heading"><div><span class="eyebrow">Ещё проекты команды</span><h2>Другие идеи Enactus EC.</h2></div><a class="card-link" href="#/projects">Все проекты ↗</a></div><div class="related-project-grid">${otherProjects.map(([id, title]) => `<a href="#/project/${id}" class="related-project-card"><span class="project-geometry geometry-${id}">${id === 'easygo' ? '↗' : id === 'eco-brew' ? '✳' : id === 'keepo' ? '⌖' : '◒'}</span><span>${title}</span><b aria-hidden="true">↗</b></a>`).join('')}</div></div>
  </div></section>`;
}

function otherDirections(current) {
  const directions = [['pr','PR','Коммуникация и образ команды.'],['hr','HR','Поддержка участников и команды.'],['fundraising','Fundraising','Партнёрства и ресурсы проектов.']].filter(([key]) => key !== current);
  return `<section class="other-directions"><div class="container"><div class="section-heading"><div><span class="eyebrow">Команда в действии</span><h2>Другие направления.</h2></div><a class="card-link" href="#/team">Структура команды ↗</a></div><div class="other-directions-grid">${directions.map(([key,title,description]) => `<a href="#/${key}"><span>${title}</span><small>${description}</small><b aria-hidden="true">↗</b></a>`).join('')}</div></div></section>`;
}

function header(route) {
  const activeRoute = route.startsWith('project/') ? 'projects' : route.split('/')[0];
  const isDepartmentPage = ['pr', 'hr', 'fundraising'].includes(activeRoute);
  const visibleNavItems = navItems.filter(([, path]) => !(isDepartmentPage && path === activeRoute));
  return `
    <header class="site-header">
      <div class="header-inner">
        <a class="brand" href="#/" aria-label="Enactus EC — главная">
          <span class="brand-mark" aria-hidden="true">E</span>
          <span class="brand-copy">ENACTUS EC<small>ENGINEERING COLLEGE</small></span>
        </a>
        <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="main-nav" aria-label="Открыть меню">☰</button>
        <nav class="main-nav" id="main-nav" aria-label="Главная навигация">
          ${visibleNavItems.map(([label, path]) => `<a class="nav-link" href="#/${path}" ${activeRoute === path ? 'aria-current="page"' : ''}>${label}</a>`).join('')}
          <a class="nav-link nav-join" href="#/contacts">Связаться</a>
          <div class="language-toggle" role="group" aria-label="Выбор языка">
            <button type="button" data-language-select="ru">RU</button><button type="button" data-language-select="ky">KG</button><button type="button" data-language-select="en">EN</button>
          </div>
        </nav>
      </div>
    </header>`;
}

function footer() {
  return `
    <footer class="site-footer">
      <div class="container footer-grid">
        <a class="brand" href="#/">
          <span class="brand-mark" aria-hidden="true">E</span>
          <span class="brand-copy">ENACTUS EC<small>ENGINEERING COLLEGE</small></span>
        </a>
        <p class="footer-statement">Студенты создают решения для жизни.</p>
        <div class="footer-column"><h2>Разделы</h2><a href="#/team">Команда</a><a href="#/projects">Проекты</a><a href="#/achievements">Достижения</a><a href="#/contacts">Контакты</a></div>
        <div class="footer-column"><h2>Направления</h2><a href="#/pr">PR</a><a href="#/hr">HR</a><a href="#/fundraising">Fundraising</a></div>
        <div class="footer-column"><h2>Проекты</h2><a href="#/project/easygo">easygo</a><a href="#/project/eco-brew">eco-brew</a><a href="#/project/keepo">Keepo</a><a href="#/project/saqta">Saqta</a></div>
        <div class="footer-column footer-contact"><h2>Связаться</h2><a href="tel:0226083646">022 608 3646</a><a href="https://www.instagram.com/enactus_ec/" target="_blank" rel="noreferrer">@enactus_ec ↗</a><button type="button" class="back-to-top" data-scroll-top>Наверх <span aria-hidden="true">↑</span></button></div>
        <div class="footer-meta"><span>© Enactus EC · Кыргызстан</span><span>Студенческая команда Engineering College</span></div>
      </div>
    </footer>`;
}

function achievementsPage() {
  return `
    <main id="main" class="animate-in">
      <section class="page-hero awards-hero">
        <div class="container">
          <span class="eyebrow">EXPO 2026 «Жаштар Стартаптары»</span>
          <h1>Первый год.<br>Две номинации.</h1>
          <p class="lead">Уже в первый год Enactus EC команда получила награду «Прорыв года», а её академический эдвайзер был отмечен в отдельной номинации.</p>
        </div>
      </section>
      <section class="page-content" aria-label="Достижения Enactus EC">
        <div class="container awards-grid">
          <article class="award-card">
            <span class="award-tag">Награда команды</span>
            <h2>«Прорыв года»</h2>
            <p>За активность, инновационный подход и стремление создавать проекты с реальным потенциалом.</p>
          </article>
          <article class="award-card">
            <span class="award-tag">Номинация советника</span>
            <h2>«Лучший академический эдвайзер года»</h2>
            <p>На EXPO 2026 академический эдвайзер Enactus EC был отмечен в этой номинации.</p>
          </article>
        </div>
      </section>
    </main>`;
}

function homePage() {
  const projects = ['easygo', 'eco-brew', 'Keepo', 'Saqta'];
  return `
    <main id="main" class="animate-in">
      <section class="hero">
        <div class="container hero-grid">
          <div>
            <span class="eyebrow">Enactus Engineering College · Кыргызстан</span>
            <h1>Создаём<br />решения, которые <span>двигают вперёд.</span></h1>
            <p class="lead">Мы — студенческая команда Enactus EC. Создаём проекты, которые помогают улучшать жизнь людей и студентов.</p>
            <div class="hero-actions">
              <a class="button button-primary" href="#/projects">Наши проекты <span aria-hidden="true">↗</span></a>
              <a class="button button-secondary" href="#/team">Познакомиться с командой</a>
            </div>
          </div>
          <div class="hero-art" role="group" aria-label="Схема команды Enactus EC">
            <div class="orbit"><span class="orbit-dot"></span>
              <a class="orbit-node" style="--a:-90deg" href="#/pr"><span>PR</span></a>
              <a class="orbit-node" style="--a:30deg" href="#/hr"><span>HR</span></a>
              <a class="orbit-node" style="--a:150deg" href="#/fundraising"><span>Fundraising</span></a>
            </div>
            <a class="orbit-core" href="#/projects" data-projects-link aria-label="Все проекты"><b>4</b><span>проекта</span></a>
          </div>
        </div>
      </section>
      <section class="impact-strip" aria-label="Enactus EC в цифрах">
        <div class="container impact-grid">
          <article><strong data-count="4">0</strong><span>проекта</span></article>
          <article><strong data-count="3">0</strong><span>направления</span></article>
          <article><strong data-count="3">0</strong><span>лидера</span></article>
          <article><strong data-count="2">0</strong><span>советника</span></article>
        </div>
      </section>
      <section class="section">
        <div class="container awards-teaser">
          <div>
            <span class="eyebrow">EXPO 2026 «Жаштар Стартаптары»</span>
            <h2>Две номинации уже в первый год</h2>
            <p>«Прорыв года» и «Лучший академический эдвайзер года»</p>
          </div>
          <a class="button button-primary" href="#/achievements">Наши достижения <span aria-hidden="true">↗</span></a>
        </div>
      </section>
      <div class="ticker" aria-label="Кратко о команде">
        <div class="container ticker-inner">
          <span class="ticker-item"><b>01</b> Студенты колледжа и университета</span>
          <span class="ticker-item"><b>02</b> Инженерное мышление</span>
          <span class="ticker-item"><b>03</b> Проекты с пользой</span>
        </div>
      </div>
      <section class="section department-section" id="directions">
        <div class="container">
          <div class="section-heading">
            <div><span class="eyebrow">Команда в действии</span><h2>Три направления.<br />Одна команда.</h2></div>
            <p>Наведите на строку, чтобы увидеть, чем занимается направление. Каждая роль усиливает проекты Enactus EC.</p>
          </div>
          <div class="direction-list">
            <a class="direction-row" href="#/pr"><span class="direction-number">01</span><span class="direction-title">PR</span><span class="direction-description">Рассказывает о команде, проектах и результатах — от публикаций до презентаций.</span><span class="direction-arrow" aria-hidden="true">↗</span></a>
            <a class="direction-row" href="#/hr"><span class="direction-number">02</span><span class="direction-title">HR</span><span class="direction-description">Помогает участникам сотрудничать, расти и поддерживать здоровую работу команды.</span><span class="direction-arrow" aria-hidden="true">↗</span></a>
            <a class="direction-row" href="#/fundraising"><span class="direction-number">03</span><span class="direction-title">Fundraising</span><span class="direction-description">Ищет ресурсы и партнёрства, которые помогают студенческим проектам развиваться.</span><span class="direction-arrow" aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>
      <section class="section">
        <div class="container">
          <div class="section-heading">
            <div><span class="eyebrow">Проекты Enactus EC</span><h2>Идеи, которые<br />двигаются вперёд.</h2></div>
            <p>Познакомьтесь с проектами команды. Подробные описания и результаты добавим после подтверждения информации.</p>
          </div>
          <div class="project-grid">
            ${projects.map((name, index) => `<a class="project-card" href="#/project/${name.toLowerCase()}"><span class="project-index">0${index + 1}</span><h3>${name}</h3><p>${name.toLowerCase() === 'saqta' ? 'Спасаем свежую еду и помогаем покупать её выгоднее.' : 'Познакомьтесь с проектом Enactus EC.'}</p><span class="card-link">О проекте <span aria-hidden="true">↗</span></span></a>`).join('')}
          </div>
        </div>
      </section>
      <section class="section process-section">
        <div class="container">
          <div class="section-heading">
            <div><span class="eyebrow">От замысла к действию</span><h2>Как идея становится проектом.</h2></div>
            <p>Понятный маршрут помогает связать важную задачу с работающим решением.</p>
          </div>
          <div class="process-grid">
            <article class="process-card"><span class="process-index">01</span><h3>Замечаем задачу</h3><p>Разбираемся, кому и почему нужна помощь.</p></article>
            <article class="process-card"><span class="process-index">02</span><h3>Развиваем идею</h3><p>Обсуждаем, каким может быть полезное решение.</p></article>
            <article class="process-card"><span class="process-index">03</span><h3>Действуем вместе</h3><p>Работаем над проектом и делимся его развитием.</p></article>
          </div>
        </div>
      </section>
      <section class="section principles-section">
        <div class="container">
          <div class="section-heading"><div><span class="eyebrow">Наш подход</span><h2>Принципы в каждом проекте.</h2></div><p>Действуем осмысленно: учимся на практике и создаём пользу вместе.</p></div>
          <div class="principle-grid"><article><span>01</span><h3>Практика</h3><p>Проверяем идеи действием и учимся на реальном опыте.</p></article><article><span>02</span><h3>Сотрудничество</h3><p>Соединяем разные навыки ради общей цели.</p></article><article><span>03</span><h3>Инициатива</h3><p>Замечаем задачи и не ждём, пока кто-то начнёт первым.</p></article><article><span>04</span><h3>Польза</h3><p>Создаём решения, которые улучшают жизнь людей.</p></article></div>
        </div>
      </section>
      <section class="section join-steps-section">
        <div class="container">
          <div class="section-heading"><div><span class="eyebrow">Войти в команду</span><h2>Как стать частью Enactus EC.</h2></div><p>Начать можно с простого разговора. Расскажем о проектах и поможем найти подходящую роль.</p></div>
          <div class="join-steps"><article><span>01</span><h3>Свяжись с нами</h3><p>Напиши в Instagram или позвони команде.</p></article><article><span>02</span><h3>Расскажи о себе</h3><p>Поделись интересами, навыками и идеями.</p></article><article><span>03</span><h3>Выбери направление</h3><p>Познакомься с участниками и присоединяйся к работе.</p></article></div>
          <a class="button button-primary" href="#/contacts">Связаться с командой <span aria-hidden="true">↗</span></a>
        </div>
      </section>
      <section class="section" style="padding-top:0">
        <div class="container story-panel">
          <div class="story-copy"><span class="eyebrow">О нас</span><h2>Учимся создавать решения вместе.</h2><p>Enactus EC объединяет студентов, которые хотят применять знания на практике. В команде можно развивать идеи, работать над проектами и учиться сотрудничать.</p><a class="button button-dark" href="#/team">Узнать о команде <span aria-hidden="true">↗</span></a></div>
          <div class="story-art" aria-hidden="true"><span class="story-stamp">EC</span></div>
        </div>
      </section>
      <section class="section" style="padding-top:0">
        <div class="container cta-band"><div><span class="eyebrow">Вместе сильнее</span><h2>Хочешь узнать о команде или связаться с нами?</h2></div><a class="button button-primary" href="#/contacts">Наши контакты <span aria-hidden="true">↗</span></a></div>
      </section>
    </main>`;
}

function teamPage() {
  const leaders = [
    ['У', 'Улук', 'Капитан команды'],
    ['А', 'Адина', 'Вице-капитан'],
    ['У', 'Умай', 'Вице-капитан'],
  ];
  return `
    <main id="main" class="animate-in">
      <section class="page-hero"><div class="container"><span class="eyebrow">Люди Enactus EC</span><h1>Команда, которая превращает идеи в действия.</h1><p class="lead">Студенты инженерного колледжа и университета объединяются, чтобы учиться, сотрудничать и создавать полезные проекты.</p></div></section>
      <section class="page-content"><div class="container">
        <figure class="team-photo">
          <img src="assets/enactus-ec-team.png" width="1920" height="1280" alt="Групповое фото команды Enactus EC" decoding="async">
        </figure>
        <section class="leadership-chart" aria-label="Структура команды" data-reveal>
          <div class="advisor-branches"><article><span>БИЗНЕС-АДВАЙЗЕР</span><button class="advisor-name" type="button" data-advisor="business" aria-haspopup="dialog">${advisorProfiles.business.name}<span aria-hidden="true">↗</span></button></article><article><span>АКАДЕМИЧЕСКИЙ АДВАЙЗЕР</span><button class="advisor-name" type="button" data-advisor="academic" aria-haspopup="dialog">${advisorProfiles.academic.name}<span aria-hidden="true">↗</span></button></article></div>
          <div class="leadership-root"><span class="structure-level">КАПИТАН</span><strong>Улук</strong><small>Общее направление команды</small></div>
          <div class="leadership-branches"><article><span class="structure-level">ВИЦЕ-КАПИТАН</span><strong>Адина</strong><small>Координация команды</small></article><article><span class="structure-level">ВИЦЕ-КАПИТАН</span><strong>Умай</strong><small>Координация команды</small></article></div>
          <div class="structure-team"><span class="structure-level">НАПРАВЛЕНИЯ И ПРОЕКТЫ</span><div><a href="#/pr">PR</a><a href="#/hr">HR</a><a href="#/fundraising">Fundraising</a><a href="#/projects">Проекты</a></div><p>Участники — студенты инженерного колледжа и университета.</p></div>
          <dialog class="advisor-dialog" data-advisor-dialog aria-labelledby="advisor-dialog-title"><button class="advisor-dialog-close" type="button" data-advisor-close aria-label="Закрыть">×</button><span class="eyebrow" data-advisor-role></span><h2 id="advisor-dialog-title" data-advisor-title></h2><div class="advisor-dialog-details" data-advisor-details></div></dialog>
        </section>
        <div class="section-heading"><div><span class="eyebrow">Руководство</span><h2>Студенческое лидерство</h2></div><p>Капитан и вице-капитаны помогают команде двигаться к общим целям.</p></div>
        <div class="team-strip">${leaders.map(([initial, name, role]) => `<article class="team-card"><div class="avatar" aria-hidden="true">${initial}</div><h3>${name}</h3><p>${role}</p></article>`).join('')}</div>
      </div></section>
      <section class="section" style="padding-top:0"><div class="container cta-band"><div><span class="eyebrow">Хочешь присоединиться?</span><h2>Узнай, как связаться с командой.</h2></div><a class="button button-primary" href="#/contacts">Контакты <span aria-hidden="true">↗</span></a></div></section>
    </main>`;
}

const departmentInfo = {
  pr: {
    title: 'PR',
    fullName: 'Медиа-отдел · Public Relations',
    intro: 'Медиа-отдел формирует публичный образ Enactus EC и рассказывает о проектах и результатах команды.',
    focus: 'Команда координирует публикации, создаёт фото- и видеоматериалы, готовит презентации и оценивает отклик аудитории.',
    note: 'Фамилии участников добавим, когда команда их предоставит.',
    roles: [
      {
        name: 'Оятуллох',
        role: 'Координатор медиа-отдела',
        duties: ['Распределяет задачи, следит за сроками и согласует материалы перед публикацией.', 'Проводит короткие еженедельные встречи и помогает решать организационные вопросы.', 'Связывает медиа-отдел с капитаном и остальной командой.', 'Координирует подготовку презентаций Enactus EC.'],
      },
      {
        name: 'Эрбол',
        role: 'Заместитель координатора · отчётность',
        duties: ['Поддерживает работу отдела и помогает распределять задачи.', 'Следит за ходом работы и сроками, когда координатора нет.', 'Собирает данные об охватах, подписчиках, публикациях и мероприятиях.', 'Готовит отчёты и презентационные материалы.'],
      },
      {
        name: 'Арлан',
        role: 'Видеограф и видеомонтажёр',
        duties: ['Снимает фото и видео о проектах, работе и результатах команды.', 'Монтирует Reels, короткие презентационные видео, интервью и видеоотчёты.', 'Подбирает кадры, добавляет музыку, титры и субтитры.', 'Проверяет готовые материалы и передаёт их координатору.'],
      },
    ],
  },
  hr: {
    title: 'HR',
    fullName: 'Human Resources',
    intro: 'HR помогает участникам знакомиться с командой, взаимодействовать друг с другом и делиться обратной связью.',
    focus: 'Направление координирует внутреннюю работу HR, помогает участникам ориентироваться в командных задачах и поддерживает рабочее взаимодействие.',
    note: 'Фамилии участников добавим позже, когда команда их предоставит.',
    roles: [
      {
        name: 'Злата',
        role: 'HR Coordinator',
        duties: ['Организует и координирует работу HR-отдела.', 'Распределяет задачи и следит за их выполнением.', 'Отслеживает активность и вовлечённость команды.', 'Взаимодействует с капитаном, вице-капитанами и координаторами.'],
      },
      {
        name: 'Алим',
        role: 'Deputy Coordinator',
        duties: ['Помогает координатору управлять работой отдела.', 'Поддерживает распределение и контроль задач.', 'Ведёт протоколы и отчёты по итогам встреч.', 'Передаёт важную информацию между координатором и участниками.'],
      },
      {
        name: 'Нурмухаммед',
        role: 'HR Specialist',
        duties: ['Поддерживает рабочее взаимодействие и дисциплину в команде.', 'Проводит индивидуальные беседы, когда участникам нужна поддержка.', 'Помогает конструктивно разбирать спорные ситуации.', 'Работает с обращениями и обратной связью участников.'],
      },
      {
        name: 'Анеля',
        role: 'HR Assistant',
        duties: ['Помогает с текущими организационными поручениями.', 'Оформляет списки, таблицы и рабочие документы.', 'Поддерживает выполнение задач HR-координатора.'],
      },
      {
        name: 'Бегай',
        role: 'HR Online Coordinator',
        duties: ['Создаёт и проводит онлайн-опросы для команды.', 'Готовит формы для сбора информации и обратной связи.', 'Помогает анализировать ответы участников.'],
      },
    ],
  },
};

function departmentPage(key) {
  const department = departmentInfo[key];
  const roles = department.roles?.length
    ? `<section class="hr-team-section"><div class="section-heading"><div><span class="eyebrow">Команда ${department.title}</span><h2>Участники и обязанности</h2></div><p>Каждый участник отвечает за своё направление работы.</p></div><div class="hr-profile-grid">${department.roles.map((member) => `<article class="hr-profile-card"><div class="hr-profile-copy"><span class="eyebrow">${member.role}</span><h3>${member.name}</h3><h4>Обязанности</h4><ul>${member.duties.map((duty) => `<li>${duty}</li>`).join('')}</ul></div></article>`).join('')}</div></section>`
    : '';
  return `
    <main id="main" class="animate-in">
      <section class="page-hero"><div class="container"><span class="eyebrow">Подразделение Enactus EC</span><h1>${department.title}</h1><p class="lead">${department.intro}</p></div></section>
      <section class="page-content"><div class="container">
        <div class="project-detail">
          <aside class="detail-aside"><span class="eyebrow">Направление</span><h2>${department.fullName}</h2><p>Часть студенческой команды Enactus EC.</p><a class="button button-dark" href="#/team">Вся команда</a></aside>
          <div class="detail-copy"><h2>Чем занимается направление</h2><p>${department.focus}</p><div class="placeholder-box">${department.note || 'Это общее описание направления. Конкретные задачи, состав и примеры работы Enactus EC команда добавит позже.'}</div><h3>Хочешь узнать больше?</h3><p>Свяжись с командой Enactus EC — расскажем о текущих возможностях и участии студентов.</p><a class="button button-primary" href="#/contacts">Контакты команды</a></div>
        </div>
        ${roles}
      </div></section>
      ${otherDirections(key)}
    </main>`;
}

function fundraisingPage() {
  return `
    <main id="main" class="animate-in">
      <section class="page-hero"><div class="container"><span class="eyebrow">Подразделение Enactus EC</span><h1>Fundraising</h1><p class="lead">Направление помогает искать ресурсы и партнёрскую поддержку для развития студенческих проектов.</p></div></section>
      <section class="page-content"><div class="container">
        <div class="section-heading"><div><span class="eyebrow">Ресурсы и партнёрства</span><h2>Помогаем идеям двигаться вперёд.</h2></div><p>Устойчивые проекты требуют планирования, сотрудничества и ответственного отношения к ресурсам.</p></div>
        <div class="info-grid"><article class="info-card"><span class="eyebrow">Партнёрство</span><h3>Находить общие цели</h3><p>Искать организации и людей, которым близка идея проекта и сотрудничества со студентами.</p></article><article class="info-card"><span class="eyebrow">Ресурсы</span><h3>Поддерживать проекты</h3><p>Продумывать, какие ресурсы необходимы для развития инициатив команды.</p></article><article class="info-card"><span class="eyebrow">Планирование</span><h3>Работать прозрачно</h3><p>Планировать работу с партнёрами и ресурсами ответственно и понятно.</p></article></div>
        <div class="placeholder-box">Это общее описание fundraising-направления. Партнёров, результаты, конкретные задачи и состав подразделения добавим после подтверждения командой.</div>
        <div style="margin-top:2rem"><a class="button button-dark" href="#/contacts">Связаться с командой</a></div>
      </div></section>
      ${otherDirections('fundraising')}
    </main>`;
}

function projectsPage() {
  const names = ['easygo', 'eco-brew', 'Keepo', 'Saqta'];
  const icons = { easygo: '↗', 'eco-brew': '✳', keepo: '⌖', saqta: '◒' };
  const descriptions = { easygo: 'Мобильное приложение и цифровой продукт.', 'eco-brew': 'Кофейный жмых получает новую роль.', keepo: 'Технологии безопасности и связи.', saqta: 'Свежая еда со скидкой и меньше отходов.' };
  return `
    <main id="main" class="animate-in">
      <section class="page-hero"><div class="container"><span class="eyebrow">Идеи Enactus EC</span><h1>Проекты, которые растут из идей.</h1><p class="lead">Четыре проекта студенческой команды. Описания и результаты добавим, когда команда подтвердит материалы.</p></div></section>
      <section class="page-content"><div class="container"><div class="project-grid">
        ${names.map((name, index) => `<a class="project-card project-card-${name.toLowerCase()}" href="#/project/${name.toLowerCase()}" data-reveal><span class="project-index">0${index + 1}</span><span class="project-geometry geometry-${name.toLowerCase()}" aria-hidden="true">${icons[name.toLowerCase()]}</span><h3>${name}</h3><p>${descriptions[name.toLowerCase()]}</p><span class="card-link">Открыть страницу <span aria-hidden="true">↗</span></span></a>`).join('')}
      </div></div></section>
    </main>`;
}

const projectNames = {
  easygo: 'easygo',
  'eco-brew': 'EcoBrew',
  keepo: 'Keepo',
  saqta: 'Saqta',
};

let saqtaScreen = 'nearby';
let saqtaCategory = 'Все';
let saqtaQuery = '';
let saqtaOrderHistory = false;
const saqtaFavorites = new Set();

const saqtaOffers = [
  { id: 'bakery', name: 'Бокс из пекарни', type: 'Выпечка', detail: 'Свежее к закрытию', oldPrice: 400, price: 150, discount: '−63%', time: '16:00–18:00', art: 'bread' },
  { id: 'dessert', name: 'Сладкий бокс', type: 'Десерты', detail: 'Десерты и выпечка', oldPrice: 500, price: 200, discount: '−60%', time: '17:00–19:00', art: 'cake' },
  { id: 'lunch', name: 'Бокс дня', type: 'Готовая еда', detail: 'Разные блюда дня', oldPrice: 350, price: 170, discount: '−51%', time: '18:00–20:00', art: 'meal' },
];

function saqtaOfferCard(offer) {
  const favorite = saqtaFavorites.has(offer.id);
  return `<article class="saqta-app-offer">
    <div class="saqta-app-art saqta-art-${offer.art}" aria-hidden="true"><span class="saqta-app-art-emoji">${offer.art === 'bread' ? '🥐' : offer.art === 'cake' ? '🍰' : '🥗'}</span><span class="saqta-app-discount">${offer.discount}</span><span class="saqta-app-stock">Осталось 5</span></div>
    <button class="saqta-app-heart ${favorite ? 'is-favorite' : ''}" type="button" data-saqta-favorite="${offer.id}" aria-label="${favorite ? 'Убрать из избранного' : 'Добавить в избранное'}">${favorite ? '♥' : '♡'}</button>
    <div class="saqta-app-offer-body"><div class="saqta-app-offer-title"><div><h3>${offer.name}</h3><p>${offer.type} · ${offer.detail}</p></div><span class="saqta-app-rating">★ 5,0</span></div><p class="saqta-app-pickup">◷ Забрать сегодня ${offer.time} · 2,1 км</p><div class="saqta-app-price"><s>${offer.oldPrice} сом</s><b>${offer.price} сом</b><button type="button" data-saqta-reserve="${offer.id}">Забрать</button></div></div>
  </article>`;
}

function saqtaAppPreview() {
  const tabs = [['nearby', '⌂', 'Рядом'], ['favorites', '♡', 'Избранное'], ['map', '⌖', 'Карта'], ['orders', '▢', 'Заказы'], ['profile', '♙', 'Профиль']];
  const offerList = saqtaOffers.filter((offer) => (saqtaScreen !== 'favorites' || saqtaFavorites.has(offer.id)) && (saqtaCategory === 'Все' || offer.type === saqtaCategory));
  let screenContent = '';
  if (saqtaScreen === 'nearby' || saqtaScreen === 'favorites') {
    const heading = saqtaScreen === 'favorites' ? 'Избранное' : 'Боксы рядом';
    const empty = saqtaScreen === 'favorites' && !offerList.length;
    screenContent = `<header class="saqta-app-header"><h2>${heading}</h2><p>${saqtaScreen === 'favorites' ? 'Сохранённые предложения' : 'Спасайте еду с выгодой'}</p></header>${saqtaScreen === 'nearby' ? `<label class="saqta-app-search"><span>⌕</span><input type="search" placeholder="Поиск по заведению" aria-label="Поиск по заведению" /><button type="button" aria-label="Фильтры">☷</button></label><div class="saqta-app-categories">${['Все','Выпечка','Десерты','Готовая еда'].map((category) => `<button type="button" data-saqta-category="${category}" class="${saqtaCategory === category ? 'is-active' : ''}">${category}</button>`).join('')}</div><p class="saqta-app-demo-note">Демонстрационные предложения · цены и точки условные</p>` : ''}${empty ? `<div class="saqta-app-empty"><span>♡</span><h3>Пока пусто</h3><p>Добавляйте боксы в избранное, чтобы вернуться к ним позже.</p><button type="button" data-saqta-screen="nearby">Найти бокс</button></div>` : `<div class="saqta-app-offers">${offerList.map(saqtaOfferCard).join('')}</div>`}`;
  } else if (saqtaScreen === 'map') {
    screenContent = `<header class="saqta-app-header"><h2>Карта</h2><p>Точки рядом · макет без геолокации</p></header><div class="saqta-app-map"><span class="saqta-map-road road-one"></span><span class="saqta-map-road road-two"></span><span class="saqta-map-road road-three"></span><i class="saqta-map-point point-one">150 сом</i><i class="saqta-map-point point-two">200 сом</i><i class="saqta-map-point point-three">170 сом</i><span class="saqta-map-neighborhood">Бишкек · пример карты</span></div><p class="saqta-app-demo-note">Метки показаны для демонстрации. Реальная карта появится после подключения заведений.</p>`;
  } else if (saqtaScreen === 'orders') {
    screenContent = `<header class="saqta-app-header"><h2>Заказы</h2><p>Ваши бронирования</p></header><div class="saqta-app-segment"><button type="button" data-saqta-history="false" class="${!saqtaOrderHistory ? 'is-active' : ''}">Активные</button><button type="button" data-saqta-history="true" class="${saqtaOrderHistory ? 'is-active' : ''}">История</button></div><div class="saqta-app-empty"><span>▢</span><h3>${saqtaOrderHistory ? 'История пока пуста' : 'Активных заказов нет'}</h3><p>${saqtaOrderHistory ? 'Здесь появятся завершённые заказы.' : 'Загляните во вкладку «Рядом» — там боксы на сегодня.'}</p>${!saqtaOrderHistory ? '<button type="button" data-saqta-screen="nearby">Найти бокс</button>' : ''}</div>`;
  } else {
    screenContent = `<header class="saqta-app-header"><h2>Профиль</h2><p>Ваш вклад в сокращение пищевых отходов</p></header><div class="saqta-app-user"><span class="saqta-app-avatar">S</span><div><b>Гость Saqta</b><small>Демо-профиль</small></div><span>↗</span></div><h3 class="saqta-app-section-title">Ваш вклад</h3><div class="saqta-app-impact"><article><span>♧</span><b>0</b><small>боксов спасено</small></article><article><span>♨</span><b>0 кг</b><small>еды</small></article><article><span>◇</span><b>0 сом</b><small>сэкономлено</small></article><article><span>☁</span><b>0 кг</b><small>CO₂ не попало в атмосферу</small></article></div><div class="saqta-app-menu"><div>♧ <span>Уведомления</span><b>›</b></div><div>♡ <span>Избранное</span><b>›</b></div><div>Язык <span>Русский · Кыргызча</span><b>›</b></div></div><p class="saqta-app-demo-note">Профиль показан как часть концепта приложения.</p>`;
  }
  return `<section class="saqta-app-showcase"><div class="container saqta-showcase-grid"><div class="saqta-showcase-copy"><span class="saqta-eyebrow"><i></i> Enactus EC · Бишкек</span><h1>Хорошая еда<br /><em>не пропадает.</em></h1><p class="saqta-lead">Saqta помогает кафе и пекарням продавать остатки свежей еды, а студентам и горожанам — забирать их со скидкой.</p><div class="saqta-showcase-points"><span><b>50%+</b> скидка на боксы</span><span><b>15%</b> комиссия только с продажи</span><span><b>0 сом</b> за подключение кафе</span></div><a class="saqta-button saqta-scroll-link" href="#saqta-how-it-works">Узнать о проекте <span aria-hidden="true">↓</span></a></div><div class="saqta-app-demo"><div class="saqta-app-topline"><span class="saqta-app-brand"><span class="saqta-app-brand-mark">♧</span> SAQTA</span><span class="saqta-app-location">Бишкек <b>⌄</b></span></div><div class="saqta-app-content">${screenContent}</div><nav class="saqta-app-nav" aria-label="Разделы демо-приложения">${tabs.map(([id, icon, label]) => `<button type="button" data-saqta-screen="${id}" class="${saqtaScreen === id ? 'is-active' : ''} ${id === 'map' ? 'is-map-tab' : ''}" aria-current="${saqtaScreen === id ? 'page' : 'false'}"><span>${icon}</span><small>${label}</small></button>`).join('')}</nav></div></div></section>`;
}

function ecoBrewPage() {
  return `
    <main id="main" class="animate-in ecobrew-page">
      <section class="eco-hero">
        <span class="eco-glow eco-glow-one" aria-hidden="true"></span>
        <span class="eco-glow eco-glow-two" aria-hidden="true"></span>
        <div class="container eco-hero-grid">
          <div class="eco-hero-copy">
            <span class="eyebrow">Enactus EC · социальный проект</span>
            <h1>Eco<span>Brew</span></h1>
            <p class="eco-hero-lead">Возвращаем кофейные отходы в природный цикл — превращаем их в натуральное удобрение.</p>
            <div class="eco-hero-tags"><span>Кофейный жмых</span><span>Яичная скорлупа</span><span>Повторное использование</span></div>
            <a class="button button-primary" href="#eco-process">Как это работает <span aria-hidden="true">↓</span></a>
          </div>
          <div class="eco-product-stage">
            <div class="eco-product-orbit" aria-hidden="true"></div>
            <img src="assets/ecobrew-product.webp" alt="Упаковка натурального удобрения EcoBrew" />
            <div class="eco-product-note"><span>Из отходов</span><strong>в пользу для почвы</strong></div>
          </div>
        </div>
        <div class="container eco-hero-foot"><span>Проект Enactus Engineering College</span><span>Кыргызстан <b aria-hidden="true">↗</b></span></div>
      </section>

      <section class="eco-stat-band" aria-label="Масштаб проблемы по данным презентации">
        <div class="container eco-stat-grid">
          <article><strong>2 <small>т / день</small></strong><span>кофейного жмыха от 600 кофеен</span></article>
          <article><strong>1 <small>т / день</small></strong><span>яичной скорлупы от одной кондитерской</span></article>
          <p>Оценки приведены в презентации EcoBrew.</p>
        </div>
      </section>

      <section class="eco-section eco-problem">
        <div class="container eco-two-column">
          <div class="eco-copy-block">
            <span class="eyebrow">Проблема</span>
            <h2>Ценный ресурс часто становится отходом.</h2>
            <p>Кофейный жмых и яичная скорлупа накапливаются каждый день. На свалках органические отходы разлагаются и усиливают выбросы метана.</p>
            <div class="eco-callout"><strong>30%</strong><span>глобального потепления связано со свалочным метаном — оценка, приведённая в презентации.</span></div>
          </div>
          <figure class="eco-photo eco-waste-photo">
            <img src="assets/ecobrew-waste.webp" alt="Свалка как пример последствий неправильного обращения с отходами" loading="lazy" />
            <figcaption>Проблема отходов требует решений на уровне производства и потребления.</figcaption>
          </figure>
        </div>
      </section>

      <section class="eco-section eco-research">
        <div class="container">
          <div class="eco-section-heading"><div><span class="eyebrow">Исследование</span><h2>Интерес к более устойчивым решениям уже есть.</h2></div><p>В презентации приводятся результаты опроса и оценка роста рынка кофеен.</p></div>
          <div class="eco-metric-grid">
            <article><strong>57.3<small>%</small></strong><span>готовы поддерживать переработку</span></article>
            <article><strong>73.2<small>%</small></strong><span>садоводов интересуются удобрениями</span></article>
            <article><strong>10<small>%</small></strong><span>ежегодный рост числа кофеен</span></article>
          </div>
          <p class="eco-source-note">Показатели и формулировки перенесены из презентации проекта; методика опроса в файле не описана.</p>
        </div>
      </section>

      <section class="eco-section eco-process-section" id="eco-process">
        <div class="container">
          <div class="eco-section-heading"><div><span class="eyebrow">Решение</span><h2>Три шага от остатка до удобрения.</h2></div><p>EcoBrew соединяет точки сбора сырья, переработку и готовый продукт для растений.</p></div>
          <div class="eco-process-grid">
            <article class="eco-process-card"><span>01</span><div class="eco-step-icon" aria-hidden="true">↘</div><h3>Собираем</h3><p>Кофейный жмых и яичная скорлупа поступают от заведений и кондитерских.</p></article>
            <article class="eco-process-card eco-process-photo"><img src="assets/ecobrew-processing.webp" alt="Подготовка и взвешивание сырья для EcoBrew" loading="lazy" /><div><span>02</span><h3>Перерабатываем</h3><p>Подготавливаем органическое сырьё для нового применения.</p></div></article>
            <article class="eco-process-card eco-finish-card"><span>03</span><div class="eco-finish-mark" aria-hidden="true">✳</div><h3>Возвращаем в почву</h3><p>Фасуем натуральное удобрение EcoBrew и предлагаем его садоводам.</p></article>
          </div>
        </div>
      </section>

      <section class="eco-section eco-benefits">
        <div class="container eco-benefit-layout">
          <figure class="eco-photo eco-test-photo"><img src="assets/ecobrew-test.webp" alt="Растение из демонстрационного теста EcoBrew" loading="lazy" /><figcaption>Тестирование на растениях показано в презентации проекта.</figcaption></figure>
          <div class="eco-copy-block"><span class="eyebrow">Проверяем на практике</span><h2>Удобрение для повседневного ухода.</h2><p>В презентации показано сравнение растений до и после применения EcoBrew.</p><ul class="eco-benefit-list"><li><span>✓</span> Простое применение</li><li><span>✓</span> До шести месяцев действия</li><li><span>✓</span> В презентации отмечены безопасность для пчёл и барьер от вредителей</li></ul><p class="eco-source-note">Результат зависит от условий применения; методика и контрольная группа в презентации не описаны.</p></div>
        </div>
      </section>

      <section class="eco-section eco-impact">
        <div class="container">
          <div class="eco-section-heading"><div><span class="eyebrow">Первые результаты</span><h2>Идея уже прошла путь от теста к продажам.</h2></div><p>Цифры ниже взяты из презентации EcoBrew и показывают ранний этап проекта.</p></div>
          <div class="eco-impact-grid"><article><strong>35 <small>кг</small></strong><span>удобрения продано</span></article><article><strong>24 560 <small>сом</small></strong><span>получено с продаж</span></article><article><strong>10 000 <small>сом</small></strong><span>призовой фонд хакатона</span></article></div>
          <div class="eco-finance"><div><span class="eyebrow">Финансовая модель из презентации</span><h3>Проект зарабатывает и может реинвестировать в производство.</h3></div><div class="eco-price-pair"><span>Себестоимость <b>43 сом</b></span><i aria-hidden="true">→</i><span>Цена продажи <b>80 сом</b></span><strong>46% <small>прибыль</small></strong></div><div class="eco-price-pair"><span>Себестоимость <b>128 сом</b></span><i aria-hidden="true">→</i><span>Цена продажи <b>150 сом</b></span><strong>14% <small>прибыль</small></strong></div></div>
          <p class="eco-source-note">Размер упаковки для ценовых пар в презентации не указан.</p>
        </div>
      </section>

      <section class="eco-section eco-growth">
        <div class="container eco-growth-grid">
          <div><span class="eyebrow">Следующие шаги</span><h2>Масштабируем круговую модель.</h2><p>Планы роста из презентации проекта — развивать партнёрства и постепенно выходить на новые рынки.</p></div>
          <div class="eco-growth-steps"><article><b>01</b><span><strong>Партнёрства с кофейнями</strong><small>Надёжный сбор органического сырья</small></span></article><article><b>02</b><span><strong>Другие города</strong><small>Расширение географии проекта</small></span></article><article><b>03</b><span><strong>B2B опт</strong><small>Поставки для партнёров и магазинов</small></span></article></div>
        </div>
      </section>

      <section class="eco-section eco-team">
        <div class="container"><div class="eco-section-heading"><div><span class="eyebrow">Команда EcoBrew</span><h2>Люди за проектом.</h2></div><p>Участники и роли указаны в презентации.</p></div>
          <div class="eco-team-grid"><article><img src="assets/enactus-ec-team.png" alt="Команда Enactus EC" loading="lazy"><h3>Сакматов Ашыр</h3><p>Участник проекта</p></article><article><img src="assets/enactus-ec-team.png" alt="Команда Enactus EC" loading="lazy"><h3>Алакулова Малика</h3><p>Участница проекта</p></article><article><img src="assets/enactus-ec-team.png" alt="Команда Enactus EC" loading="lazy"><h3>Каныбекова Айёлина</h3><p>Участница проекта</p></article></div>
        </div>
      </section>

      <section class="eco-sdg"><div class="container eco-sdg-inner"><div><span class="eyebrow">Вклад в цели устойчивого развития</span><h2>Меньше отходов.<br />Больше пользы.</h2></div><div class="eco-sdg-badges"><div class="eco-sdg-badge eco-sdg-12"><strong>12</strong><span>Ответственное<br />потребление</span></div><div class="eco-sdg-badge eco-sdg-13"><strong>13</strong><span>Борьба с<br />изменением климата</span></div></div></div></section>

      <section class="eco-cta"><div class="container eco-cta-inner"><div><span class="eyebrow">EcoBrew · Enactus EC</span><h2>Каждому ресурсу — второй шанс.</h2></div><a class="button button-primary" href="#/contacts">Связаться с командой <span aria-hidden="true">↗</span></a></div></section>
    </main>`;
}
function easyGoPage() {
  const sections = [
    ['Транспортная перегрузка Бишкека', 2, '<p>По данным презентации, в городе более 700 000 автомобилей при пропускной способности около 350 000.</p><ul><li>До 60–65% машин перевозят только 1–2 человек.</li><li>Общественный транспорт перегружен, такси дорожает.</li></ul><p>Результат — постоянные пробки, потеря времени и рост расходов.</p>'],
    ['Почему это важно', 3, '<p>Люди ежедневно теряют часы в пробках и больше тратят на топливо и транспорт. Это влияет на качество жизни, комфорт и здоровье. По оценке из презентации, до 30% загрязнения воздуха связано с транспортом.</p>'],
    ['Совместные поездки', 4, '<p>EasyGo! соединяет водителей и пассажиров с совпадающими маршрутами. Водитель едет по своему маршруту, а приложение рассчитывает стоимость поездки. Для безопасности предусмотрены проверка пользователей и рейтинги.</p>'],
    ['Как это работает', 5, '<ol><li>Водитель указывает маршрут.</li><li>Система находит совпадения.</li><li>Пассажир бронирует место.</li><li>Поездка проходит через приложение.</li><li>Пользователи оставляют отзывы.</li></ol>'],
    ['Бизнес-модель', 6, '<p><strong>15–20 сом/км</strong> — стоимость поездки. <strong>3–5%</strong> — комиссия сервиса.</p><p>В презентации предусмотрены внутренняя валюта (токены) и быстрые безопасные транзакции. Пассажир платит меньше, водитель получает дополнительный доход.</p>'],
    ['Обратная связь', null, '<ul><li>«Буду пользоваться, если дешевле такси».</li><li>«Важно, чтобы была проверка и безопасность».</li><li>«Готов делить поездку без лишних остановок».</li></ul><p>По итогам обратной связи команда добавила в концепцию верификацию через «Тундук», рейтинги и безопасную оплату.</p>'],
    ['Влияние на город', 8, '<p>Проект нацелен на сокращение числа машин, пробок, выбросов CO₂ и транспортных расходов, а также на повышение мобильности. В презентации проект связан с ЦУР ООН №11 (устойчивые города) и №13 (борьба с изменением климата).</p>'],
    ['Польза для пассажиров и водителей', 9, '<h3>Пассажирам</h3><p>По оценке команды, на 35–40% дешевле такси. В презентации указаны тарифы 15–20 сом/км у EasyGo! и 42 сом/км у такси. Среди ожидаемых преимуществ — скорость в часы пик и больший комфорт по сравнению с общественным транспортом.</p><h3>Водителям</h3><p>Компенсация затрат на топливо и дополнительный доход без отклонения от маршрута.</p>'],
    ['План развития', 10, '<ol><li><strong>1–2 месяца</strong> — завершение MVP.</li><li><strong>3 месяца</strong> — пилотный запуск.</li><li><strong>6 месяцев</strong> — масштабирование.</li></ol><p>Далее — партнёрства, бонусные программы и выход в другие города. Сроки приведены по презентации.</p>'],
    ['Команда', 11, '<ul><li>Айдин — управление проектом.</li><li>Оятилло — full-stack разработка.</li><li>Улукбек — маркетинг.</li><li>Камиль — дизайн.</li></ul><p>У команды есть исследование, прототип и сформированное понимание продукта.</p>'],
  ];

  return `
    <main id="main" class="easygo-page">
      <section class="easygo-hero">
        <div class="container easygo-layout">
          <div>
            <span>Enactus Engineering College</span>
            <h1>Easy<span>Go!</span></h1>
            <p>Сервис совместных поездок для снижения пробок и выбросов в Бишкеке.</p>
            <a href="#/projects">Все проекты ↗</a>
          </div>
          <img src="assets/easygo/slide-1.webp" alt="Неоновая метка на маршруте EasyGo">
        </div>
      </section>
      ${sections.map(([title, slide, copy]) => `
        <section class="easygo-section">
          <div class="container easygo-layout ${slide ? '' : 'easygo-text-only'}">
            <div><h2>${title}</h2>${copy}</div>
            ${slide ? `<img src="assets/easygo/slide-${slide}.webp" alt="${slide === 4 || slide === 5 ? 'Экраны прототипа EasyGo' : ''}" loading="lazy">` : ''}
          </div>
        </section>`).join('')}
    </main>`;
}

function projectPage(key) {
  if (key === 'easygo') return easyGoPage();
  const name = projectNames[key];
  if (!name) return placeholderPage('projects');
  if (key === 'saqta') {
    return `
      <main id="main" class="animate-in saqta-page">
        ${saqtaAppPreview()}

        <section class="saqta-problem">
          <div class="container saqta-intro-grid">
            <div><span class="saqta-kicker">Зачем нужен Saqta</span><h2>Свежая еда остаётся.<br />Польза может остаться тоже.</h2></div>
            <div><p>К закрытию в кофейнях и пекарнях остаются свежие продукты и выпечка. Заведения списывают их, а горожане — особенно студенты — ищут вкусную еду по доступной цене.</p><p class="saqta-muted">Saqta помогает найти друг друга: заведения возвращают часть выручки, покупатели забирают боксы со скидкой.</p></div>
          </div>
        </section>

        <section class="saqta-how" id="saqta-how-it-works">
          <div class="container">
            <div class="saqta-section-heading"><div><span class="saqta-kicker">Путь заказа</span><h2>Четыре шага — и бокс у тебя.</h2></div><p>Заказ и оплата проходят в приложении, получение — в выбранном заведении.</p></div>
            <div class="saqta-steps"><article><span>01</span><div aria-hidden="true">⌖</div><h3>Найти рядом</h3><p>Открыть карту или ленту и выбрать кофейню либо пекарню поблизости.</p></article><article><span>02</span><div aria-hidden="true">▣</div><h3>Забронировать бокс</h3><p>Выбрать бокс-сюрприз со свежими продуктами и скидкой от 50%.</p></article><article><span>03</span><div aria-hidden="true">↗</div><h3>Оплатить онлайн</h3><p>Оформить заказ и оплатить его прямо в приложении.</p></article><article><span>04</span><div aria-hidden="true">▦</div><h3>Забрать по QR</h3><p>Прийти в указанное время, показать QR-код и получить заказ без очереди.</p></article></div>
            <div class="saqta-mvp-note"><span class="saqta-mvp-check">✓</span><p><b>В MVP уже есть онлайн-оплата и получение заказа по QR-коду.</b><br />Сейчас команда готовится проверить сервис в реальных заведениях.</p></div>
          </div>
        </section>

        <section class="saqta-model">
          <div class="container saqta-model-grid"><div><span class="saqta-kicker">Модель проекта</span><h2>Просто для кафе.<br />Выгодно для покупателя.</h2><p>Подключение заведений бесплатное, абонентской платы нет. Saqta получает комиссию только с проданного заказа.</p></div><div class="saqta-model-cards"><article><span>Для партнёров</span><strong>0 сом</strong><p>Подключение без платы и подписки.</p></article><article><span>С продажи</span><strong>15%</strong><p>Комиссия Saqta с каждого заказа.</p></article><article><span>Для покупателей</span><strong>−50%+</strong><p>Скидка на бокс перед закрытием.</p></article></div></div>
        </section>

        <section class="saqta-proof">
          <div class="container">
            <div class="saqta-section-heading"><div><span class="saqta-kicker">Проверка идеи</span><h2>Что команда уже узнала.</h2></div><p>Результаты опроса жителей Бишкека, проведённого командой проекта.</p></div>
            <div class="saqta-stats"><article><strong>420</strong><span>жителей участвовали в опросе</span></article><article><strong>90%</strong><span>поддержали идею Saqta</span></article><article><strong>84%</strong><span>готовы покупать бокс за 200 сомов</span></article><article><strong>126</strong><span>потенциальных заведений в базе для обхода</span></article></div>
            <p class="saqta-data-note">Данные опроса и базы заведений предоставлены командой Saqta.</p>
          </div>
        </section>

        <section class="saqta-next">
          <div class="container saqta-next-grid"><div><span class="saqta-kicker">Следующий этап</span><h2>От MVP — к первым точкам в Бишкеке.</h2><p>Сейчас команда планирует лично обойти заведения из базы, договориться с первыми партнёрами и провести первые реальные продажи.</p></div><div class="saqta-next-list"><div><b>01</b><span>Посетить 126 потенциальных заведений</span></div><div><b>02</b><span>Подключить первые кофейни и пекарни</span></div><div><b>03</b><span>Провести первые продажи и измерить результат</span></div><div><b>04</b><span>Посчитать килограммы еды, спасённой от списания</span></div></div></div>
        </section>

        <section class="saqta-bottom"><div class="container saqta-bottom-inner"><div><span class="saqta-kicker">Saqta · Enactus EC</span><h2>Каждый бокс — меньше еды впустую.</h2><p>Хочешь подключить заведение или узнать о проекте? Свяжись с командой.</p></div><a class="saqta-button" href="#/contacts">Связаться с командой <span aria-hidden="true">↗</span></a></div></section>
      </main>`;
  }
  if (key === 'keepo') {
    return `
      <main id="main" class="animate-in keepo-page">
        <section class="keepo-hero">
          <div class="container keepo-hero-grid">
            <div class="keepo-hero-copy">
              <span class="keepo-eyebrow"><span></span> Enactus EC · Концепция проекта</span>
              <h1>Безопасность,<br /><em>когда она нужна.</em></h1>
              <p class="keepo-lead">KEEPO объединяет носимые устройства и мобильное приложение, чтобы помочь человеку быстрее сообщить о необходимости помощи, а близким — получить важное уведомление.</p>
              <div class="keepo-actions"><a class="keepo-button keepo-scroll-link" href="#keepo-directions">Два направления <span aria-hidden="true">↓</span></a><a class="keepo-link" href="#/projects">Все проекты <span aria-hidden="true">↗</span></a></div>
              <div class="keepo-hero-note"><b>KEEPO SOS</b><span>Персональная безопасность</span><i></i><b>KEEPO KIDS</b><span>Безопасность детей</span></div>
            </div>
            <div class="keepo-hero-art" aria-label="Концептуальная иллюстрация устройства KEEPO с кнопкой SOS">
              <span class="keepo-orbit keepo-orbit-one"></span><span class="keepo-orbit keepo-orbit-two"></span><span class="keepo-signal keepo-signal-a"></span><span class="keepo-signal keepo-signal-b"></span>
              <div class="keepo-device"><span class="keepo-device-label">KEEPO · SOS</span><div class="keepo-device-button"><span>SOS</span></div><span class="keepo-device-caption">Нажать и отправить сигнал</span><span class="keepo-device-dot"></span></div>
              <div class="keepo-location-card"><span class="keepo-location-pin">⌖</span><span><b>Сигнал помощи</b><small>Доверенным контактам</small></span><span class="keepo-card-arrow">↗</span></div>
              <span class="keepo-art-index">ENACTUS EC <b>·</b> 03 / 04</span>
            </div>
          </div>
        </section>

        <section class="keepo-intro">
          <div class="container keepo-intro-grid">
            <div><span class="keepo-kicker">О проекте</span><h2>Одна система.<br />Два сценария заботы.</h2></div>
            <div><p>В незнакомом месте, поздней поездке или повседневной спешке не всегда удобно искать телефон. KEEPO предлагает продумать быстрый способ подать сигнал и поделиться местоположением с теми, кому доверяешь.</p><p class="keepo-muted">Это описание концепции. Устройства и функции находятся на этапе разработки и проверки; страница не является сервисом экстренной помощи.</p></div>
          </div>
        </section>

        <section class="keepo-directions" id="keepo-directions">
          <div class="container">
            <div class="keepo-section-heading"><div><span class="keepo-kicker">Направления</span><h2>Два решения для разных ситуаций.</h2></div><p>Оба направления задуманы как сочетание физического устройства и приложения KEEPO.</p></div>
            <div class="keepo-track-grid">
              <article class="keepo-track keepo-track-sos"><div class="keepo-track-top"><span class="keepo-track-number">01</span><span class="keepo-track-chip">KEEPO SOS</span></div><div class="keepo-track-icon" aria-hidden="true"><span>SOS</span></div><h3>Быстро позвать на помощь</h3><p>Носимое устройство с физической кнопкой — для человека, которому важно иметь простой способ отправить сигнал доверенным контактам.</p><h4>Предлагаемые функции</h4><ul><li>Кнопка SOS и отправка экстренного уведомления</li><li>Передача местоположения выбранным контактам</li><li>Приложение для подключения устройства и просмотра истории событий</li></ul><span class="keepo-track-audience">Для людей разного возраста, студентов, путешественников и тех, кто часто передвигается один.</span></article>
              <article class="keepo-track keepo-track-kids"><div class="keepo-track-top"><span class="keepo-track-number">02</span><span class="keepo-track-chip">KEEPO KIDS</span></div><div class="keepo-track-icon keepo-kids-icon" aria-hidden="true"><span>⌖</span></div><h3>Помочь родителям быть спокойнее</h3><p>Идея компактного GPS-устройства и приложения для родителей, чтобы проверять местоположение ребёнка и получать уведомления о важных событиях.</p><h4>Предлагаемые функции</h4><ul><li>Местоположение и история перемещений</li><li>Безопасные зоны и уведомление при выходе из них</li><li>Режим поиска с оповещением людей поблизости</li></ul><span class="keepo-track-audience">Для семей с детьми, в том числе детей, которым может быть сложнее ориентироваться или сообщить о своём местонахождении.</span></article>
            </div>
          </div>
        </section>

        <section class="keepo-safety">
          <div class="container keepo-safety-grid"><div><span class="keepo-kicker">Доверие и приватность</span><h2>Данные о местоположении требуют особой защиты.</h2><p>В концепции KEEPO отдельно предусмотрены конфиденциальность, защита персональных данных и ограничение доступа. Для детского направления важно учитывать согласие родителей и заранее определить, кто и когда может видеть местоположение.</p></div><div class="keepo-safety-list"><div><b>01</b><span>Доступ только для выбранных доверенных контактов</span></div><div><b>02</b><span>Понятные настройки передачи и хранения данных</span></div><div><b>03</b><span>Проверка работы при потере связи и разряде устройства</span></div></div></div>
        </section>

        <section class="keepo-next">
          <div class="container"><div class="keepo-section-heading"><div><span class="keepo-kicker">Что предстоит</span><h2>От концепции к проверенному прототипу.</h2></div><p>Команда планирует проверить техническую реализуемость и интерес пользователей до масштабирования проекта.</p></div>
            <div class="keepo-next-grid"><article><span>01</span><h3>Изучить потребности</h3><p>Поговорить с потенциальными пользователями и уточнить, какие сценарии важнее всего.</p></article><article><span>02</span><h3>Собрать прототип</h3><p>Проверить устройство, модуль связи, точность определения местоположения и автономность.</p></article><article><span>03</span><h3>Проверить приложение</h3><p>Продумать подключение устройств, уведомления и безопасное управление доступом.</p></article><article><span>04</span><h3>Испытать сценарии</h3><p>Проверить работу при слабом интернете, потере связи и низком заряде батареи.</p></article></div>
            <p class="keepo-status-note">Этапы — планы, указанные в описании проекта. Текущий прогресс и результаты испытаний команда добавит после подтверждения.</p>
          </div>
        </section>

        <section class="keepo-bottom"><div class="container keepo-bottom-inner"><div><span class="keepo-kicker">KEEPO · Enactus EC</span><h2>Технологии, которые помогают чувствовать себя увереннее.</h2></div><a class="keepo-button" href="#/projects">Вернуться к проектам <span aria-hidden="true">↗</span></a></div></section>
      </main>`;
  }

  if (key === 'eco-brew') return ecoBrewPage();
  return `
    <main id="main" class="animate-in">
      <section class="page-hero"><div class="container"><span class="eyebrow">Проект Enactus EC</span><h1>${name}</h1><p class="lead">Студенческий проект инженерного колледжа.</p></div></section>
      <section class="page-content"><div class="container project-detail">
        <aside class="detail-aside"><span class="eyebrow">Enactus EC</span><h2>${name}</h2><p>Командный проект</p><a class="button button-dark" href="#/projects">Все проекты</a></aside>
        <div class="detail-copy"><h2>О проекте</h2><div class="placeholder-box">Описание проекта добавим позже, когда команда подготовит и утвердит информацию.</div><h3>Что будет на этой странице</h3><p>Идея проекта, какую задачу он решает, для кого создан, текущий статус и участники.</p></div>
      </div></section>
    </main>`;
}

function contactsPage() {
  return `
    <main id="main" class="animate-in">
      <section class="page-hero"><div class="container"><span class="eyebrow">На связи</span><h1>Давайте познакомимся.</h1><p class="lead">Напиши или позвони команде Enactus EC, чтобы узнать о проектах и возможностях участия.</p></div></section>
      <section class="page-content"><div class="container">
        <div class="contact-grid">
          <a class="contact-card" href="tel:0226083646"><span>Позвонить команде</span><strong>022 608 3646</strong></a>
          <a class="contact-card" href="https://www.instagram.com/enactus_ec/" target="_blank" rel="noreferrer"><span>Instagram</span><strong>@enactus_ec <span aria-hidden="true">↗</span></strong></a>
        </div>
        <div class="placeholder-box">Участниками студенческой команды могут стать действующие студенты инженерного колледжа и связанного с ним университета. Подробности можно уточнить у команды.</div>
        <section class="contact-join-steps"><div class="section-heading"><div><span class="eyebrow">Присоединиться</span><h2>Три шага до первого проекта.</h2></div><p>Никакой сложной анкеты — начни с разговора.</p></div><div class="join-steps"><article><span>01</span><h3>Напиши или позвони</h3><p>Выбери удобный способ и сообщи, что хочешь узнать о команде.</p></article><article><span>02</span><h3>Познакомься</h3><p>Расскажи, где учишься и какие задачи тебе интересны.</p></article><article><span>03</span><h3>Выбери направление</h3><p>Узнай, как участвовать в работе команды и проектов.</p></article></div></section>
        <section class="faq-section"><div class="section-heading"><div><span class="eyebrow">FAQ</span><h2>Частые вопросы.</h2></div></div><div class="faq-list"><details><summary>Кто может присоединиться к Enactus EC?</summary><p>Действующие студенты инженерного колледжа и университета. Напиши команде — подскажем, как начать.</p></details><details><summary>Нужно ли уже иметь опыт?</summary><p>Нет. В команде можно учиться, пробовать разные задачи и развивать навыки на практике.</p></details><details><summary>В каком направлении можно участвовать?</summary><p>В PR, HR, fundraising или проектной команде. Вместе выберем подходящее по твоим интересам.</p></details></div></section>
      </div></section>
    </main>`;
}

function placeholderPage(route) {
  const known = navItems.find(([, path]) => path === route)?.[0] || 'Раздел';
  return `<main id="main" class="page-hero"><div class="container"><span class="eyebrow">Enactus EC</span><h1>${known}</h1><p class="lead">Раздел готовится. Информация будет добавлена командой.</p><a class="button button-primary" href="#/">На главную</a></div></main>`;
}

let revealObserver;
let countObserver;
let countScrollHandler;
let lastRenderedRoute = null;

function runCounter(counter, observer) {
  if (counter.dataset.counted === 'true') return;
  counter.dataset.counted = 'true';
  observer?.unobserve(counter);
  const end = Number(counter.dataset.count);
  const start = performance.now();
  const duration = 950;
  const tick = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    counter.textContent = String(Math.round(end * (1 - Math.pow(1 - progress, 3))));
    if (progress < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

function bindStoryMotion(route) {
  const hero = app.querySelector('#main > section:first-of-type');
  if (!hero) return;

  const scenes = {
    pr: [['▶', 'Видео'], ['✎', 'Публикация'], ['↗', 'Охват']],
    hr: [['01', 'Знакомство'], ['✓', 'Команда'], ['↔', 'Обратная связь']],
    fundraising: [['＋', 'Партнёр'], ['↗', 'Поддержка'], ['✓', 'Следующий шаг']],
    team: [['01', 'Советники'], ['02', 'Капитан'], ['03', 'Направления']],
    projects: [['↗', 'EasyGo!'], ['✳', 'EcoBrew'], ['⌖', 'KEEPO'], ['◇', 'Saqta']],
  };
  const scene = scenes[route];
  if (scene) {
    const art = document.createElement('div');
    art.className = `story-motion story-motion--${route || 'home'}`;
    art.setAttribute('aria-hidden', 'true');
    scene.forEach(([symbol, label]) => {
      const card = document.createElement('span');
      const mark = document.createElement('b');
      mark.textContent = symbol;
      card.append(mark, label);
      art.append(card);
    });
    hero.classList.add('has-story-motion');
    hero.append(art);
  }

  const motion = window.matchMedia('(prefers-reduced-motion: no-preference) and (any-hover: hover)');
  hero.addEventListener('pointermove', (event) => {
    if (!motion.matches || event.pointerType !== 'mouse') return;
    const { left, top, width, height } = hero.getBoundingClientRect();
    hero.style.setProperty('--story-x', `${((event.clientX - left) / width - .5) * 40}px`);
    hero.style.setProperty('--story-y', `${((event.clientY - top) / height - .5) * 30}px`);
  }, { passive: true });
  const reset = () => {
    hero.style.removeProperty('--story-x');
    hero.style.removeProperty('--story-y');
  };
  hero.addEventListener('pointerleave', reset);
  hero.addEventListener('pointercancel', reset);
}

function animatePage() {
  revealObserver?.disconnect();
  countObserver?.disconnect();
  if (countScrollHandler) window.removeEventListener('scroll', countScrollHandler);
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealItems = [...document.querySelectorAll('[data-reveal]')];
  const counters = [...document.querySelectorAll('[data-count]')];
  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach((item) => item.classList.add('is-revealed'));
    counters.forEach((counter) => { counter.textContent = counter.dataset.count; });
    return;
  }
  revealItems.forEach((item) => item.classList.add('reveal-ready'));
  revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-revealed');
      observer.unobserve(entry.target);
    });
  }, { threshold: .14 });
  revealItems.forEach((item) => revealObserver.observe(item));
  countObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      runCounter(entry.target, observer);
    });
  }, { threshold: .05 });
  counters.forEach((counter) => countObserver.observe(counter));
  countScrollHandler = () => counters.forEach((counter) => {
    if (counter.dataset.counted !== 'true' && counter.getBoundingClientRect().top < window.innerHeight * .92) runCounter(counter, countObserver);
  });
  window.addEventListener('scroll', countScrollHandler, { passive: true });
  countScrollHandler();
}

function render() {
  const route = currentRoute();
  if (lastRenderedRoute !== null && route !== lastRenderedRoute) window.scrollTo(0, 0);
  lastRenderedRoute = route;
  const firstSegment = route.split('/')[0];
  document.body.classList.toggle('theme-ecobrew', firstSegment === 'project' && route.split('/')[1] === 'eco-brew');
  let content = route === '' ? homePage()
    : firstSegment === 'team' ? teamPage()
        : firstSegment === 'fundraising' ? fundraisingPage()
        : firstSegment === 'projects' ? projectsPage()
        : firstSegment === 'achievements' ? achievementsPage()
        : firstSegment === 'project' ? projectPage(route.split('/')[1])
        : firstSegment === 'contacts' ? contactsPage()
      : departmentInfo[firstSegment] ? departmentPage(firstSegment)
        : placeholderPage(firstSegment);
  if (firstSegment === 'project' && !['eco-brew', 'easygo'].includes(route.split('/')[1])) content = content.replace('</main>', `${projectDetails(route.split('/')[1])}</main>`);
  app.innerHTML = `${header(route.split('/')[0])}${breadcrumb(route)}${content}${footer()}`;
  app.querySelectorAll('[data-projects-link]').forEach((link) => link.addEventListener('click', (event) => {
    event.preventDefault();
    if (currentRoute() === 'projects') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.location.hash = '#/projects';
  }));
  const menu = document.querySelector('.menu-toggle');
  menu?.addEventListener('click', () => {
    const nav = document.querySelector('.main-nav');
    const expanded = menu.getAttribute('aria-expanded') === 'true';
    menu.setAttribute('aria-expanded', String(!expanded));
    menu.setAttribute('aria-label', expanded ? 'Открыть меню' : 'Закрыть меню');
    nav.classList.toggle('is-open', !expanded);
  });
  document.querySelectorAll('.main-nav a').forEach((link) => link.addEventListener('click', () => {
    document.querySelector('.main-nav')?.classList.remove('is-open');
    menu?.setAttribute('aria-expanded', 'false');
    menu?.setAttribute('aria-label', 'Открыть меню');
  }));
  document.querySelectorAll('.keepo-scroll-link').forEach((link) => link.addEventListener('click', (event) => {
    event.preventDefault();
    document.querySelector('#keepo-directions')?.scrollIntoView({ behavior: 'smooth' });
  }));
  document.querySelectorAll('.saqta-scroll-link').forEach((link) => link.addEventListener('click', (event) => {
    event.preventDefault();
    document.querySelector('#saqta-how-it-works')?.scrollIntoView({ behavior: 'smooth' });
  }));
  document.querySelectorAll('[data-scroll-top]').forEach((button) => button.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' })));
  const advisorDialog = document.querySelector('[data-advisor-dialog]');
  document.querySelectorAll('[data-advisor]').forEach((button) => button.addEventListener('click', () => {
    const profile = advisorProfiles[button.dataset.advisor];
    if (!profile || !advisorDialog) return;
    advisorDialog.querySelector('[data-advisor-role]').textContent = profile.role;
    advisorDialog.querySelector('[data-advisor-title]').textContent = profile.name;
    const details = advisorDialog.querySelector('[data-advisor-details]');
    details.replaceChildren();
    if (profile.details.length) {
      profile.details.forEach(({ label, value }) => {
        const section = document.createElement('section');
        const heading = document.createElement('h3');
        const text = document.createElement('p');
        heading.textContent = label;
        text.textContent = value;
        section.append(heading, text);
        details.append(section);
      });
    } else {
      const note = document.createElement('p');
      note.textContent = `${profile.summary}. Подробная информация появится после того, как команда добавит данные советника.`;
      details.append(note);
    }
    advisorDialog.showModal();
  }));
  document.querySelector('[data-advisor-close]')?.addEventListener('click', () => advisorDialog?.close());
  advisorDialog?.addEventListener('click', (event) => { if (event.target === advisorDialog) advisorDialog.close(); });
  document.querySelectorAll('[data-saqta-screen]').forEach((button) => button.addEventListener('click', () => {
    saqtaScreen = button.dataset.saqtaScreen;
    render();
  }));
  document.querySelectorAll('[data-saqta-category]').forEach((button) => button.addEventListener('click', () => {
    saqtaCategory = button.dataset.saqtaCategory;
    render();
  }));
  document.querySelectorAll('[data-saqta-favorite]').forEach((button) => button.addEventListener('click', () => {
    const id = button.dataset.saqtaFavorite;
    if (saqtaFavorites.has(id)) saqtaFavorites.delete(id); else saqtaFavorites.add(id);
    render();
  }));
  document.querySelectorAll('[data-saqta-history]').forEach((button) => button.addEventListener('click', () => {
    saqtaOrderHistory = button.dataset.saqtaHistory === 'true';
    render();
  }));
  document.querySelectorAll('[data-saqta-reserve]').forEach((button) => button.addEventListener('click', () => {
    const note = document.querySelector('.saqta-app-demo-note');
    if (note) note.textContent = 'Это демонстрация: заказ не оформляется и оплата не списывается.';
  }));
  document.querySelectorAll('.saqta-app-search input').forEach((input) => input.addEventListener('input', () => {
    saqtaQuery = input.value;
    const query = input.value.toLocaleLowerCase('ru');
    document.querySelectorAll('.saqta-app-offer').forEach((card) => { card.hidden = !card.textContent.toLocaleLowerCase('ru').includes(query); });
  }));
  const saqtaSearch = app.querySelector('.saqta-app-search input');
  if (saqtaSearch && saqtaQuery) {
    saqtaSearch.value = saqtaQuery;
    saqtaSearch.dispatchEvent(new Event('input'));
  }
  bindStoryMotion(route);
  animatePage();

  const title = route === 'team' ? 'Команда'
    : departmentInfo[firstSegment]?.title || (firstSegment === 'fundraising' ? 'Fundraising' : '')
      || (firstSegment === 'projects' ? 'Проекты' : '')
      || (firstSegment === 'achievements' ? 'Достижения' : '')
      || (firstSegment === 'contacts' ? 'Контакты' : '')
      || (firstSegment === 'project' ? projectNames[route.split('/')[1]] || 'Проект' : 'Главная');
  document.title = `${title} — Enactus EC`;
}

window.addEventListener('hashchange', render);
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  const menu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  if (!nav?.classList.contains('is-open')) return;
  nav.classList.remove('is-open');
  menu?.setAttribute('aria-expanded', 'false');
  menu?.setAttribute('aria-label', 'Открыть меню');
  menu?.focus();
});
render();
