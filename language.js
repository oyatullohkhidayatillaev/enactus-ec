(() => {
  const copy = {
    'Присоединиться': ['Join us', 'Кошулуу'], 'Вся команда': ['Whole team', 'Бүт команда'], 'Все проекты': ['All projects', 'Бардык долбоорлор'],
    'Команда Enactus EC': ['The Enactus EC team', 'Enactus EC командасы'], 'Наша команда': ['Our team', 'Биздин команда'],
    'Капитан, вице-капитаны, советники и три направления, которые усиливают проекты.': ['Captain, vice-captains, advisors and three departments that strengthen our projects.', 'Капитан, вице-капитандар, кеңешчилер жана долбоорлорду күчөткөн үч багыт.'],
    'Четыре студенческих проекта — от совместных поездок до спасения свежей еды.': ['Four student projects, from ride sharing to rescuing fresh food.', 'Төрт студенттик долбоор — чогуу саякаттоодон баштап жаңы тамакты сактап калууга чейин.'],
    'Четыре проекта Enactus EC': ['Four Enactus EC projects', 'Enactus EC төрт долбоору'], 'Enactus EC в цифрах': ['Enactus EC in numbers', 'Enactus EC сандар менен'],
    'Каждая роль усиливает проекты Enactus EC.': ['Every role strengthens Enactus EC projects.', 'Ар бир роль Enactus EC долбоорлорун күчөтөт.'],
    'Жизнь команды': ['Team life', 'Команданын жашоосу'], 'На сцене': ['On stage', 'Сахнада'], 'На трибунах': ['In the stands', 'Трибунада'], 'В горах': ['In the mountains', 'Тоодо'],
    'Подробнее о проекте →': ['Learn more →', 'Кененирээк →'], 'Мы в соцсетях': ['Follow us', 'Социалдык тармактарда'], 'Телефон команды': ['Team phone', 'Команданын телефону'],
    'Наверх': ['Back to top', 'Жогору'], 'Студенческая команда Engineering College. Студенты создают решения для жизни.': ['Engineering College student team. Students build solutions for everyday life.', 'Engineering College студенттик командасы. Студенттер жашоо үчүн чечимдерди түзүшөт.'],
    'Мобильное приложение': ['Mobile app', 'Мобилдик тиркеме'], 'Экологичный продукт': ['Eco-friendly product', 'Экологиялык продукт'], 'Технологический проект': ['Technology project', 'Технологиялык долбоор'], 'Сокращение пищевых отходов': ['Food waste reduction', 'Тамак-аш калдыктарын азайтуу'],
    'Сервис совместных поездок для снижения пробок и выбросов в Бишкеке.': ['A ride-sharing service to cut traffic and emissions in Bishkek.', 'Бишкекте тыгындарды жана булганууну азайтуу үчүн чогуу саякаттоо кызматы.'],
    'Кофейный жмых и яичная скорлупа превращаются в натуральное удобрение.': ['Coffee grounds and eggshells become a natural fertilizer.', 'Кофе калдыгы жана жумуртка кабыгы табигый жер семирткичке айланат.'],
    'Носимое устройство и приложение, чтобы быстро позвать на помощь.': ['A wearable device and app to call for help quickly.', 'Тез жардам чакыруу үчүн тагынуучу түзмөк жана тиркеме.'],
    'Свежая еда из кафе и пекарен со скидкой от 50% — и меньше еды впустую.': ['Fresh food from cafés and bakeries at 50%+ off, and less food wasted.', 'Кафе жана наабайканалардан 50%дан ашык арзандатуу менен жаңы тамак — жана азыраак ысырап.'],
    'Разработка': ['In development', 'Иштелип чыгууда'], 'Первые продажи': ['First sales', 'Алгачкы сатуулар'], 'Концепция': ['Concept', 'Концепция'], 'MVP · подготовка пилота': ['MVP · preparing a pilot', 'MVP · пилотко даярдык'],
    'Безопасность, когда она нужна': ['Safety when you need it', 'Керек кезде коопсуздук'], 'Хорошая еда не пропадает': ['Good food does not go to waste', 'Жакшы тамак ысырап болбойт'],
    'Достижения': ['Achievements', 'Жетишкендиктер'],
    'Наши достижения': ['Our achievements', 'Биздин жетишкендиктер'],
    'Первый год.': ['First year.', 'Биринчи жыл.'],
    'Две номинации.': ['Two nominations.', 'Эки номинация.'],
    'Две номинации уже в первый год': ['Two nominations in our first year', 'Биринчи жылы эле эки номинация'],
    'Уже в первый год Enactus EC команда получила награду «Прорыв года», а её академический эдвайзер был отмечен в отдельной номинации.': ['In its first year, Enactus EC received the “Breakthrough of the Year” award, and its academic advisor was recognized in a separate category.', 'Enactus EC командасы биринчи жылы эле «Жылдын жетишкендиги» сыйлыгын алды, ал эми анын академиялык кеңешчиси өзүнчө номинацияда белгиленди.'],
    'Награда команды': ['Team award', 'Команданын сыйлыгы'],
    'Номинация советника': ['Advisor nomination', 'Кеңешчинин номинациясы'],
    '«Прорыв года»': ['“Breakthrough of the Year”', '«Жылдын жетишкендиги»'],
    '«Лучший академический эдвайзер года»': ['“Best Academic Advisor of the Year”', '«Жылдын мыкты академиялык кеңешчиси»'],
    '«Прорыв года» и «Лучший академический эдвайзер года»': ['“Breakthrough of the Year” and “Best Academic Advisor of the Year”', '«Жылдын жетишкендиги» жана «Жылдын мыкты академиялык кеңешчиси»'],
    'За активность, инновационный подход и стремление создавать проекты с реальным потенциалом.': ['For initiative, an innovative approach, and a commitment to building projects with real potential.', 'Жигердүүлүгү, жаңычыл мамилеси жана келечеги бар долбоорлорду түзүүгө умтулуусу үчүн.'],
    'На EXPO 2026 академический эдвайзер Enactus EC был отмечен в этой номинации.': ['The Enactus EC academic advisor was recognized in this category at EXPO 2026.', 'Enactus EC командасынын академиялык кеңешчиси EXPO 2026да ушул номинацияда белгиленди.'],
    'Команда': ['Team', 'Команда'], 'Проекты': ['Projects', 'Долбоорлор'], 'Связаться': ['Contact', 'Байланыш'],
    'Связаться с командой': ['Contact the team', 'Команда менен байланышуу'], 'Контакты': ['Contacts', 'Байланыш'],
    'Главная': ['Home', 'Башкы бет'], 'Наши проекты': ['Our projects', 'Долбоорлорубуз'], 'Познакомиться с командой': ['Meet the team', 'Команда менен таанышуу'],
    'Создаём': ['We create', 'Биз жаратабыз'], 'решения, которые': ['solutions that', 'алдыга жылдырган'], 'двигают вперёд.': ['move forward.', 'алдыга жылат.'],
    'двигаются вперёд.': ['move forward.', 'алдыга жылат.'],
    'Мы — студенческая команда Enactus EC. Создаём проекты, которые помогают улучшать жизнь людей и студентов.': ['We are the Enactus EC student team. We build projects that help improve the lives of people and students.', 'Биз Enactus EC студенттик командабыз. Адамдардын жана студенттердин жашоосун жакшыртууга жардам берген долбоорлорду түзөбүз.'],
    'проекта': ['projects', 'долбоор'], 'направления': ['departments', 'багыт'], 'лидера': ['leaders', 'лидер'], 'советника': ['advisors', 'кеңешчи'],
    'Студенты колледжа и университета': ['College and university students', 'Колледждин жана университеттин студенттери'],
    'Люди': ['People', 'Адамдар'], 'Планета': ['Planet', 'Планета'], 'Процветание': ['Prosperity', 'Гүлдөнүү'], 'Предпринимательские действия ради других': ['Entrepreneurial action for others', 'Башкалар үчүн ишкердик аракет'], 'Инженерное мышление': ['Engineering mindset', 'Инженердик ой жүгүртүү'], 'Проекты с пользой': ['Projects that make a difference', 'Пайдалуу долбоорлор'],
    'Команда в действии': ['The team in action', 'Команда иш үстүндө'], 'Три направления.': ['Three departments.', 'Үч багыт.'], 'Одна команда.': ['One team.', 'Бир команда.'],
    'Наведите на строку, чтобы увидеть, чем занимается направление. Каждая роль усиливает проекты Enactus EC.': ['Hover over a row to learn what each department does. Every role strengthens Enactus EC projects.', 'Багыттын ишин көрүү үчүн саптын үстүнө алып барыңыз. Ар бир роль Enactus EC долбоорлорун күчөтөт.'],
    'Рассказывает о команде, проектах и результатах — от публикаций до презентаций.': ['Shares the team, its projects and results, from posts to presentations.', 'Команда, долбоорлор жана жыйынтыктар тууралуу посттордон презентацияларга чейин айтып берет.'],
    'Помогает участникам сотрудничать, расти и поддерживать здоровую работу команды.': ['Helps members collaborate, grow and build a healthy team culture.', 'Катышуучуларга кызматташууга, өнүгүүгө жана команданын ынтымактуу иштешине жардам берет.'],
    'Ищет ресурсы и партнёрства, которые помогают студенческим проектам развиваться.': ['Finds resources and partnerships that help student projects grow.', 'Студенттик долбоорлордун өнүгүшүнө жардам берген ресурстарды жана өнөктөштөрдү табат.'],
    'Проекты Enactus EC': ['Enactus EC projects', 'Enactus EC долбоорлору'], 'Идеи, которые': ['Ideas that', 'Идеялар'],
    'Познакомьтесь с проектами команды. Подробные описания и результаты добавим после подтверждения информации.': ['Explore the team projects. Detailed descriptions and results will be added once confirmed.', 'Команданын долбоорлору менен таанышыңыз. Толук маалымат жана жыйынтыктар такталгандан кийин кошулат.'],
    'О проекте': ['About the project', 'Долбоор жөнүндө'], 'От замысла к действию': ['From idea to action', 'Ойдон ишке'],
    'Как идея становится проектом.': ['How an idea becomes a project.', 'Идея кантип долбоорго айланат.'],
    'Понятный маршрут помогает связать важную задачу с работающим решением.': ['A clear process connects an important challenge with a practical solution.', 'Так жол маанилүү маселени иштей турган чечим менен байланыштырууга жардам берет.'],
    'Замечаем задачу': ['We identify a need', 'Маселени аныктайбыз'], 'Разбираемся, кому и почему нужна помощь.': ['We learn who needs help and why.', 'Кимге жана эмне үчүн жардам керек экенин түшүнөбүз.'],
    'Развиваем идею': ['We develop the idea', 'Идеяны өнүктүрөбүз'], 'Обсуждаем, каким может быть полезное решение.': ['We explore what a useful solution could look like.', 'Пайдалуу чечим кандай болушу мүмкүн экенин талкуулайбыз.'],
    'Действуем вместе': ['We take action together', 'Бирге аракет кылабыз'], 'Работаем над проектом и делимся его развитием.': ['We work on the project and share its progress.', 'Долбоордун үстүндө иштеп, өнүгүүсү менен бөлүшөбүз.'],
    'Наш подход': ['Our approach', 'Биздин ыкма'], 'Принципы в каждом проекте.': ['Our principles in every project.', 'Ар бир долбоордогу принциптер.'],
    'Практика': ['Practice', 'Практика'], 'Сотрудничество': ['Collaboration', 'Кызматташтык'], 'Инициатива': ['Initiative', 'Демилге'], 'Польза': ['Impact', 'Пайда'],
    'Войти в команду': ['Join the team', 'Командага кошулуу'], 'Как стать частью Enactus EC.': ['How to become part of Enactus EC.', 'Enactus EC командасынын мүчөсү болуу жолдору.'],
    'Начать можно с простого разговора. Расскажем о проектах и поможем найти подходящую роль.': ['Start with a conversation. We can tell you about our projects and help find a role that fits.', 'Маектешүүдөн баштасаңыз болот. Долбоорлор тууралуу айтып, ылайыктуу ролду табууга жардам беребиз.'],
    'Свяжись с нами': ['Get in touch', 'Биз менен байланыш'], 'Напиши в Instagram или позвони команде.': ['Message us on Instagram or call the team.', 'Instagram аркылуу жаз же командага чал.'],
    'Расскажи о себе': ['Tell us about yourself', 'Өзүң жөнүндө айтып бер'], 'Поделись интересами, навыками и идеями.': ['Share your interests, skills and ideas.', 'Кызыгууларың, жөндөмдөрүң жана идеяларың менен бөлүш.'],
    'Выбери направление': ['Choose a department', 'Багытты танда'], 'Познакомься с участниками и присоединяйся к работе.': ['Meet the members and join the work.', 'Катышуучулар менен таанышып, ишке кошул.'],
    'Связаться с командой': ['Contact the team', 'Команда менен байланышуу'], 'О нас': ['About us', 'Биз жөнүндө'],
    'Учимся создавать решения вместе.': ['We learn to build solutions together.', 'Чечимдерди бирге түзүүнү үйрөнөбүз.'],
    'Enactus EC объединяет студентов, которые хотят применять знания на практике. В команде можно развивать идеи, работать над проектами и учиться сотрудничать.': ['Enactus EC brings together students who want to put their knowledge into practice. The team is a place to develop ideas, work on projects and learn to collaborate.', 'Enactus EC билимдерин иш жүзүндө колдонгусу келген студенттерди бириктирет. Командада идеяларды өнүктүрүп, долбоорлордун үстүндө иштеп, кызматташууну үйрөнүүгө болот.'],
    'Узнать о команде': ['Learn about the team', 'Команда тууралуу билүү'], 'Вместе сильнее': ['Stronger together', 'Бирге күчтүүбүз'],
    'Хочешь узнать о команде или связаться с нами?': ['Want to learn about the team or get in touch?', 'Команда тууралуу билгиң келеби же биз менен байланышкың келеби?'],
    'Наши контакты': ['Contact us', 'Биздин байланыштар'], 'Люди Enactus EC': ['The people of Enactus EC', 'Enactus EC командасы'],
    'Команда, которая превращает идеи в действия.': ['A team that turns ideas into action.', 'Идеяларды ишке ашырган команда.'],
    'Руководство': ['Leadership', 'Жетекчилик'], 'Студенческое лидерство': ['Student leadership', 'Студенттик лидерлик'],
    'Капитан и вице-капитан помогают команде двигаться к общим целям.': ['The captain and vice-captain help the team move toward shared goals.', 'Капитан жана вице-капитан командага жалпы максаттарга жетүүгө жардам берет.'],
    'Капитан команды': ['Team captain', 'Команда капитаны'], 'Вице-капитан': ['Vice-captain', 'Вице-капитан'],
    'Подразделение Enactus EC': ['Enactus EC department', 'Enactus EC бөлүмү'], 'Чем занимается направление': ['What this department does', 'Бул багыт эмне менен алектенет'],
    'Часть студенческой команды Enactus EC.': ['Part of the Enactus EC student team.', 'Enactus EC студенттик командасынын бөлүгү.'],
    'Вся команда': ['Meet the team', 'Команда'], 'Контакты команды': ['Contact the team', 'Команда менен байланыш'], 'На связи': ['Get in touch', 'Байланыш'],
    'Давайте познакомимся.': ['Let’s get to know each other.', 'Келгиле, таанышалы.'], 'Написать в WhatsApp': ['Message us on WhatsApp', 'WhatsApp аркылуу жазуу'], 'Позвонить команде': ['Call the team', 'Командага чалуу'],
    'Частые вопросы.': ['Frequently asked questions.', 'Көп берилүүчү суроолор.'], 'Кто может присоединиться к Enactus EC?': ['Who can join Enactus EC?', 'Enactus EC командасына ким кошула алат?'],
    'Нужно ли уже иметь опыт?': ['Do I need prior experience?', 'Мурунку тажрыйба керекпи?'], 'В каком направлении можно участвовать?': ['Which department can I join?', 'Кайсы багытка катышсам болот?'],
    'Открыть меню': ['Open menu', 'Менюну ачуу'], 'Закрыть': ['Close', 'Жабуу'], 'Наверх ': ['Back to top ', 'Жогору '],
    'Общий обзор Enactus EC': ['Enactus EC overview', 'Enactus EC жөнүндө'],
    'Поддержка развития проектов': ['Project development support', 'Долбоорлорду өнүктүрүүгө колдоо'],
    'Знакомство и образование': ['Background and education', 'Өмүр баяны жана билими'], 'Путь к Enactus': ['The path to Enactus', 'Enactus жолунда'],
    'Работа в команде': ['Working with the team', 'Командадагы иш'], 'Международный опыт Enactus': ['Enactus on the international stage', 'Enactus эл аралык деңгээлде'],
    'После Enactus': ['After Enactus', 'Enactusтан кийин'], 'Бизнес-адвайзер': ['Business advisor', 'Бизнес-кеңешчи'], 'Академический адвайзер': ['Academic advisor', 'Академиялык кеңешчи'],
    'Подразделение Enactus EC': ['Enactus EC department', 'Enactus EC бөлүмү'], 'Медиа-отдел · Public Relations': ['Media · Public Relations', 'Медиа · коомчулук менен байланыш'],
    'Медиа-отдел формирует публичный образ Enactus EC и рассказывает о проектах и результатах команды.': ['The media department shapes Enactus EC’s public image and shares the team’s projects and results.', 'Медиа бөлүмү Enactus ECтин коомдук образын калыптандырып, команданын долбоорлору жана жыйынтыктары тууралуу айтып берет.'],
    'Команда координирует публикации, создаёт фото- и видеоматериалы, готовит презентации и оценивает отклик аудитории.': ['The team coordinates posts, creates photo and video content, prepares presentations and tracks audience response.', 'Команда жарыяларды координациялап, фото-видео материалдарды даярдайт, презентацияларды түзөт жана аудиториянын пикирин байкайт.'],
    'Фамилии участников добавим, когда команда их предоставит.': ['Members’ full names will be added when confirmed by the team.', 'Команда тактагандан кийин катышуучулардын толук аты-жөнү кошулат.'],
    'Фамилии участников добавим позже, когда команда их предоставит.': ['Members’ full names will be added once confirmed by the team.', 'Команда тактагандан кийин катышуучулардын толук аты-жөнү кошулат.'],
    'Управление проектом': ['Project management', 'Долбоорду башкаруу'], 'Full-stack разработка': ['Full-stack development', 'Full-stack иштеп чыгуу'], 'Дизайн': ['Design', 'Дизайн'], 'Дизайнер': ['Designer', 'Дизайнер'], 'Маркетолог': ['Marketer', 'Маркетолог'], 'Контроль качества': ['Quality control', 'Сапатты көзөмөлдөө'], 'Команда проекта': ['Project team', 'Долбоордун командасы'], 'Координатор проекта': ['Project coordinator', 'Долбоордун координатору'], 'Координатор медиа-отдела': ['Media department coordinator', 'Медиа бөлүмүнүн координатору'], 'Видеограф и видеомонтажёр': ['Videographer and video editor', 'Видеограф жана видеомонтаждоочу'],
    'Участники — студенты инженерного колледжа и университета.': ['Members are students of the engineering college and university.', 'Катышуучулар инженердик колледждин жана университеттин студенттери.'],
    'Направление помогает искать ресурсы и партнёрскую поддержку для развития студенческих проектов.': ['This department finds resources and partners to support student projects.', 'Бул багыт студенттик долбоорлорду өнүктүрүү үчүн ресурстарды жана өнөктөштөрдү табат.'],
    'Ресурсы и партнёрства': ['Resources and partnerships', 'Ресурстар жана өнөктөштүк'], 'Помогаем идеям двигаться вперёд.': ['Helping ideas move forward.', 'Идеялардын алдыга жылышына жардам беребиз.'],
    'Устойчивые проекты требуют планирования, сотрудничества и ответственного отношения к ресурсам.': ['Sustainable projects need planning, collaboration and responsible use of resources.', 'Туруктуу долбоорлор пландоону, кызматташууну жана ресурстарга жоопкерчиликтүү мамилени талап кылат.'],
    'Партнёрство': ['Partnership', 'Өнөктөштүк'], 'Находить общие цели': ['Find shared goals', 'Жалпы максаттарды табуу'],
    'Искать организации и людей, которым близка идея проекта и сотрудничества со студентами.': ['Find organizations and people who share the project’s goals and value working with students.', 'Долбоордун максатын колдогон жана студенттер менен иштешүүгө кызыккан уюмдарды жана адамдарды табуу.'],
    'Поддерживать проекты': ['Support projects', 'Долбоорлорду колдоо'], 'Продумывать, какие ресурсы необходимы для развития инициатив команды.': ['Plan which resources the team’s initiatives need to grow.', 'Команданын демилгелерин өнүктүрүүгө кандай ресурстар керек экенин пландоо.'],
    'Планирование': ['Planning', 'Пландоо'], 'Работать прозрачно': ['Work transparently', 'Ачык иштөө'],
    'Планировать работу с партнёрами и ресурсами ответственно и понятно.': ['Plan partner and resource work responsibly and clearly.', 'Өнөктөштөр жана ресурстар менен иштөөнү жоопкерчиликтүү жана так пландоо.'],
    'Это общее описание fundraising-направления. Партнёров, результаты, конкретные задачи и состав подразделения добавим после подтверждения командой.': ['This is an overview of the fundraising department. Partners, results, specific tasks and members will be added after the team confirms the details.', 'Бул фандрайзинг багытынын жалпы сүрөттөлүшү. Өнөктөштөр, жыйынтыктар, тапшырмалар жана катышуучулар команда тактагандан кийин кошулат.'],
    'Идеи Enactus EC': ['Enactus EC ideas', 'Enactus EC идеялары'], 'Проекты, которые растут из идей.': ['Projects that grow from ideas.', 'Идеялардан жаралган долбоорлор.'],
    'Четыре проекта студенческой команды. Описания и результаты добавим, когда команда подтвердит материалы.': ['Four projects from the student team. Descriptions and results will be added after the team confirms the details.', 'Студенттик команданын төрт долбоору. Сүрөттөмөлөр жана жыйынтыктар команда тактагандан кийин кошулат.'],
    'Идеи Enactus EC': ['Enactus EC ideas', 'Enactus EC идеялары'], 'Проекты, которые растут из идей.': ['Projects growing from ideas.', 'Идеялардан өскөн долбоорлор.'],
    'Четыре проекта студенческой команды. Описания и результаты добавим, когда команда подтвердит материалы.': ['Four student team projects. Descriptions and results will be added after the team confirms the details.', 'Студенттик команданын төрт долбоору. Сүрөттөмөлөр жана жыйынтыктар команда тактагандан кийин кошулат.'],
    'Открыть страницу': ['Explore project', 'Долбоорду көрүү'], 'Мобильное приложение и цифровой продукт.': ['A mobile app and digital product.', 'Мобилдик тиркеме жана санариптик продукт.'],
    'Кофейный жмых получает новую роль.': ['Coffee grounds find a new purpose.', 'Кофе калдыктары жаңы максатта колдонулат.'], 'Технологии безопасности и связи.': ['Safety and communication technology.', 'Коопсуздук жана байланыш технологиялары.'],
    'Свежая еда со скидкой и меньше отходов.': ['Fresh food at a discount, with less waste.', 'Арзандатылган жаңы азык-түлүк жана азыраак ысырап.'],
    'Свежая еда со скидкой': ['Fresh food at a discount', 'Арзандатылган жаңы азык-түлүк'], 'Сокращение пищевых отходов': ['Reducing food waste', 'Тамак-аш калдыктарын азайтуу'],
    'Устойчивое развитие': ['Sustainable development', 'Туруктуу өнүгүү'], 'Подробности проекта': ['Project details', 'Долбоор тууралуу маалымат'],
    'Карточка проекта': ['Project card', 'Долбоор картасы'], 'Кратко о проекте': ['Project overview', 'Долбоор жөнүндө'], 'Главное — на одной странице.': ['Everything on one page.', 'Негизги маалымат бир бетте.'],
    'Тип': ['Type', 'Түрү'], 'Номер': ['Number', 'Номери'], 'Статус': ['Status', 'Абалы'], 'Ещё проекты команды': ['More team projects', 'Команданын башка долбоорлору'], 'Другие идеи Enactus EC.': ['More Enactus EC ideas.', 'Enactus ECтин башка идеялары.'], 'Все проекты': ['All projects', 'Бардык долбоорлор'],
    'ИДЕЯ': ['IDEA', 'ИДЕЯ'], 'ЗАДАЧА': ['CHALLENGE', 'МАСЕЛЕ'], 'АУДИТОРИЯ': ['AUDIENCE', 'АУДИТОРИЯ'], 'УЧАСТНИКИ': ['TEAM', 'КАТЫШУУЧУЛАР'],
    'Мобильное приложение': ['Mobile application', 'Мобилдик тиркеме'], 'Разработка': ['In development', 'Иштелип чыгууда'], 'Команда развивает цифровой продукт и его функции.': ['The team is developing a digital product and its features.', 'Команда санариптик продуктту жана анын функцияларын иштеп чыгууда.'], 'Подробности задачи команда добавит после согласования.': ['The team will add challenge details after confirming them.', 'Маселенин чоо-жайы такталгандан кийин кошулат.'], 'Подробности об аудитории уточняются.': ['Audience details are being confirmed.', 'Аудитория тууралуу маалымат такталууда.'], 'Состав проекта скоро появится на странице.': ['Project team details will be added soon.', 'Долбоордун курамы жакында кошулат.'],
    'Раздел готовится. Информация будет добавлена командой.': ['This section is in progress. The team will add more information soon.', 'Бул бөлүм даярдалып жатат. Команда маалыматты кийин кошот.'],
    'На главную': ['Home', 'Башкы бет'], 'Разделы': ['Sections', 'Бөлүмдөр'], 'Направления': ['Departments', 'Багыттар'],
    'Связаться с командой': ['Contact the team', 'Команда менен байланышуу'], 'Наверх': ['Back to top', 'Жогору'],
    'Три шага до первого проекта.': ['Three steps to your first project.', 'Биринчи долбоорго үч кадам.'],
    'Никакой сложной анкеты — начни с разговора.': ['No complicated forms — just start with a conversation.', 'Татаал анкета жок — жөн гана сүйлөшүүдөн башта.'],
    'Напиши или позвони': ['Message or call us', 'Жаз же чал'], 'Познакомься': ['Get to know us', 'Биз менен тааныш'],
    'Выбери направление': ['Choose a department', 'Багытты танда'], 'Частые вопросы': ['Frequently asked questions', 'Көп берилүүчү суроолор'],
    'Нет. В команде можно учиться, пробовать разные задачи и развивать навыки на практике.': ['No. You can learn, try different tasks and build skills through practice.', 'Жок. Командада үйрөнүп, ар кандай тапшырмаларды сынап, көндүмдөрдү практикада өнүктүрсө болот.'],
    'Enactus EC — студенческая команда инженерного колледжа. Узнайте о команде, её направлениях и проектах.': ['Enactus EC is the student team of the engineering college. Learn about the team, its departments and projects.', 'Enactus EC — инженердик колледждин студенттик командасы. Команда, багыттар жана долбоорлор тууралуу билип алыңыз.'],
    'ENGINEERING COLLEGE': ['ENGINEERING COLLEGE', 'ИНЖЕНЕРДИК КОЛЛЕДЖ'], 'Фандрайзинг': ['Fundraising', 'Каражат тартуу'], 'Фандрайзинг-отдел': ['Fundraising department', 'Каражат тартуу бөлүмү'],
    'Enactus Engineering College · Кыргызстан': ['Enactus Engineering College · Kyrgyzstan', 'Enactus инженердик колледжи · Кыргызстан'],
    'Human Resources': ['Human Resources', 'Адам ресурстары'], 'HR Coordinator': ['HR Coordinator', 'HR координатору'], 'Deputy Coordinator': ['Deputy Coordinator', 'Координатордун орун басары'],
    'HR Specialist': ['HR Specialist', 'HR адиси'], 'HR Assistant': ['HR Assistant', 'HR жардамчысы'], 'HR Online Coordinator': ['HR Online Coordinator', 'Онлайн иш боюнча HR координатору'],
    'Направление помогает участникам знакомиться с командой, взаимодействовать друг с другом и делиться обратной связью.': ['The HR department helps members connect, work together and share feedback.', 'HR багыты катышуучуларга команда менен таанышууга, чогуу иштөөгө жана пикир бөлүшүүгө жардам берет.'],
    'Четыре проекта студенческой команды. Описания и результаты добавим, когда команда подтвердит материалы.': ['Four projects from the student team. Descriptions and results will be added after the team confirms the details.', 'Студенттик команданын төрт долбоору. Сүрөттөмөлөр жана жыйынтыктар команда тактагандан кийин кошулат.'],
    'Студенты инженерного колледжа и университета объединяются, чтобы учиться, сотрудничать и создавать полезные проекты.': ['Students from the engineering college and university come together to learn, collaborate and create useful projects.', 'Инженердик колледждин жана университеттин студенттери үйрөнүү, кызматташуу жана пайдалуу долбоорлорду түзүү үчүн биригишет.'],
    'Свежая еда и меньше отходов.': ['Fresh food and less waste.', 'Жаңы азык-түлүк жана азыраак калдыктар.'],
    'Спасаем свежую еду и помогаем покупать её выгоднее.': ['We save fresh food and make it more affordable.', 'Жаңы азык-түлүктү сактап, аны жеткиликтүү баада алууга жардам беребиз.'],
    'Познакомьтесь с проектом Enactus EC.': ['Discover this Enactus EC project.', 'Enactus EC долбоору менен таанышыңыз.'],
    'Действуем осмысленно: учимся на практике и создаём пользу вместе.': ['We learn by doing and create impact together.', 'Практикада үйрөнүп, бирге пайда алып келебиз.'],
    'Проверяем идеи действием и учимся на реальном опыте.': ['We test ideas in practice and learn from real experience.', 'Идеяларды иш жүзүндө сынап, чыныгы тажрыйбадан үйрөнөбүз.'],
    'Соединяем разные навыки ради общей цели.': ['We bring different skills together for a shared goal.', 'Жалпы максат үчүн ар түрдүү жөндөмдөрдү бириктиребиз.'],
    'Замечаем задачи и не ждём, пока кто-то начнёт первым.': ['We notice challenges and take the first step.', 'Маселелерди байкап, биринчи кадамды өзүбүз жасайбыз.'],
    'Создаём решения, которые улучшают жизнь людей.': ['We create solutions that improve people’s lives.', 'Адамдардын жашоосун жакшырткан чечимдерди жаратабыз.'],
    'Участники студенческой команды могут стать': ['Students can join the team', 'Студенттер командага кошула алышат'],
    'Студенческая команда Engineering College': ['Engineering College student team', 'Инженердик колледждин студенттик командасы'],
    '© Enactus EC · Кыргызстан': ['© Enactus EC · Kyrgyzstan', '© Enactus EC · Кыргызстан'],
    'На главную': ['Home', 'Башкы бет'], 'Студенты создают решения для жизни.': ['Students create solutions for everyday life.', 'Студенттер жашоо үчүн чечимдерди жаратышат.'],
  };

  const supported = ['ru', 'ky', 'en'];
  const readLanguage = () => {
    try { return localStorage.getItem('enactus-language'); } catch { return null; }
  };
  const getLanguage = () => supported.includes(readLanguage()) ? readLanguage() : 'ru';
  const dictionary = (lang) => {
    const words = Object.fromEntries(Object.entries(copy).map(([ru, values]) => [ru.trim(), lang === 'ru' ? ru.trim() : values[lang === 'en' ? 0 : 1].trim()]));
    if (lang === 'ru') Object.assign(words, { 'ENGINEERING COLLEGE': 'ИНЖЕНЕРНЫЙ КОЛЛЕДЖ', 'Enactus Engineering College · Кыргызстан': 'Enactus · инженерный колледж Кыргызстана', Fundraising: 'Фандрайзинг', fundraising: 'фандрайзинг', 'Human Resources': 'Работа с командой' });
    if (lang === 'ky') Object.assign(words, { Fundraising: 'Каражат тартуу', fundraising: 'каражат тартуу', 'Human Resources': 'Адам ресурстары' });
    return words;
  };

  function applyLanguage() {
    const lang = getLanguage();
    const words = dictionary(lang);
    const walker = document.createTreeWalker(document.querySelector('#app'), NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach((node) => {
      const trimmed = node.nodeValue.trim();
      if (words[trimmed]) node.nodeValue = node.nodeValue.replace(trimmed, words[trimmed]);
    });
    const heroTitle = document.querySelector('.hero h1');
    if (heroTitle) {
      const heroTitles = {
        ru: 'Создаём<br>решения, которые <span>двигают вперёд.</span>',
        en: 'We create<br>solutions that <span>move us forward.</span>',
        ky: 'Биз адамдарды<br><span>алдыга жылдырган чечимдерди жаратабыз.</span>',
      };
      heroTitle.innerHTML = heroTitles[lang].replace('</span>', '<i class="hero-chevrons" aria-hidden="true"><b></b><b></b><b></b></i></span>');
    }
    const description = document.querySelector('meta[name="description"]');
    if (description?.content) description.content = words[description.content] || description.content;
    document.documentElement.lang = lang === 'ky' ? 'ky' : lang;
    const skipLink = document.querySelector('.skip-link');
    if (skipLink) skipLink.textContent = ({ ru: 'Перейти к содержимому', ky: 'Негизги мазмунга өтүү', en: 'Skip to content' })[lang];
    const title = document.title.replace(/ — Enactus EC$/, '');
    const titleTranslations = { 'Главная': ['Home', 'Башкы бет'], 'Команда': ['Team', 'Команда'], 'Проекты': ['Projects', 'Долбоорлор'], 'Контакты': ['Contacts', 'Байланыш'], 'Fundraising': ['Fundraising', 'Фандрайзинг'], 'PR': ['PR', 'PR'], 'HR': ['HR', 'HR'] };
    const translatedTitle = lang === 'ru' ? title : titleTranslations[title]?.[lang === 'en' ? 0 : 1] ?? words[title] ?? title;
    document.title = `${translatedTitle} — Enactus EC`;
    document.querySelectorAll('[data-language-select]').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.languageSelect === lang));
    });
  }

  document.addEventListener('click', (event) => {
    const selected = event.target.closest('[data-language-select]');
    if (!selected || selected.dataset.languageSelect === getLanguage()) return;
    const next = selected.dataset.languageSelect;
    const update = () => {
      try { localStorage.setItem('enactus-language', next); } catch { /* Language still applies for this page view. */ }
      window.dispatchEvent(new Event('hashchange'));
      applyLanguage();
    };
    if (document.startViewTransition && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) document.startViewTransition(update);
    else {
      document.querySelector('#app')?.classList.add('language-fade-out');
      window.setTimeout(() => {
        update();
        const root = document.querySelector('#app');
        root?.classList.remove('language-fade-out');
        root?.classList.add('language-fade-in');
        window.setTimeout(() => root?.classList.remove('language-fade-in'), 350);
      }, 150);
    }
  });
  window.addEventListener('hashchange', applyLanguage);
  applyLanguage();
})();
