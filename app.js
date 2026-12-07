const navItems = [
  ['Команда', 'team'],
  ['PR', 'pr'],
  ['HR', 'hr'],
  ['Fundraising', 'fundraising'],
  ['Проектный отдел', 'project-team'],
  ['Проекты', 'projects'],
];

const app = document.querySelector('#app');

function currentRoute() {
  return window.location.hash.startsWith('#/')
    ? window.location.hash.slice(2).replace(/\/$/, '')
    : '';
}

function header(route) {
  const activeRoute = route.startsWith('project/') ? 'projects' : route.split('/')[0];
  const isDepartmentPage = ['pr', 'hr', 'fundraising', 'project-team'].includes(activeRoute);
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
        </nav>
      </div>
    </header>`;
}

function footer() {
  return `
    <footer class="site-footer">
      <div class="container footer-inner">
        <a class="brand" href="#/">
          <span class="brand-mark" aria-hidden="true">E</span>
          <span class="brand-copy">ENACTUS EC<small>ENGINEERING COLLEGE</small></span>
        </a>
        <p>Студенты создают решения для жизни.</p>
        <div class="footer-links"><a href="#/projects">Проекты</a><a href="#/contacts">Контакты</a></div>
      </div>
    </footer>`;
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
          <div class="hero-art" aria-label="Логотип команды Enactus Engineering College">
            <div class="orbit"><span class="orbit-dot"></span></div>
            <div class="logo-card"><img src="assets/enactus-ec-logo.png" alt="Логотип Enactus Engineering College" /></div>
            <div class="hero-note">Инициатива студентов.<br />Польза для сообщества.</div>
          </div>
        </div>
      </section>
      <div class="ticker" aria-label="Кратко о команде">
        <div class="container ticker-inner">
          <span class="ticker-item"><b>01</b> Студенты колледжа и университета</span>
          <span class="ticker-item"><b>02</b> Инженерное мышление</span>
          <span class="ticker-item"><b>03</b> Проекты с пользой</span>
        </div>
      </div>
      <section class="section department-section">
        <div class="container">
          <div class="section-heading">
            <div><span class="eyebrow">Команда в действии</span><h2>Четыре направления.<br />Общая цель.</h2></div>
            <p>У каждого направления своя роль — вместе они помогают команде развивать идеи и проекты.</p>
          </div>
          <div class="department-grid">
            <a class="department-card" href="#/pr"><span class="department-number">01</span><span class="department-symbol" aria-hidden="true">↗</span><h3>PR</h3><p>Коммуникация, публикации и визуальные материалы.</p><span class="card-link">Об отделе <span aria-hidden="true">↗</span></span></a>
            <a class="department-card" href="#/hr"><span class="department-number">02</span><span class="department-symbol" aria-hidden="true">◎</span><h3>HR</h3><p>Внутренняя работа команды и поддержка участников.</p><span class="card-link">Об отделе <span aria-hidden="true">↗</span></span></a>
            <a class="department-card" href="#/fundraising"><span class="department-number">03</span><span class="department-symbol" aria-hidden="true">◇</span><h3>Fundraising</h3><p>Ресурсы и партнёрская поддержка проектов.</p><span class="card-link">Об отделе <span aria-hidden="true">↗</span></span></a>
            <a class="department-card" href="#/project-team"><span class="department-number">04</span><span class="department-symbol" aria-hidden="true">✳</span><h3>Проектный отдел</h3><p>Развитие идей и работа над проектами команды.</p><span class="card-link">Об отделе <span aria-hidden="true">↗</span></span></a>
          </div>
        </div>
      </section>
      <section class="section">
        <div class="container">
          <div class="section-heading">
            <div><span class="eyebrow">Проекты Enactus EC</span><h2>Идеи, которые<br />двигаются вперёд.</h2></div>
            <p>Познакомьтесь с проектами команды. Подробные описания и фотографии добавим после подтверждения информации.</p>
          </div>
          <div class="project-grid">
            ${projects.map((name, index) => `<a class="project-card" href="#/project/${name.toLowerCase()}"><span class="project-index">0${index + 1}</span><h3>${name}</h3><p>Познакомьтесь с проектом Enactus EC.</p><span class="card-link">О проекте <span aria-hidden="true">↗</span></span></a>`).join('')}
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
        <div class="section-heading"><div><span class="eyebrow">Руководство</span><h2>Студенческое лидерство</h2></div><p>Капитан и вице-капитаны помогают команде двигаться к общим целям.</p></div>
        <div class="team-strip">${leaders.map(([initial, name, role]) => `<article class="team-card"><div class="avatar" aria-hidden="true">${initial}</div><h3>${name}</h3><p>${role}</p></article>`).join('')}</div>
        <div class="section-heading" style="margin-top:5rem"><div><span class="eyebrow">Советники</span><h2>Поддержка команды</h2></div><p>Имена советников добавим после подтверждения.</p></div>
        <div class="info-grid"><article class="info-card"><span class="eyebrow">Advisor</span><h3>Business Advisor</h3><p>Помогает команде развивать практический и предпринимательский взгляд на проекты.</p></article><article class="info-card"><span class="eyebrow">Advisor</span><h3>Academic Advisor</h3><p>Поддерживает учебную и исследовательскую сторону работы команды.</p></article><article class="info-card"><span class="eyebrow">Участники</span><h3>Студенты колледжа и университета</h3><p>Участниками команды становятся действующие студенты инженерного колледжа и связанного с ним университета.</p></article></div>
      </div></section>
      <section class="section" style="padding-top:0"><div class="container cta-band"><div><span class="eyebrow">Хочешь присоединиться?</span><h2>Узнай, как связаться с командой.</h2></div><a class="button button-primary" href="#/contacts">Контакты <span aria-hidden="true">↗</span></a></div></section>
    </main>`;
}

const departmentInfo = {
  'project-team': {
    title: 'Проектный отдел',
    fullName: 'Project Team',
    intro: 'Направление объединяет работу над проектами Enactus EC и помогает команде развивать идеи.',
    focus: 'Состав, роли участников и примеры работы проектного отдела добавим после согласования с командой.',
    note: 'Участники и распределение обязанностей пока не указаны.',
  },
  pr: {
    title: 'PR',
    fullName: 'Медиа-отдел · Public Relations',
    intro: 'Медиа-отдел формирует публичный образ Enactus EC и рассказывает о проектах и результатах команды.',
    focus: 'Команда координирует публикации, создаёт фото- и видеоматериалы, готовит презентации и оценивает отклик аудитории.',
    note: 'Фамилии и фотографии участников добавим, когда команда их предоставит.',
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
    note: 'Фамилии и фотографии добавим позже, когда команда их предоставит.',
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
    ? `<section class="hr-team-section"><div class="section-heading"><div><span class="eyebrow">Команда ${department.title}</span><h2>Участники и обязанности</h2></div><p>Каждый участник отвечает за своё направление работы.</p></div><div class="hr-profile-grid">${department.roles.map((member) => `<article class="hr-profile-card"><div class="hr-photo-placeholder" role="img" aria-label="Фото ${member.name} будет добавлено позже"><span>${member.name.slice(0, 1)}</span><small>Фото скоро</small></div><div class="hr-profile-copy"><span class="eyebrow">${member.role}</span><h3>${member.name}</h3><h4>Обязанности</h4><ul>${member.duties.map((duty) => `<li>${duty}</li>`).join('')}</ul></div></article>`).join('')}</div></section>`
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
    </main>`;
}

function projectsPage() {
  const names = ['easygo', 'eco-brew', 'Keepo', 'Saqta'];
  return `
    <main id="main" class="animate-in">
      <section class="page-hero"><div class="container"><span class="eyebrow">Идеи Enactus EC</span><h1>Проекты, которые растут из идей.</h1><p class="lead">Четыре проекта студенческой команды. Описания и результаты добавим, когда команда подтвердит материалы.</p></div></section>
      <section class="page-content"><div class="container"><div class="project-grid">
        ${names.map((name, index) => `<a class="project-card" href="#/project/${name.toLowerCase()}"><span class="project-index">0${index + 1}</span><h3>${name}</h3><p>Студенческий проект Enactus EC.</p><span class="card-link">Открыть страницу <span aria-hidden="true">↗</span></span></a>`).join('')}
      </div></div></section>
    </main>`;
}

const projectNames = {
  easygo: 'easygo',
  'eco-brew': 'eco-brew',
  keepo: 'Keepo',
  saqta: 'Saqta',
};

function projectPage(key) {
  const name = projectNames[key];
  if (!name) return placeholderPage('projects');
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
              <span class="keepo-art-index">ENACTUS EC <b>·</b> 02 / 04</span>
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
      </div></section>
    </main>`;
}

function placeholderPage(route) {
  const known = navItems.find(([, path]) => path === route)?.[0] || 'Раздел';
  return `<main id="main" class="page-hero"><div class="container"><span class="eyebrow">Enactus EC</span><h1>${known}</h1><p class="lead">Раздел готовится. Информация будет добавлена командой.</p><a class="button button-primary" href="#/">На главную</a></div></main>`;
}

function render() {
  const route = currentRoute();
  const firstSegment = route.split('/')[0];
  const content = route === '' ? homePage()
    : firstSegment === 'team' ? teamPage()
        : firstSegment === 'fundraising' ? fundraisingPage()
        : firstSegment === 'projects' ? projectsPage()
        : firstSegment === 'project' ? projectPage(route.split('/')[1])
        : firstSegment === 'contacts' ? contactsPage()
      : departmentInfo[firstSegment] ? departmentPage(firstSegment)
        : placeholderPage(firstSegment);
  app.innerHTML = `${header(route.split('/')[0])}${content}${footer()}`;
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
  const title = route === 'team' ? 'Команда'
    : departmentInfo[firstSegment]?.title || (firstSegment === 'fundraising' ? 'Fundraising' : '')
      || (firstSegment === 'projects' ? 'Проекты' : '')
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
