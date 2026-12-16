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
  academic: { role: 'Академический эдвайзер', name: 'Алыкулова Жибек', summary: 'Поддержка учёбы и внешних проектов', details: [{ label: 'Роль в колледже', value: 'Жибек — академический эдвайзер Инженерного колледжа. Она помогает студентам не только с учёбой, но и с внешними проектами.' }, { label: 'Как появилась связь с Enactus', value: 'Когда в колледже решили создать команду, Жибек стала связующим звеном: она помогла организовать встречу с представителями Национального офиса, оформить договор и провести первую презентацию для студентов. Именно она рассказала Умай про Enactus и подсказала, что это хороший способ разнообразить студенческую жизнь и попробовать что-то новое.' }, { label: 'Чем она помогает сейчас', value: 'Жибек курирует команду: подсказывает, как делать проекты реалистичными, проверяет материалы для конкурсов (в том числе заявки для Hult Prize) и поддерживает ребят, когда возникает сложная задача. Для студентов она — тот самый взрослый, к которому можно прийти за советом.' }] },
  // Краткую историю капитана и вице-капитанов добавить в details в формате { label: 'Заголовок', value: 'Текст' }.
  captain: {
    role: 'Капитан команды',
    title: 'Капитан Enactus Engineering College',
    name: 'Умай',
    fullName: 'Адисбек Умай',
    summary: 'Общее направление команды',
    details: [
      { label: 'Знакомство с Enactus', value: 'Умай учится на втором курсе Инженерного колледжа Light Academy по специальности Software Engineering. Впервые она узнала об Enactus, когда представитель Национального офиса приехал в колледж подписывать договор и провёл презентацию для студентов. Об Enactus ей рассказывала и академический адвайзер колледжа мисс Жибек. Умай хотелось сделать студенческую жизнь насыщеннее, познакомиться с новыми людьми и попробовать себя в проектах — так она присоединилась к команде.' },
      { label: 'Путь от участницы до капитана', value: 'Умай начинала в проектном отделе. Постепенно она брала на себя всё больше ответственности, и ей доверили координировать EcoBrew. Когда проект показал первые результаты, Умай стала вице-капитаном, а позже возглавила всю команду.' },
      { label: 'EcoBrew и Hult Prize', value: 'Особенно Умай запомнилась подготовка EcoBrew к Hult Prize. Тогда она ещё координировала проект и только осваивалась в роли вице-капитана. Большую часть работы над заявкой она взяла на себя: подробно описала проект и несколько раз переписывала презентацию под требования конкурса. За сутки до выступления выяснилось, что проект нужно представить ещё и на английском, и выступить поручили Умай. Это был её первый питч на английском языке, а на подготовку оставался всего день. По её словам, всё прошло лучше, чем она ожидала. EcoBrew вышел в финал национального этапа Hult Prize, а презентацию команды отобрали для представления в главном офисе конкурса в Лондоне.' },
      { label: 'Работа с командой и цели на год', value: 'Как капитан, Умай помогает участникам расставлять приоритеты и понимать, ради чего они работают. Для неё важно, чтобы ребята поддерживали друг друга и получали удовольствие от общего дела — именно это она больше всего ценит в Enactus. В этом году команда стремится выиграть национальные соревнования Enactus Кыргызстан и представить на Enactus World Cup проект, который уже принёс людям ощутимую пользу. Среди целей — также победы в Early Stage и Hult Prize.' },
      { label: 'Увлечения', value: 'О себе вне учёбы и проектов Умай говорит просто: «Я люблю людей и общение с ними».' },
      { label: 'Тем, кто хочет вступить в Enactus', value: '«Enactus — это уникальное сообщество и опыт. Здесь вы развиваетесь, преодолеваете трудности и учитесь добиваться результатов не в одиночку, а вместе с командой».' },
    ],
  },
  viceOyatullokh: {
    role: 'Вице-капитан',
    title: 'Вице-капитан Enactus Engineering College',
    name: 'Оятуллох',
    fullName: 'Хидаятиллаев Оятуллох Ахмадиллаевич',
    summary: 'Координация команды',
    details: [
      { label: 'Знакомство с Enactus', value: 'Оятуллох учится на втором курсе Инженерного колледжа по специальности Software Engineering. Когда он поступил, команды Enactus в колледже ещё не было. Её основала мисс Жибек и пригласила студентов присоединиться. Оятуллох решил попробовать, чтобы получить практический опыт и научиться работать в команде.' },
      { label: 'Путь от участника до вице-капитана', value: 'Он начинал как участник, затем стал координатором KFU — Кыргыз Футбол Юнион, а позже возглавил PR-отдел: занимался съёмками и рассказывал о проектах и событиях команды. Оятуллох брался за новые задачи, доводил их до конца и подключался, когда коллегам нужна была помощь. Команда это оценила: ему доверили роль вице-капитана, а руководство PR-отделом он передал Эрболу.' },
      { label: 'Работа в команде', value: 'Сейчас Оятуллох помогает капитану организовывать работу отделов. Вместе с координаторами он следит за ходом проектов и определяет, где нужна поддержка. Опыт в PR пригодился и в новой роли: на съёмках он научился ясно объяснять задумку, слушать предложения команды и вместе находить лучшее решение.' },
      { label: 'Увлечения', value: 'В свободное время Оятуллох играет в футбол и занимается армрестлингом. В армрестлинге он стал чемпионом Казахстана.' },
      { label: 'Тем, кто хочет вступить в Enactus', value: '«Я сам пришёл, чтобы набраться опыта. Если тебе интересно — приходи, первую задачу найдём вместе».' },
    ],
  },
};

function personButton(key) {
  return `<button class="advisor-name" type="button" data-advisor="${key}" aria-haspopup="dialog">${advisorProfiles[key].name}<span aria-hidden="true">↗</span></button>`;
}

const projectMeta = {
  easygo: { type: 'Мобильное приложение', status: 'Разработка', number: '01', idea: 'Команда развивает цифровой продукт и его функции.', task: 'Подробности задачи команда добавит после согласования.', audience: 'Подробности об аудитории уточняются.', participants: 'Состав проекта скоро появится на странице.' },
  'eco-brew': { type: 'Экологичный продукт', status: 'Идея продукта', number: '02', idea: 'Повторно использовать кофейный жмых.', task: 'Изучить, как превратить остатки кофе в удобрение.', audience: 'Люди, которые выращивают растения, и кофейни.', participants: 'Участники проекта скоро появятся на странице.' },
  keepo: { type: 'Технологический проект', status: 'Концепция', number: '03', idea: 'Носимое устройство и приложение для связи с близкими.', task: 'Продумать удобные сценарии передачи сигнала и местоположения.', audience: 'Люди, которым важна связь с доверенными контактами.', participants: 'Команда из 5 студентов Enactus EC — имена выше на странице.' },
  saqta: { type: 'Сервис сокращения пищевых отходов', status: 'Приложение в App Store и Google Play', number: '04', idea: 'Продавать свежую еду, которая остаётся к закрытию.', task: 'Соединить кафе с покупателями через боксы со скидкой от 50%.', audience: 'Кофейни, пекарни и жители Бишкека, особенно студенты.', participants: 'Команда из 6 студентов Enactus EC — имена выше на странице.' },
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

function headerLogo() {
  // Сохраняем цвета сгибов, а надпись окрашиваем в цвет текста текущей темы.
  // На исходном снимке жёлтый знак выделяется по разнице R и B, буквы — по B.
  return `
    <a class="brand" href="#/" aria-label="Enactus EC — главная">
      <svg class="club-logo" viewBox="78 262 750 414" aria-hidden="true" focusable="false">
        <defs>
          <filter id="ec-header-logo" color-interpolation-filters="sRGB" x="0" y="0" width="100%" height="100%">
            <feColorMatrix in="SourceGraphic" result="emblem"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  1.85 0 -1.85 0 -0.01"/>
            <feColorMatrix in="SourceGraphic" result="letters"
              values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 1.7 0 -0.54"/>
            <feFlood flood-color="currentColor"/>
            <feComposite in2="letters" operator="in"/>
            <feComposite in2="emblem" operator="over"/>
          </filter>
        </defs>
        <image href="assets/enactus-ec.png" width="1080" height="1080" filter="url(#ec-header-logo)"/>
      </svg>
    </a>`;
}

function header(route) {
  const activeRoute = route.startsWith('project/') ? 'projects' : route.split('/')[0];
  const isDepartmentPage = ['pr', 'hr', 'fundraising'].includes(activeRoute);
  const visibleNavItems = navItems.filter(([, path]) => !(isDepartmentPage && path === activeRoute));
  return `
    <header class="site-header">
      <div class="header-inner">
        ${headerLogo()}
        <label class="theme-toggle" title="Тема оформления"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor"/></svg><select data-theme-select aria-label="Тема оформления"><option value="system">Как в системе</option><option value="light">Светлая</option><option value="dark">Тёмная</option></select></label>
        <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="main-nav" aria-label="Открыть меню"><span class="menu-icon" aria-hidden="true"><span></span><span></span><span></span></span></button>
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
        <a class="footer-logo" href="#/" aria-label="Enactus EC — главная"><img src="assets/logo-centered-dark.svg" width="465" height="252" alt=""></a>
        <p class="footer-statement">Студенты создают решения для жизни.</p>
        <div class="footer-column"><h2>Разделы</h2><a href="#/team">Команда</a><a href="#/projects">Проекты</a><a href="#/achievements">Достижения</a><a href="#/contacts">Контакты</a></div>
        <div class="footer-column"><h2>Направления</h2><a href="#/pr">PR</a><a href="#/hr">HR</a><a href="#/fundraising">Fundraising</a></div>
        <div class="footer-column"><h2>Проекты</h2><a href="#/project/easygo">EasyGO</a><a href="#/project/eco-brew">EcoBrew</a><a href="#/project/keepo">Keepo</a><a href="#/project/saqta">Sakta</a></div>
        <div class="footer-column footer-contact"><h2>Связаться</h2><a href="https://wa.me/996226083646?text=%D0%97%D0%B4%D1%80%D0%B0%D0%B2%D1%81%D1%82%D0%B2%D1%83%D0%B9%D1%82%D0%B5%21%20%D0%A5%D0%BE%D1%87%D1%83%20%D1%83%D0%B7%D0%BD%D0%B0%D1%82%D1%8C%20%D0%BE%20Enactus%20EC" target="_blank" rel="noreferrer">WhatsApp: 022 608 3646</a><a href="https://www.instagram.com/enactus_ec/" target="_blank" rel="noreferrer">@enactus_ec ↗</a><button type="button" class="back-to-top" data-scroll-top>Наверх <span aria-hidden="true">↑</span></button></div>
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
        <div class="container expo-gallery">
          <div class="section-heading"><div><span class="eyebrow">Фото с церемонии</span><h2>«Прорыв года» — EXPO 2026.</h2></div><p>Команда Enactus Engineering College на EXPO «Жаштар Стартаптары» 2026.</p></div>
          <div class="expo-grid">
            <figure class="expo-photo expo-photo--main"><img src="assets/photos/expo/expo-team-cup-800.webp" srcset="assets/photos/expo/expo-team-cup-800.webp 800w, assets/photos/expo/expo-team-cup.webp 1600w" sizes="(max-width: 767px) 100vw, 66vw" width="1600" height="1067" alt="Команда Enactus EC с кубком и дипломом «Прорыв года» на фоне баннера EXPO 2026" loading="lazy"><figcaption>Команда с кубком и дипломом «Прорыв года»</figcaption></figure>
            <figure class="expo-photo"><img src="assets/photos/expo/expo-award-800.webp" srcset="assets/photos/expo/expo-award-800.webp 800w, assets/photos/expo/expo-award.webp 1600w" sizes="(max-width: 767px) 100vw, 33vw" width="1600" height="1067" alt="Вручение диплома «Прорыв года» на EXPO 2026" loading="lazy"><figcaption>Вручение диплома</figcaption></figure>
            <figure class="expo-photo"><img src="assets/photos/expo/expo-stage-800.webp" srcset="assets/photos/expo/expo-stage-800.webp 800w, assets/photos/expo/expo-stage.webp 1600w" sizes="(max-width: 767px) 100vw, 33vw" width="1600" height="1067" alt="Студенты на сцене EXPO 2026 с табличкой «Инженерный колледж» и кубками" loading="lazy"><figcaption>На сцене церемонии</figcaption></figure>
            <figure class="expo-photo"><img src="assets/photos/expo/expo-team-flag-800.webp" srcset="assets/photos/expo/expo-team-flag-800.webp 800w, assets/photos/expo/expo-team-flag.webp 1600w" sizes="(max-width: 767px) 100vw, 33vw" width="1600" height="1067" alt="Команда Enactus EC с флагом Engineering College, кубком и дипломом" loading="lazy"><figcaption>С флагом Engineering College</figcaption></figure>
          </div>
        </div>
      </section>
    </main>`;
}

const projectTeams = {
  'eco-brew': [['Адисбек Умай', 'Координатор проекта'], ['Асылбеков Аскар', 'Дизайнер'], ['Болот кызы Адина', 'Маркетолог'], ['Шайдуллаева Амина', 'Контроль качества']],
  easygo: [['Айдин', 'Управление проектом'], ['Оятилло', 'Full-stack разработка'], ['Камиль', 'Дизайн']],
  saqta: [['Касымбеков Исламбек', 'Координатор проекта'], 'Музуратбекова Сырга', 'Асылбеков Аскар', 'Пыльцев Иван', 'Болот кызы Адина', 'Шайдуллаева Амина'],
  keepo: [['Талантбеков Абубакр', 'Координатор проекта'], 'Алакунова Малика', 'Сагындыкова Асема', 'Шайыкова Ажар', 'Ниязалиева Айтолдуажар'],
};

// «Фамилия Имя» → имя крупно, фамилия ниже, буква имени как знак бейджа
function splitName(fullName) {
  const parts = fullName.trim().split(/\s+/);
  if (parts.length === 3 && /(вич|вна)$/.test(parts[2])) parts.pop(); // отчество не показываем
  const given = parts.pop();
  return { given, family: parts.join(' '), letter: given[0] };
}

function badge(fullName, { role = '', lead = false, nameHtml = '' } = {}) {
  const { given, family, letter } = splitName(fullName);
  return `<li class="badge${lead ? ' badge--lead' : ''}">
    <span class="badge-slot" aria-hidden="true"></span>
    <span class="badge-letter" aria-hidden="true">${letter}</span>
    <div class="badge-body">
      ${role ? `<p class="badge-role">${role}</p>` : ''}
      <h3 class="badge-name">${nameHtml || given}</h3>
      ${family ? `<p class="badge-family">${family}</p>` : ''}
    </div>
  </li>`;
}

// Первый в списке с ролью «Координатор» — ведущий бейдж
function teamList(key, theme) {
  const people = projectTeams[key].map((entry) => (Array.isArray(entry) ? entry : [entry, '']));
  const hasLead = people[0][1] === 'Координатор проекта' || key === 'easygo';
  return `<ul class="badge-grid badge-grid--${theme}${hasLead ? ' has-lead' : ''}" data-people="${people.length - (hasLead ? 1 : 0)}">${people.map(([name, role], index) => badge(name, { role, lead: hasLead && index === 0 })).join('')}</ul>`;
}

const projectList = [
  ['easygo', 'EasyGO', 'Попутки по Бишкеку: водитель едет по своему маршруту и берёт попутчиков.'],
  ['eco-brew', 'EcoBrew', 'Натуральное удобрение из кофейного жмыха и яичной скорлупы.'],
  ['keepo', 'Keepo', 'Носимое устройство и приложение, чтобы быстро позвать на помощь.'],
  ['saqta', 'Sakta', 'Боксы свежей еды из кафе и пекарен со скидкой от 50%.'],
];

function homePage() {
  return `
    <main id="main" class="animate-in">
      <section class="hero">
        <div class="container hero-grid">
          <div>
            <span class="eyebrow">Enactus Engineering College · Кыргызстан</span>
            <h1>Создаём<br />решения, которые <span>двигают вперёд.<i class="hero-chevrons" aria-hidden="true"><b></b><b></b><b></b></i></span></h1>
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
        <div class="hero-bands" aria-hidden="true"><span class="band-yellow"></span><span class="band-base"></span><span class="band-shadow"></span><span class="band-gold"></span></div>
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
      <div class="marquee" aria-label="Ценности Enactus EC">
        <div class="marquee-track"><div class="marquee-row"><span class="marquee-item">Люди</span><span class="marquee-item">Планета</span><span class="marquee-item">Процветание</span><span class="marquee-item">Предпринимательские действия ради других</span><span class="marquee-item">Студенты колледжа и университета</span><span class="marquee-item">Инженерное мышление</span><span class="marquee-item">Проекты с пользой</span></div><div class="marquee-row" aria-hidden="true"><span class="marquee-item">Люди</span><span class="marquee-item">Планета</span><span class="marquee-item">Процветание</span><span class="marquee-item">Предпринимательские действия ради других</span><span class="marquee-item">Студенты колледжа и университета</span><span class="marquee-item">Инженерное мышление</span><span class="marquee-item">Проекты с пользой</span></div></div>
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
            ${projectList.map(([id, name, text], index) => `<a class="project-card" href="#/project/${id}"><span class="project-index">0${index + 1}</span><h3>${name}</h3><p>${text}</p><span class="card-link">О проекте <span aria-hidden="true">↗</span></span></a>`).join('')}
          </div>
        </div>
      </section>
      <section class="section process-section">
        <div class="container">
          <div class="section-heading">
            <div><span class="eyebrow">От замысла к действию</span><h2>Как идея становится проектом.</h2></div>
            <p>Понятный маршрут помогает связать важную задачу с работающим решением.</p>
          </div>
          <div class="process-flow">
          <div class="process-track" aria-hidden="true"><i></i></div>
          <div class="process-grid">
            <article class="process-card"><span class="process-index">01</span><h3>Замечаем задачу</h3><p>Разбираемся, кому и почему нужна помощь.</p></article>
            <article class="process-card"><span class="process-index">02</span><h3>Развиваем идею</h3><p>Обсуждаем, каким может быть полезное решение.</p></article>
            <article class="process-card"><span class="process-index">03</span><h3>Действуем вместе</h3><p>Работаем над проектом и делимся его развитием.</p></article>
          </div>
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
  const leaders = [['У', 'captain'], ['О', 'viceOyatullokh']];
  return `
    <main id="main" class="animate-in">
      <section class="page-hero"><div class="container"><span class="eyebrow">Люди Enactus EC</span><h1>Команда, которая превращает идеи в действия.</h1><p class="lead">Студенты инженерного колледжа и университета объединяются, чтобы учиться, сотрудничать и создавать полезные проекты.</p></div></section>
      <section class="page-content"><div class="container">
        <figure class="team-photo">
          <img src="assets/enactus-ec-team.png" width="1920" height="1280" alt="Групповое фото команды Enactus EC" decoding="async">
        </figure>
        <section class="leadership-chart" aria-label="Структура команды" data-reveal>
          <div class="advisor-branches"><article><span>БИЗНЕС-АДВАЙЗЕР</span><button class="advisor-name" type="button" data-advisor="business" aria-haspopup="dialog">${advisorProfiles.business.name}<span aria-hidden="true">↗</span></button></article><article><span>АКАДЕМИЧЕСКИЙ АДВАЙЗЕР</span><button class="advisor-name" type="button" data-advisor="academic" aria-haspopup="dialog">${advisorProfiles.academic.name}<span aria-hidden="true">↗</span></button></article></div>
          <div class="leadership-root"><span class="structure-level">КАПИТАН</span><strong>${personButton('captain')}</strong><small>Общее направление команды</small></div>
          <div class="leadership-branches leadership-branches--single"><article><span class="structure-level">ВИЦЕ-КАПИТАН</span><strong>${personButton('viceOyatullokh')}</strong><small>Координация команды</small></article></div>
          <div class="structure-team"><span class="structure-level">НАПРАВЛЕНИЯ И ПРОЕКТЫ</span><div><a href="#/pr">PR</a><a href="#/hr">HR</a><a href="#/fundraising">Fundraising</a><a href="#/projects">Проекты</a><span>KFU · Кыргыз Футбол Юнион</span></div><p>Участники — студенты Engineering College.</p></div>
          <dialog class="advisor-dialog" data-advisor-dialog aria-labelledby="advisor-dialog-title"><button class="advisor-dialog-close" type="button" data-advisor-close aria-label="Закрыть">×</button><span class="eyebrow" data-advisor-role></span><h2 id="advisor-dialog-title" data-advisor-title></h2><div class="advisor-dialog-details" data-advisor-details></div></dialog>
        </section>
        <div class="section-heading"><div><span class="eyebrow">Руководство</span><h2>Студенческое лидерство</h2></div><p>Капитан и вице-капитан помогают команде двигаться к общим целям.</p></div>
        <ul class="badge-grid badge-grid--site badge-grid--leaders">${leaders.map(([, key]) => badge(advisorProfiles[key].fullName || advisorProfiles[key].name, { role: advisorProfiles[key].role, lead: true, nameHtml: personButton(key) })).join('')}</ul>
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
    note: 'Участники PR-отдела.',
    roles: [
      {
        name: 'Билимбеков Эрбол',
        role: 'Координатор медиа-отдела',
        duties: ['Распределяет задачи, следит за сроками и согласует материалы перед публикацией.', 'Проводит короткие еженедельные встречи и помогает решать организационные вопросы.', 'Связывает медиа-отдел с капитаном и остальной командой.', 'Собирает данные об охватах, подписчиках, публикациях и мероприятиях, готовит отчёты и презентации.'],
      },
      {
        name: 'Арапбаев Арлан',
        role: 'Видеограф и видеомонтажёр',
        duties: ['Снимает фото и видео о проектах, работе и результатах команды.', 'Монтирует Reels, короткие презентационные видео, интервью и видеоотчёты.', 'Подбирает кадры, добавляет музыку, титры и субтитры.', 'Проверяет готовые материалы и передаёт их координатору.'],
      },
      { name: 'Молдагазиева Нурайым', role: 'Участница PR', duties: ['Участница PR-отдела.'] },
      { name: 'Бакытов Арсен', role: 'Участник PR · проект Saqta', duties: ['Участник PR-отдела и проекта Saqta.'] },
    ],
  },
  hr: {
    title: 'HR',
    fullName: 'Human Resources',
    intro: 'HR помогает участникам знакомиться с командой, взаимодействовать друг с другом и делиться обратной связью.',
    focus: 'Направление координирует внутреннюю работу HR, помогает участникам ориентироваться в командных задачах и поддерживает рабочее взаимодействие.',
    note: 'Состав HR-команды.',
    roles: [
      {
        name: 'Шрамко Злата-Ярослава',
        role: 'HR Coordinator',
        duties: ['Организует и координирует работу HR-отдела.', 'Распределяет задачи и следит за их выполнением.', 'Отслеживает активность и вовлечённость команды.', 'Взаимодействует с капитаном, вице-капитанами и координаторами.'],
      },
      {
        name: 'Таласбеков Алим',
        role: 'Deputy Coordinator',
        duties: ['Помогает координатору управлять работой отдела.', 'Поддерживает распределение и контроль задач.', 'Ведёт протоколы и отчёты по итогам встреч.', 'Передаёт важную информацию между координатором и участниками.'],
      },
      {
        name: 'Жапарова Анеля',
        role: 'HR Assistant',
        duties: ['Помогает с текущими организационными поручениями.', 'Оформляет списки, таблицы и рабочие документы.', 'Поддерживает выполнение задач HR-координатора.'],
      },
      {
        name: 'Рамисова Бегайым',
        role: 'HR Online Coordinator',
        duties: ['Создаёт и проводит онлайн-опросы для команды.', 'Готовит формы для сбора информации и обратной связи.', 'Помогает анализировать ответы участников.'],
      },
      {
        name: 'Акмаккулов Эльмырза',
        role: 'Участник HR',
        duties: ['Помогает команде в задачах HR-направления.'],
      },
    ],
  },
};

function departmentPage(key) {
  const department = departmentInfo[key];
  const roles = department.roles?.length
    ? `<section class="hr-team-section"><div class="section-heading"><div><span class="eyebrow">Команда ${department.title}</span><h2>Участники и обязанности</h2></div><p>Каждый участник отвечает за своё направление работы.</p></div><div class="role-grid">${department.roles.map((member, index) => `<article class="role-card${index === 0 ? ' role-card--lead' : ''}"><header><span class="role-letter" aria-hidden="true">${member.name[0]}</span><div><h3>${member.name}</h3><p>${member.role}</p></div></header><ul>${member.duties.map((duty) => `<li>${duty}</li>`).join('')}</ul></article>`).join('')}</div></section>`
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
        <section class="hr-team-section"><div class="section-heading"><div><span class="eyebrow">Partnerships, Finance & Fundraising</span><h2>Участники направления</h2></div></div><div class="role-grid"><article class="role-card role-card--lead"><header><span class="role-letter">А</span><div><h3>Абылкасымов Алым</h3><p>Координатор</p></div></header></article><article class="role-card"><header><span class="role-letter">Э</span><div><h3>Эркинова Гульнура</h3><p>Участница</p></div></header></article><article class="role-card"><header><span class="role-letter">А</span><div><h3>Алымбаева Лионора</h3><p>Участница</p></div></header></article><article class="role-card"><header><span class="role-letter">Б</span><div><h3>Бекешов Урмат</h3><p>Участник</p></div></header></article><article class="role-card"><header><span class="role-letter">А</span><div><h3>Алия Мамадалиева</h3><p>Участница</p></div></header></article></div></section>
        <div style="margin-top:2rem"><a class="button button-dark" href="#/contacts">Связаться с командой</a></div>
      </div></section>
      ${otherDirections('fundraising')}
    </main>`;
}

function projectsPage() {
  const icons = { easygo: '↗', 'eco-brew': '✳', keepo: '⌖', saqta: '◒' };
  return `
    <main id="main" class="animate-in">
      <section class="page-hero"><div class="container"><span class="eyebrow">Идеи Enactus EC</span><h1>Проекты, которые растут из идей.</h1><p class="lead">Четыре проекта студенческой команды. Описания и результаты добавим, когда команда подтвердит материалы.</p></div></section>
      <section class="page-content"><div class="container"><div class="project-grid">
        ${projectList.map(([id, name, text], index) => `<a class="project-card project-card-${id}" href="#/project/${id}" data-reveal><span class="project-index">0${index + 1}</span><span class="project-geometry geometry-${id}" aria-hidden="true">${icons[id]}</span><h3>${name}</h3><p>${text}</p><span class="card-link">Открыть страницу <span aria-hidden="true">↗</span></span></a>`).join('')}
      </div></div></section>
    </main>`;
}

const projectNames = {
  easygo: 'EasyGO',
  'eco-brew': 'EcoBrew',
  keepo: 'Keepo',
  saqta: 'Sakta',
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

function saqtaStores(extra = '') {
  return `<div class="sk-stores ${extra}"><a class="sk-store" href="https://apps.apple.com/ru/app/sakta/id6836420543" target="_blank" rel="noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16.4 12.6c0-2.4 2-3.5 2-3.6-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.2-2.8.8-3.5.8s-1.9-.8-3.1-.8C6.8 7.2 5.3 8.1 4.5 9.6c-1.7 2.9-.4 7.3 1.2 9.7.8 1.2 1.8 2.5 3 2.4 1.2 0 1.7-.8 3.1-.8s1.9.8 3.1.8c1.3 0 2.1-1.2 2.9-2.4.9-1.4 1.3-2.7 1.3-2.8-.1 0-2.7-1-2.7-3.9M14.1 5.6c.6-.8 1.1-1.9 1-3-.9 0-2.1.6-2.7 1.4-.6.7-1.1 1.8-1 2.9 1 .1 2.1-.5 2.7-1.3"/></svg><span><small>Скачать</small>App Store</span></a><a class="sk-store" href="https://play.google.com/store/apps/details?id=kg.sakta.app" target="_blank" rel="noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 3.5v17l9-8.5z" fill="#34d399"/><path d="m13 12 3.2 3L20 12.9c.8-.5.8-1.3 0-1.8L16.2 9z" fill="#facc15"/><path d="M4 3.5 13 12l3.2-3L5.4 2.8C4.8 2.5 4.3 2.8 4 3.5" fill="#60a5fa"/><path d="M4 20.5 13 12l3.2 3-10.8 6.2c-.6.3-1.1 0-1.4-.7" fill="#f87171"/></svg><span><small>Скачать</small>Google Play</span></a></div>`;
}

const saqtaFaq = [
  ['Что лежит в боксе?', 'Еда, которую заведение не успело продать за день: выпечка, готовые блюда, десерты, продукты. Точный состав — сюрприз, а категория и примерная стоимость видны заранее.'],
  ['Сколько это стоит?', 'Цена бокса — не меньше 100 сом и не больше половины стоимости его содержимого. То есть скидка всегда от 50%.'],
  ['Как забрать заказ?', 'Приходите в заведение в указанное окно выдачи и покажите QR-код из приложения. Окно — от 30 минут до 3 часов, обычно вечером.'],
  ['Можно ли отменить заказ?', 'Да, не позже чем за 2 часа до начала выдачи — деньги вернутся. Если бокс отменит само заведение, деньги вернутся автоматически.'],
  ['Что если еда не понравилась?', 'В течение 24 часов после выдачи можно отправить жалобу с фото прямо из приложения — мы разберёмся.'],
  ['Как стать партнёром?', 'Нажмите «Подать заявку», войдите по номеру телефона и заполните данные заведения. Проверка занимает 1–2 рабочих дня.'],
];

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
    screenContent = `<header class="saqta-app-header"><h2>Профиль</h2><p>Ваш вклад в сокращение пищевых отходов</p></header><div class="saqta-app-user"><span class="saqta-app-avatar">S</span><div><b>Гость Sakta</b><small>Демо-профиль</small></div><span>↗</span></div><h3 class="saqta-app-section-title">Ваш вклад</h3><div class="saqta-app-impact"><article><span>♧</span><b>0</b><small>боксов спасено</small></article><article><span>♨</span><b>0 кг</b><small>еды</small></article><article><span>◇</span><b>0 сом</b><small>сэкономлено</small></article><article><span>☁</span><b>0 кг</b><small>CO₂ не попало в атмосферу</small></article></div><div class="saqta-app-menu"><div>♧ <span>Уведомления</span><b>›</b></div><div>♡ <span>Избранное</span><b>›</b></div><div>Язык <span>Русский · Кыргызча</span><b>›</b></div></div><p class="saqta-app-demo-note">Профиль показан как часть концепта приложения.</p>`;
  }
  return `<section class="saqta-app-showcase"><div class="container saqta-showcase-grid"><div class="saqta-showcase-copy"><span class="sk-pill"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/></svg>Бишкек · скидки от 50%</span><h1>Вкусная еда <em>без лишних потерь</em></h1><p class="saqta-lead">Пекарни, кафе и магазины продают то, что не успели продать за день, — боксами со скидкой от 50%. Вы экономите, а хорошая еда не пропадает.</p>${saqtaStores()}<div class="sk-hero-actions"><a class="sk-btn" href="https://sakta.aprd.kg/login" target="_blank" rel="noreferrer">Стать партнёром <span aria-hidden="true">→</span></a><a class="sk-btn sk-btn--ghost saqta-scroll-link" href="#saqta-how-it-works">Как это работает</a></div><p class="sk-enactus">Проект Enactus EC · 04 / 04</p></div><div class="saqta-app-demo"><div class="saqta-app-topline"><span class="saqta-app-brand"><span class="saqta-app-brand-mark">♧</span> SAKTA</span><span class="saqta-app-location">Бишкек <b>⌄</b></span></div><div class="saqta-app-content">${screenContent}</div><nav class="saqta-app-nav" aria-label="Разделы демо-приложения">${tabs.map(([id, icon, label]) => `<button type="button" data-saqta-screen="${id}" class="${saqtaScreen === id ? 'is-active' : ''} ${id === 'map' ? 'is-map-tab' : ''}" aria-current="${saqtaScreen === id ? 'page' : 'false'}"><span>${icon}</span><small>${label}</small></button>`).join('')}</nav></div></div></section>`;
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
          ${teamList('eco-brew', 'ecobrew')}
        </div>
      </section>

      <section class="eco-sdg"><div class="container eco-sdg-inner"><div><span class="eyebrow">Вклад в цели устойчивого развития</span><h2>Меньше отходов.<br />Больше пользы.</h2></div><div class="eco-sdg-badges"><div class="eco-sdg-badge eco-sdg-12"><strong>12</strong><span>Ответственное<br />потребление</span></div><div class="eco-sdg-badge eco-sdg-13"><strong>13</strong><span>Борьба с<br />изменением климата</span></div></div></div></section>

      <section class="eco-cta"><div class="container eco-cta-inner"><div><span class="eyebrow">EcoBrew · Enactus EC</span><h2>Каждому ресурсу — второй шанс.</h2></div><a class="button button-primary" href="#/contacts">Связаться с командой <span aria-hidden="true">↗</span></a></div></section>
    </main>`;
}
const easyGoFaq = [
  ['Чем EasyGO отличается от такси?', 'Такси едет к вам, а потом везёт по вашему маршруту. В EasyGO водитель уже едет по своим делам и берёт попутчиков, которым в ту же сторону. Поэтому он не наматывает лишние километры, а вы платите фиксированную ставку за км.'],
  ['Почему нужно подойти к машине?', 'Чтобы водитель не делал большой крюк. EasyGO подбирает точку посадки рядом с его маршрутом и заранее показывает, сколько до неё идти и когда подъедет машина.'],
  ['Как считается цена?', '25 сом за километр вашего маршрута. Цена показывается до отправки заявки и не меняется из-за спроса. 85% получает водитель, 15% — комиссия сервиса.'],
  ['Как стать водителем?', 'В приложении переключите тумблер на «Водитель», загрузите паспорт, водительское удостоверение, техпаспорт и фото машины, укажите марку, модель, цвет, госномер и число мест. После проверки документов можно публиковать маршрут.'],
  ['Кто видит мои данные и где я нахожусь?', 'Водитель видит ваше имя, точку посадки и рейтинг. Вы видите имя водителя, машину, госномер и где она едет — только во время поездки. Геолокация используется, когда приложение открыто. Мы не продаём данные.'],
  ['Где работает и на каких телефонах?', 'Сейчас — Бишкек. Android и iPhone. Русский, кыргызский и английский — переключаются в приложении.'],
];

function easyGoStores() {
  return `<div class="eg-stores">
    <a class="eg-store" href="https://play.google.com/store/apps/details?id=com.easygo.mobile" target="_blank" rel="noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 3.5v17l9-8.5z" fill="#34d399"/><path d="m13 12 3.2 3L20 12.9c.8-.5.8-1.3 0-1.8L16.2 9z" fill="#facc15"/><path d="M4 3.5 13 12l3.2-3L5.4 2.8C4.8 2.5 4.3 2.8 4 3.5" fill="#60a5fa"/><path d="M4 20.5 13 12l3.2 3-10.8 6.2c-.6.3-1.1 0-1.4-.7" fill="#f87171"/></svg><span><small>Доступно в</small>Google Play</span></a>
    <span class="eg-store is-soon" aria-label="Скоро в App Store"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16.4 12.6c0-2.4 2-3.5 2-3.6-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.2-2.8.8-3.5.8s-1.9-.8-3.1-.8C6.8 7.2 5.3 8.1 4.5 9.6c-1.7 2.9-.4 7.3 1.2 9.7.8 1.2 1.8 2.5 3 2.4 1.2 0 1.7-.8 3.1-.8s1.9.8 3.1.8c1.3 0 2.1-1.2 2.9-2.4.9-1.4 1.3-2.7 1.3-2.8-.1 0-2.7-1-2.7-3.9M14.1 5.6c.6-.8 1.1-1.9 1-3-.9 0-2.1.6-2.7 1.4-.6.7-1.1 1.8-1 2.9 1 .1 2.1-.5 2.7-1.3"/></svg><span><small>Скоро в</small>App Store</span></span>
  </div>`;
}

function easyGoPage() {
  const check = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 12.5 4 4 8-9"/></svg>';
  const compare = ['Довезёт по городу', 'Водитель уже едет в вашу сторону', 'Цена за км известна до заказа', 'Один аккаунт — пассажир и водитель', 'Водитель зарабатывает на своей обычной дороге'];
  return `
    <main id="main" class="easygo-page eg">
      <section class="eg-hero">
        <div class="container eg-hero-grid">
          <div class="eg-hero-copy">
            <div class="eg-brand"><img src="assets/easygo/logo.webp" width="96" height="96" alt=""><span>Easy<b>GO</b></span><em>Проект Enactus EC · 01 / 04</em></div>
            <span class="eg-pill"><i aria-hidden="true"></i>Уже в Google Play · скоро в App Store</span>
            <h1>Нужно ехать — найдите машину по пути.<span>Едете сами — возьмите попутчика.</span></h1>
            <p class="eg-lead">Водитель публикует свой маршрут, EasyGO находит пассажиров, которым в ту же сторону. Вы подходите к машине, едете и платите <b>25 сом за км</b> — цена известна до заказа.</p>
            ${easyGoStores()}
            <ul class="eg-chips"><li>Бишкек</li><li>Один аккаунт — пассажир и водитель</li><li>RU · KG · EN</li></ul>
          </div>
          <div class="eg-phones">
            <figure class="eg-phone eg-phone--back"><img src="assets/easygo/screen-passenger.webp" width="400" height="889" alt="Экран пассажира EasyGO: водитель приедет через 10 минут, машина и госномер"></figure>
            <figure class="eg-phone eg-phone--front"><img src="assets/easygo/screen-driver.webp" width="400" height="889" alt="Экран водителя EasyGO: статус «Вы онлайн» и маршрут на карте Бишкека"></figure>
            <div class="eg-float eg-float--price"><b>25 сом за км</b><span>цена видна до заказа</span></div>
            <div class="eg-float eg-float--share"><b>85% — водителю</b><span>с каждой поездки</span></div>
          </div>
        </div>
      </section>

      <section class="eg-section" id="eg-how">
        <div class="container">
          <div class="eg-head"><span class="eg-kicker">Как это работает</span><h2>Три шага — и вы уже едете.</h2><p>Не нужно ждать, пока машина приедет через весь город. EasyGO ищет водителей, которые и так едут в вашу сторону.</p></div>
          <div class="eg-steps">
            <article><span>01</span><h3>Водитель публикует маршрут</h3><p>Откуда и куда он едет и сколько свободных мест. Статус «онлайн» — только когда ему удобно.</p></article>
            <article><span>02</span><h3>EasyGO находит попутчиков</h3><p>Система сверяет направление, точки посадки и высадки рядом с маршрутом и время подачи. Пассажир видит машины, цену и рейтинг.</p></article>
            <article><span>03</span><h3>Пассажир подходит к машине</h3><p>Водитель принимает заявку, дальше — чат и поездка на карте в реальном времени. После поездки — взаимная оценка.</p></article>
          </div>
        </div>
      </section>

      <section class="eg-section">
        <div class="container eg-why">
          <div class="eg-head"><span class="eg-kicker">Почему это другое</span><h2>Такси везёт вас. EasyGO — едет с вами по пути.</h2><p>Машина, которая и так едет в вашу сторону, не делает лишних километров. Поэтому цена честная, а водитель зарабатывает на дороге, которую всё равно проезжает.</p></div>
          <div class="eg-compare" role="table" aria-label="Сравнение такси и EasyGO">
            <div class="eg-compare-row eg-compare-head" role="row"><span role="columnheader"></span><span role="columnheader">Такси</span><span role="columnheader">EasyGO</span></div>
            ${compare.map((row, i) => `<div class="eg-compare-row" role="row"><span role="rowheader">${row}</span><span role="cell">${i === 0 ? check : '<em aria-label="нет">—</em>'}</span><span role="cell" class="is-eg">${check}</span></div>`).join('')}
          </div>
        </div>
      </section>

      <section class="eg-section" id="eg-plans">
        <div class="container">
          <div class="eg-head eg-head--center"><span class="eg-kicker">Цены</span><h2>Платите за километры, а не за спрос.</h2><p>Одна ставка за километр для всех. Регистрация и поиск машин — бесплатно.</p></div>
          <div class="eg-km" role="group" aria-label="Длина поездки"><button type="button" data-eg-km="5" aria-pressed="true">5 км</button><button type="button" data-eg-km="10" aria-pressed="false">10 км</button><span>25 сом / км</span></div>
          <div class="eg-plans">
            <article class="eg-plan">
              <h3>Пассажир</h3>
              <p class="eg-price"><b data-eg-passenger>125</b> сом</p>
              <small>За поездку <span data-eg-distance>5</span> км · цена видна до заказа</small>
              <ul><li>Машины, которые едут в вашу сторону</li><li>Цена, время подачи и рейтинг водителя заранее</li><li>Чат с водителем и поездка на карте</li><li>Сохранённые адреса: «Дом», «Работа»</li></ul>
              <button class="eg-btn" type="button" data-eg-scroll="eg-download">Скачать бесплатно</button>
            </article>
            <article class="eg-plan is-driver">
              <h3>Водитель <small>Зарабатывайте по пути</small></h3>
              <p class="eg-price"><b data-eg-driver>106</b> сом вам</p>
              <small>85% стоимости · комиссия сервиса 15%</small>
              <ul><li>Публикуете свой маршрут — берёте попутчиков</li><li>Сами принимаете или отклоняете заявки</li><li>Не больше 3 пассажиров — удобно и водителю, и попутчикам</li><li>Выходите «онлайн», когда удобно</li><li>История поездок и рейтинг</li></ul>
              <button class="eg-btn eg-btn--light" type="button" data-eg-scroll="eg-download">Стать водителем</button>
            </article>
          </div>
          <p class="eg-note">Пример расчёта. Итоговая цена считается по маршруту и показывается до отправки заявки.</p>
        </div>
      </section>

      <section class="eg-section">
        <div class="container eg-story">
          <div class="eg-head"><span class="eg-kicker">Зачем Бишкеку EasyGO</span><h2>Меньше пустых мест — меньше пробок.</h2><p>Идея проекта выросла из исследования команды Enactus EC о транспорте Бишкека.</p></div>
          <div class="eg-facts">
            <article><b>700 000+</b><span>автомобилей в городе при пропускной способности около 350 000</span></article>
            <article><b>60–65%</b><span>машин везут только 1–2 человек</span></article>
            <article><b>до 30%</b><span>загрязнения воздуха связано с транспортом</span></article>
          </div>
          <p class="eg-impact">Совместные поездки сокращают число машин на дорогах, пробки, выбросы CO₂ и расходы на транспорт. Проект связан с целями устойчивого развития ООН №11 «Устойчивые города» и №13 «Борьба с изменением климата».</p>
          <div class="eg-team"><h3>Команда проекта</h3>${teamList('easygo', 'easygo')}</div>
        </div>
      </section>

      <section class="eg-section" id="eg-faq">
        <div class="container eg-faq-grid">
          <div class="eg-head"><span class="eg-kicker">FAQ</span><h2>Что спрашивают чаще всего.</h2><p>Ответим в Instagram или по почте — обычно в течение дня.</p></div>
          <div class="eg-faq">${easyGoFaq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>
        </div>
      </section>

      <section class="eg-section eg-final" id="eg-download">
        <div class="container">
          <div class="eg-cta">
            <img src="assets/easygo/logo.webp" width="96" height="96" alt="">
            <h2>Установите EasyGO и поезжайте по пути.</h2>
            <p>Один аккаунт — и пассажир, и водитель. Регистрация по номеру телефона займёт минуту.</p>
            ${easyGoStores()}
          </div>
          <div class="eg-contacts">
            <a href="https://www.instagram.com/easygo_kg_/" target="_blank" rel="noreferrer"><small>Написать в Instagram</small>@easygo_kg_ ↗</a>
            <a href="mailto:easygo.com.kg@gmail.com"><small>Email · для пассажиров, водителей и партнёров</small>easygo.com.kg@gmail.com</a>
            <a href="https://easygo-kg.vercel.app/" target="_blank" rel="noreferrer"><small>Официальный сайт</small>easygo-kg.vercel.app ↗</a>
          </div>
        </div>
      </section>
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

        <div class="sk-marquee" aria-hidden="true"><div>${'<span>Бишкек · скидки от 50%</span><b>✦</b><span>Sakta</span><b>✦</b>'.repeat(6)}</div></div>

        <section class="sk-section sk-boxes">
          <div class="container">
            <div class="sk-head"><span class="sk-kicker">Боксы рядом</span><h2>Сегодня вечером в Бишкеке.</h2><p>Пример того, как выглядят предложения в приложении: заведение, окно выдачи и цена со скидкой.</p></div>
            <div class="sk-box-grid">
              ${[['bakery', 'Пекарня', 'Пакет выпечки', '20:00–21:30', 450, 150, '−67%', 'Сдобные булочки на противне'], ['coffee', 'Кофейня', 'Кофейный бокс', '21:00–22:00', 600, 200, '−67%', 'Круассаны с фисташкой на витрине'], ['ashkana', 'Ашкана', 'Бокс готовой еды', '19:00–20:30', 520, 180, '−65%', 'Выпечка в корзинах на витрине']].map(([img, place, name, time, old, price, off, alt]) => `<article class="sk-box"><figure><img src="assets/saqta/box-${img}.webp" width="640" height="300" alt="${alt}" loading="lazy"><span>${off}</span></figure><div><small>${place} · ${time}</small><h3>${name}</h3><p><s>${old}</s> <b>${price} сом</b></p></div></article>`).join('')}
            </div>
            <ul class="sk-cats"><li>Выпечка</li><li>Готовая еда</li><li>Десерты</li><li>Кофе</li><li>Продукты</li><li class="is-accent">от −50%</li></ul>
          </div>
        </section>

        <section class="sk-section sk-how" id="saqta-how-it-works">
          <div class="container">
            <div class="sk-head sk-head--center"><span class="sk-kicker">Как это работает</span><h2>Четыре шага до вкусной находки.</h2></div>
            <div class="sk-steps">
              <article><span>01</span><div class="sk-step-art"><b>150</b><b>200</b><b>180</b><i></i></div><h3>Найдите бокс рядом</h3><p>Список и карта заведений вокруг вас с боксами на сегодня.</p></article>
              <article><span>02</span><div class="sk-step-art sk-step-art--pay"><small>Бронь 09:58</small><b>Оплатить 150 сом</b></div><h3>Забронируйте и оплатите</h3><p>Бронь держится 10 минут — оплатите прямо в приложении.</p></article>
              <article><span>03</span><div class="sk-step-art sk-step-art--code"><small>Код выдачи</small><b>482 913</b></div><h3>Заберите по QR-коду</h3><p>Приходите в окно выдачи и покажите код — всё быстро.</p></article>
              <article><span>04</span><div class="sk-step-art sk-step-art--done"><small>Вы сэкономили</small><b>300 сом</b></div><h3>Наслаждайтесь</h3><p>Что внутри — сюрприз от заведения, а цена — минимум вдвое ниже.</p></article>
            </div>
          </div>
        </section>

        <section class="sk-section sk-save">
          <div class="container sk-save-grid">
            <div class="sk-head"><span class="sk-kicker">Сколько это экономит</span><h2>Платите меньше половины.</h2><p>Пример: пакет выпечки в пекарне. Цена бокса — всегда не больше половины его обычной стоимости.</p></div>
            <div class="sk-bars" aria-label="Обычная цена 450 сом, с Sakta 150 сом">
              <div><span>Обычно</span><i style="--w:100%"></i><b>450 сом</b></div>
              <div class="is-sakta"><span>С Sakta</span><i style="--w:33.3%"></i><b>150 сом</b></div>
              <p><strong>−67%</strong> · вы экономите 300 сом</p>
            </div>
          </div>
        </section>

        <section class="sk-section sk-why">
          <div class="container">
            <div class="sk-head"><span class="sk-kicker">Зачем это нужно</span><h2>Выгодно вам, бережно к еде.</h2></div>
            <div class="sk-why-grid">
              <article><b>−50%</b><h3>Скидка от 50%</h3><p>Бокс всегда стоит не больше половины его обычной цены.</p></article>
              <article><b>♻</b><h3>Меньше выброшенной еды</h3><p>Свежая еда находит покупателя, а не отправляется в мусор.</p></article>
              <article><b>⌖</b><h3>Рядом и вовремя</h3><p>Заведения у дома или работы, удобное окно выдачи вечером.</p></article>
            </div>
            <p class="sk-fao">По оценке ФАО ООН, в мире теряется или выбрасывается около <b>трети</b> всей произведённой еды.</p>
          </div>
        </section>

        <section class="sk-section sk-sides">
          <div class="container">
            <div class="sk-head sk-head--center"><span class="sk-kicker">Для всех</span><h2>Две стороны, одно приложение.</h2></div>
            <div class="sk-sides-grid">
              <article><h3>Покупателям</h3><ul><li>Еда из любимых мест со скидкой от 50%</li><li>Оплата в приложении и выдача по QR-коду</li><li>Отмена не позже чем за 2 часа до выдачи — с возвратом денег</li><li>Жалоба в течение 24 часов, если что-то не так</li></ul></article>
              <article class="is-green"><h3>Заведениям</h3><ul><li>Выручка с того, что раньше списывалось</li><li>Новые гости, которые потом возвращаются</li><li>Расписание: боксы публикуются сами каждый день</li><li>Кабинет на телефоне: заказы, выдача по QR, статистика</li></ul></article>
            </div>
          </div>
        </section>

        <section class="sk-section sk-partners">
          <div class="container sk-partner-grid">
            <div class="sk-head"><span class="sk-kicker">Для ресторанов, кафе и пекарен</span><h2>Ваши излишки — это выручка.</h2><p>Подключение бесплатное. Вы сами решаете, сколько боксов, по какой цене и когда их выдавать.</p>
              <div class="sk-hero-actions"><a class="sk-btn" href="https://sakta.aprd.kg/login" target="_blank" rel="noreferrer">Подать заявку <span aria-hidden="true">→</span></a><a class="sk-btn sk-btn--ghost" href="https://sakta.aprd.kg/login" target="_blank" rel="noreferrer">Войти в кабинет</a></div></div>
            <ol class="sk-partner-steps"><li><b>1</b><span>Подайте заявку — 5 минут</span></li><li><b>2</b><span>Мы проверим её за 1–2 рабочих дня</span></li><li><b>3</b><span>Публикуйте боксы и принимайте заказы</span></li></ol>
            <div class="sk-model"><article><span>Подключение</span><strong>0 сом</strong><p>Без платы и подписки.</p></article><article><span>С продажи</span><strong>15%</strong><p>Комиссия только с проданного заказа.</p></article><article><span>Для покупателя</span><strong>−50%+</strong><p>Скидка на каждый бокс.</p></article></div>
          </div>
        </section>

        <section class="sk-section sk-proof">
          <div class="container">
            <div class="sk-head"><span class="sk-kicker">Проверка идеи · Enactus EC</span><h2>С чего начинала команда.</h2><p>Перед запуском команда провела опрос жителей Бишкека и собрала базу заведений.</p></div>
            <div class="sk-stats"><article><strong>420</strong><span>жителей участвовали в опросе</span></article><article><strong>90%</strong><span>поддержали идею</span></article><article><strong>84%</strong><span>готовы покупать бокс за 200 сом</span></article><article><strong>126</strong><span>заведений в базе для подключения</span></article></div>
          </div>
        </section>

        <section class="sk-section sk-team">
          <div class="container">
            <div class="sk-head"><span class="sk-kicker">Команда Sakta</span><h2>Люди за проектом.</h2><p>Студенты Enactus Engineering College, которые развивают Sakta.</p></div>
            ${teamList('saqta', 'sakta')}
          </div>
        </section>

        <section class="sk-section sk-faq-wrap">
          <div class="container sk-faq-grid">
            <div class="sk-head"><span class="sk-kicker">Вопросы</span><h2>Частые вопросы.</h2><p>Не нашли ответ? Напишите на <a href="mailto:sakta@aprd.kg">sakta@aprd.kg</a>.</p></div>
            <div class="sk-faq">${saqtaFaq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>
          </div>
        </section>

        <section class="sk-final">
          <div class="container">
            <img src="assets/saqta/logo.svg" width="72" height="72" alt="">
            <h2>Начните экономить на вкусной еде.</h2>
            <p>Приложение Sakta — в App Store и Google Play.</p>
            ${saqtaStores('is-center')}
            <div class="sk-contacts"><a href="mailto:sakta@aprd.kg"><small>Связаться с нами</small>sakta@aprd.kg</a><a href="https://sakta.aprd.kg/" target="_blank" rel="noreferrer"><small>Официальный сайт</small>sakta.aprd.kg ↗</a><a href="https://sakta.aprd.kg/login" target="_blank" rel="noreferrer"><small>Для заведений</small>Кабинет партнёра ↗</a></div>
          </div>
        </section>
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

        <section class="keepo-team">
          <div class="container">
            <div class="keepo-section-heading"><div><span class="keepo-kicker">Команда KEEPO</span><h2>Люди за проектом.</h2></div><p>Студенты Enactus Engineering College, которые развивают KEEPO.</p></div>
            ${teamList('keepo', 'keepo')}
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
          <a class="contact-card" href="https://wa.me/996226083646?text=%D0%97%D0%B4%D1%80%D0%B0%D0%B2%D1%81%D1%82%D0%B2%D1%83%D0%B9%D1%82%D0%B5%21%20%D0%A5%D0%BE%D1%87%D1%83%20%D1%83%D0%B7%D0%BD%D0%B0%D1%82%D1%8C%20%D0%BE%20Enactus%20EC" target="_blank" rel="noreferrer"><span>Написать в WhatsApp</span><strong>022 608 3646 <span aria-hidden="true">↗</span></strong></a>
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
    projects: [['↗', 'EasyGO'], ['✳', 'EcoBrew'], ['⌖', 'KEEPO'], ['◇', 'Sakta']],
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
  const themeSelect = document.querySelector('[data-theme-select]');
  if (themeSelect) {
    themeSelect.value = document.documentElement.dataset.themePreference || 'system';
    themeSelect.addEventListener('change', () => {
      try { localStorage.setItem('enactus-theme', themeSelect.value); } catch { /* Тема применяется и без хранилища. */ }
      applyTheme(themeSelect.value);
    });
  }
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
    advisorDialog.querySelector('[data-advisor-role]').textContent = profile.title || profile.role;
    advisorDialog.querySelector('[data-advisor-title]').textContent = profile.fullName || profile.name;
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
      note.textContent = `${profile.summary}. Краткая история появится, когда команда добавит информацию.`;
      details.append(note);
    }
    advisorDialog.showModal();
  }));
  document.querySelector('[data-advisor-close]')?.addEventListener('click', () => advisorDialog?.close());
  advisorDialog?.addEventListener('click', (event) => { if (event.target === advisorDialog) advisorDialog.close(); });
  document.querySelectorAll('[data-eg-scroll]').forEach((button) => button.addEventListener('click', () => document.getElementById(button.dataset.egScroll)?.scrollIntoView({ behavior: 'smooth' })));
  document.querySelectorAll('[data-eg-km]').forEach((button) => button.addEventListener('click', () => {
    const km = Number(button.dataset.egKm);
    document.querySelectorAll('[data-eg-km]').forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
    const fare = km * 25;
    document.querySelector('[data-eg-passenger]').textContent = fare;
    document.querySelector('[data-eg-driver]').textContent = Math.floor(fare * 0.85);
    document.querySelector('[data-eg-distance]').textContent = km;
  }));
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

function applyTheme(preference) {
  const dark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  document.documentElement.dataset.themePreference = preference;
  document.documentElement.dataset.theme = preference === 'system' ? (dark ? 'dark' : 'light') : preference;
}
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => applyTheme(document.documentElement.dataset.themePreference || 'system'));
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

