/* =============================================================================
   content.js — весь текст сайта на двух языках плюс данные каталога и цен.

   Правьте контент здесь: ключи в ru и ro должны совпадать один в один.
   В index.html русский вариант продублирован как fallback на случай отказа JS.

   Внизу файла три структуры данных:
     CATEGORIES — порядок категорий каталога (ключи, тексты берутся из I18N)
     CATALOG    — позиции каталога, массивы ru/ro строго одинаковой длины
     PRICING    — цены пакетов ТО, зависят от типа кузова
   ============================================================================= */

var I18N = {

  /* ------------------------------------------------------------------ RU -- */
  ru: {
    meta: {
      title: 'Октан — автосервис в Кишинёве',
      description: 'Диагностика, ТО и ремонт любых марок. Фиксированная смета до начала работ, гарантия 12 месяцев, запись онлайн.'
    },

    nav: {
      services: 'Услуги',
      catalog: 'Каталог работ',
      process: 'Как работаем',
      pricing: 'Цены',
      team: 'Мастера',
      faq: 'Вопросы',
      contacts: 'Контакты',
      cta: 'Записаться',
      menu: 'Меню',
      lang: 'Язык интерфейса'
    },

    /* Подписи к иллюстрациям. Они несут смысл, а не украшают,
       поэтому переводятся вместе с остальным текстом. */
    img: {
      heroAlt: 'Легковой автомобиль поднят на двухстоечном подъёмнике в цехе автосервиса',
      toolAlt: 'Инструментальный щит цеха: накидной и рожковый ключи, отвёртка, трещотка, пассатижи и планшет со сметой'
    },

    hero: {
      badgeTag: 'Запись',
      badge: 'Свободные места на этой неделе — сегодня и завтра',
      title1: 'Автосервис,',
      title2: 'которому не страшно',
      title3: 'отдать ключи',
      lead: 'Диагностика, техобслуживание и ремонт легковых автомобилей всех марок. Смету согласовываем до начала работ, на работы и запчасти даём гарантию 12 месяцев.',
      ctaPrimary: 'Записаться на сервис',
      ctaSecondary: 'Каталог работ и цен',
      trustLabel: 'Работаем на оборудовании и расходниках'
    },

    stats: {
      s1num: '14 лет',
      s1label: 'сервис работает в Кишинёве на одном месте',
      s2num: '18 000+',
      s2label: 'автомобилей прошло через наши подъёмники',
      s3num: '12 месяцев',
      s3label: 'гарантия на выполненные работы и запчасти',
      s4num: '40 минут',
      s4label: 'экспресс-диагностика без предварительной записи'
    },

    about: {
      label: 'О сервисе',
      statement1: '«Октан» — это ремонт, в котором вы',
      statementAccent: 'понимаете',
      statement2: ', за что заплатили.',
      lead: 'Мы не берёмся за работу, пока не назовём точную цену. Каждую снятую деталь показываем, каждое отклонение от сметы согласовываем звонком. Если по нашей вине что-то пошло не так — переделываем за свой счёт.',
      p1: 'Пять постов, два подъёмника, собственный стенд развала-схождения и участок диагностики электроники.',
      p2: 'Обслуживаем европейские, японские и корейские марки. Работаем как с оригинальными запчастями, так и с проверенными аналогами — выбор всегда за вами.',
      founderName: 'Андрей Морару',
      founderRole: 'Основатель «Октан», мастер-приёмщик',
      founderQuote: 'Машина уезжает только тогда, когда я сам готов на ней ехать.'
    },

    services: {
      label: 'Услуги',
      title: 'Что мы делаем',
      lead: 'Полный цикл обслуживания легкового автомобиля — от планового ТО до сложного ремонта двигателя.',

      s1title: 'Компьютерная диагностика',
      s1desc: 'Считываем ошибки, проверяем живые параметры двигателя и находим причину, а не симптом.',
      s1d1: 'Сканирование всех блоков',
      s1d2: 'Проверка датчиков в динамике',
      s1d3: 'Письменное заключение',

      s2title: 'Техобслуживание',
      s2desc: 'Плановое ТО по регламенту производителя с отметкой в сервисной книжке.',
      s2d1: 'Масло, фильтры, свечи',
      s2d2: 'Проверка по 42 пунктам',
      s2d3: 'Напоминание о следующем ТО',

      s3title: 'Ремонт двигателя и КПП',
      s3desc: 'От замены ремня ГРМ до капитального ремонта с расточкой и заменой поршневой.',
      s3d1: 'Ремни и цепи ГРМ',
      s3d2: 'Головка блока, прокладки',
      s3d3: 'Сцепление и масло в АКПП',

      s4title: 'Тормоза и подвеска',
      s4desc: 'Всё, что отвечает за управляемость и торможение, — с проверкой на стенде.',
      s4d1: 'Колодки, диски, суппорты',
      s4d2: 'Амортизаторы и рычаги',
      s4d3: 'Развал-схождение 3D',

      s5title: 'Электрика и электроника',
      s5desc: 'Ищем обрывы и утечки тока там, где другие разводят руками.',
      s5d1: 'Стартер и генератор',
      s5d2: 'Проводка и утечки тока',
      s5d3: 'Сигнализация, камеры, мультимедиа',

      s6title: 'Кондиционер и отопитель',
      s6desc: 'Заправка, поиск утечек и чистка системы, после которой в салоне перестаёт пахнуть.',
      s6d1: 'Заправка фреоном R134a и R1234yf',
      s6d2: 'Поиск утечек ультрафиолетом',
      s6d3: 'Антибактериальная обработка'
    },

    catalog: {
      label: 'Каталог',
      title: 'Работы и цены',
      lead: 'Цены за работу без стоимости запчастей. Точную сумму называем после осмотра — и дальше она не меняется.',
      searchLabel: 'Поиск по каталогу',
      searchPh: 'Например: масло, колодки, ГРМ',
      from: 'от',
      currency: 'MDL',
      countOne: 'позиция',
      countFew: 'позиции',
      countMany: 'позиций',
      shown: 'Показано',
      empty: 'По этому запросу ничего не нашлось. Позвоните нам — мы делаем больше, чем помещается в каталог.',
      book: 'Записаться',
      note: 'В каталоге основные позиции. Полный прайс — более 200 работ; если нужной услуги нет в списке, спросите у мастера.',
      cats: {
        all: 'Все работы',
        diag: 'Диагностика',
        to: 'ТО и жидкости',
        engine: 'Двигатель',
        brakes: 'Тормоза',
        susp: 'Подвеска и рулевое',
        trans: 'Трансмиссия',
        elec: 'Электрика',
        ac: 'Кондиционер',
        tires: 'Шиномонтаж'
      }
    },

    process: {
      label: 'Как работаем',
      title: 'Четыре шага без сюрпризов',
      lead: 'Схема одинаковая и для замены масла, и для переборки двигателя.',

      p1title: 'Запись и приёмка',
      p1desc: 'Выбираете удобное время, приезжаете. Мастер-приёмщик осматривает машину вместе с вами и фиксирует состояние в акте.',
      p1meta: 'В день обращения',

      p2title: 'Диагностика и смета',
      p2desc: 'Находим причину, расписываем работы и запчасти построчно. Вы видите цену до того, как мы возьмём в руки инструмент.',
      p2meta: '40 минут — 2 часа',

      p3title: 'Ремонт',
      p3desc: 'Работаем по согласованной смете. Если всплывает что-то ещё — звоним и ждём вашего «да», а не ставим перед фактом.',
      p3meta: 'Срок известен заранее',

      p4title: 'Выдача и гарантия',
      p4desc: 'Показываем снятые детали, отдаём заказ-наряд и гарантийный талон. Через две недели звоним и спрашиваем, всё ли в порядке.',
      p4meta: 'Гарантия 12 месяцев'
    },

    pricing: {
      label: 'Пакеты ТО',
      title: 'Стоимость обслуживания',
      lead: 'Фиксированные пакеты планового ТО. Цена указана за работу и базовые расходники, тип кузова переключается ниже.',
      car: 'Легковые',
      suv: 'Кроссоверы и внедорожники',
      period: '/ разовое ТО',
      badge: 'Чаще всего',
      cta: 'Записаться',

      plan1name: 'Базовое ТО',
      plan1for: 'Городская езда, пробег до 15 000 км в год',
      plan1f1: 'Замена масла и масляного фильтра',
      plan1f2: 'Замена воздушного фильтра',
      plan1f3: 'Проверка уровней всех жидкостей',
      plan1f4: 'Диагностика по 42 пунктам',
      plan1f5: 'Отметка в сервисной книжке',

      plan2name: 'Полное ТО',
      plan2for: 'Основной регламент раз в 10–15 тысяч км',
      plan2f1: 'Всё из «Базового ТО»',
      plan2f2: 'Салонный фильтр и свечи зажигания',
      plan2f3: 'Проверка и чистка тормозных механизмов',
      plan2f4: 'Компьютерная диагностика всех блоков',
      plan2f5: 'Протяжка ходовой части',

      plan3name: 'ТО + подготовка к сезону',
      plan3for: 'Перед зимой или перед дальней дорогой',
      plan3f1: 'Всё из «Полного ТО»',
      plan3f2: 'Замена антифриза и тормозной жидкости',
      plan3f3: 'Проверка аккумулятора и генератора под нагрузкой',
      plan3f4: 'Обслуживание кондиционера или отопителя',
      plan3f5: 'Шиномонтаж комплекта колёс',

      note: 'Запчасти оплачиваются отдельно — мы предложим оригинал и аналог с ценой на каждый и не будем настаивать. Сложный ремонт считаем индивидуально после диагностики.'
    },

    team: {
      label: 'Мастера',
      title: 'Кто работает с вашей машиной',
      lead: 'Небольшая постоянная команда — вы каждый раз попадаете к тому же мастеру, который знает вашу историю.',
      expKey: 'Опыт',
      specKey: 'Специализация',

      m1name: 'Андрей Морару',
      m1role: 'Основатель, мастер-приёмщик',
      m1quote: 'Объясняю простыми словами, что сломалось и что будет, если это не чинить.',
      m1exp: '18 лет',
      m1spec: 'Приёмка, сметы',

      m2name: 'Сергей Кожокару',
      m2role: 'Диагност-электронщик',
      m2quote: 'Половина «неисправных датчиков» на самом деле — окислившийся контакт.',
      m2exp: '12 лет',
      m2spec: 'Электроника, проводка',

      m3name: 'Виктор Русу',
      m3role: 'Моторист',
      m3quote: 'Двигатель всегда предупреждает заранее. Вопрос в том, слушают ли его.',
      m3exp: '15 лет',
      m3spec: 'Двигатель, ГРМ, КПП',

      m4name: 'Дмитрий Балан',
      m4role: 'Специалист по ходовой части',
      m4quote: 'Стук в подвеске — это не «характер машины», это диагноз.',
      m4exp: '9 лет',
      m4spec: 'Подвеска, тормоза, развал'
    },

    reviews: {
      label: 'Отзывы',
      title: 'Что говорят клиенты',

      r1text: 'Три сервиса меняли датчики по кругу, машина всё равно глохла. Здесь за полтора часа нашли перетёртую проводку под порогом. Счёт вышел меньше, чем одна из прошлых «диагностик».',
      r1name: 'Игорь',
      r1co: 'Škoda Octavia, 2016',

      r2text: 'Меняли ремень ГРМ и помпу. Позвонили в процессе, показали фото изношенного ролика, спросили — менять или нет. Ни одной строчки в счёте, о которой я не знал заранее.',
      r2name: 'Наталья',
      r2co: 'Renault Duster, 2019',

      r3text: 'Обслуживаю у них два рабочих микроавтобуса третий год. Записывают в удобное время, делают в срок, ни одного повторного визита по одной и той же поломке.',
      r3name: 'Виталий',
      r3co: 'Служба доставки, парк из 4 машин'
    },

    faq: {
      label: 'Вопросы',
      title: 'Что обычно спрашивают',
      lead: 'Если вашего вопроса здесь нет — напишите или позвоните, ответим без записи и без обязательств.',

      q1: 'Можно приехать со своими запчастями?',
      a1: 'Да. В этом случае гарантия распространяется на нашу работу, но не на саму деталь — это единственное отличие. Перед установкой мастер осмотрит запчасть и скажет, если с ней что-то не так.',

      q2: 'Какая гарантия на ремонт?',
      a2: '12 месяцев без ограничения пробега на работу и на запчасти, купленные у нас. Гарантийный талон выдаём вместе с заказ-нарядом. Если проблема повторилась — приезжайте, разбираемся за свой счёт.',

      q3: 'Слетит ли гарантия дилера, если обслуживаться у вас?',
      a3: 'Нет, если ТО проводится по регламенту производителя и с подходящими расходниками. Мы ставим отметку в сервисной книжке и сохраняем все документы — этого достаточно для сохранения гарантии.',

      q4: 'Сколько ждать записи?',
      a4: 'На плановое ТО — обычно один-два дня. Экспресс-диагностику делаем в день обращения, если приедете до 16:00. Аварийные случаи стараемся принимать сразу.',

      q5: 'Можно узнать цену заранее, по телефону?',
      a5: 'По типовым работам — да, вилка цен в каталоге на этой странице. По сложным неисправностям честнее сказать после диагностики: называть цифру наугад, а потом её менять, мы не будем.',

      q6: 'Есть эвакуатор и подменный автомобиль?',
      a6: 'Эвакуатор вызываем по вашей просьбе, по Кишинёву — от 400 MDL. Подменных машин у нас нет, но при ремонте дольше двух дней помогаем с арендой у партнёров по сниженной цене.'
    },

    contact: {
      label: 'Запись',
      title: 'Записаться на сервис',
      lead: 'Заполните форму — перезвоним в течение рабочего часа, подберём время и заранее скажем, сколько это будет стоить.',

      phoneKey: 'Телефон',
      phoneVal: '+373 22 000-000',
      emailKey: 'Почта',
      emailVal: 'service@octan.example',
      addrKey: 'Адрес',
      addrVal: 'str. Uzinelor 15, Кишинёв',
      hoursKey: 'Часы работы',
      hoursVal: 'Пн–Пт 8:00–19:00, Сб 9:00–15:00',
      mapAlt: 'Схема проезда к сервису на улице Uzinelor 15',

      fName: 'Имя',
      fNamePh: 'Как к вам обращаться',
      fPhone: 'Телефон',
      fPhonePh: '+373 __ ___ ___',
      fEmail: 'Почта',
      fEmailPh: 'you@example.com',
      fCar: 'Марка и модель, год',
      fCarPh: 'Например: Toyota Corolla, 2015',
      fService: 'Что нужно сделать',
      fServicePh: 'Выберите направление',
      fServiceOther: 'Другое / пока не знаю',
      fMsg: 'Опишите проблему',
      fMsgPh: 'Что беспокоит, когда появилось, что уже делали',
      consent: 'Согласен на обработку персональных данных для обратной связи',
      submit: 'Записаться на сервис',
      sending: 'Отправляем…',

      successTitle: 'Заявка принята',
      successText: 'Перезвоним в течение рабочего часа и согласуем время. Если вопрос срочный — звоните на +373 22 000-000.',
      again: 'Отправить ещё одну',

      errName: 'Укажите имя — хотя бы два символа',
      errPhone: 'Проверьте номер: от 10 до 15 цифр',
      errEmail: 'Похоже, в адресе опечатка',
      errCar: 'Укажите марку и модель автомобиля',
      errService: 'Выберите направление работ',
      errMsg: 'Опишите проблему хотя бы в двух словах',
      errConsent: 'Без согласия мы не сможем вам перезвонить',
      errSend: 'Не удалось отправить заявку. Проверьте соединение и попробуйте ещё раз или позвоните нам.'
    },

    footer: {
      about: 'Независимый автосервис в Кишинёве. Обслуживание и ремонт легковых автомобилей европейских, японских и корейских марок.',
      navTitle: 'Разделы',
      contactsTitle: 'Контакты',
      hoursTitle: 'Часы работы',
      hours1: 'Пн–Пт 8:00–19:00',
      hours2: 'Сб 9:00–15:00',
      hours3: 'Вс — выходной',
      rights: '© 2026 Автосервис «Октан». Все права защищены.',
      disclaimer: 'Цены на сайте носят справочный характер и не являются публичной офертой.'
    }
  },

  /* ------------------------------------------------------------------ RO -- */
  ro: {
    meta: {
      title: 'Octan — service auto în Chișinău',
      description: 'Diagnosticare, revizie și reparații pentru orice marcă. Deviz fix înainte de lucrări, garanție 12 luni, programare online.'
    },

    nav: {
      services: 'Servicii',
      catalog: 'Catalog lucrări',
      process: 'Cum lucrăm',
      pricing: 'Prețuri',
      team: 'Mecanici',
      faq: 'Întrebări',
      contacts: 'Contacte',
      cta: 'Programare',
      menu: 'Meniu',
      lang: 'Limba interfeței'
    },

    img: {
      heroAlt: 'Un autoturism ridicat pe elevatorul cu două coloane în atelierul service-ului',
      toolAlt: 'Panoul cu scule al atelierului: chei inelare și fixe, șurubelniță, clichet, patent și devizul pe clipboard'
    },

    hero: {
      badgeTag: 'Programare',
      badge: 'Locuri libere săptămâna aceasta — azi și mâine',
      title1: 'Service auto',
      title2: 'căruia îi poți lăsa',
      title3: 'cheile fără grijă',
      lead: 'Diagnosticare, revizie și reparații pentru autoturisme de orice marcă. Devizul se aprobă înainte de începerea lucrărilor, iar pentru manoperă și piese oferim garanție de 12 luni.',
      ctaPrimary: 'Fă o programare',
      ctaSecondary: 'Catalog și prețuri',
      trustLabel: 'Lucrăm cu echipamente și consumabile'
    },

    stats: {
      s1num: '14 ani',
      s1label: 'service-ul funcționează în Chișinău în același loc',
      s2num: '18 000+',
      s2label: 'automobile au trecut prin elevatoarele noastre',
      s3num: '12 luni',
      s3label: 'garanție pentru manoperă și piesele montate',
      s4num: '40 minute',
      s4label: 'diagnosticare expres, fără programare prealabilă'
    },

    about: {
      label: 'Despre service',
      statement1: '«Octan» înseamnă reparații în care',
      statementAccent: 'înțelegi',
      statement2: ' pentru ce ai plătit.',
      lead: 'Nu începem lucrul până nu vă spunem prețul exact. Vă arătăm fiecare piesă demontată și confirmăm telefonic orice abatere de la deviz. Dacă greșeala este a noastră, refacem lucrarea pe cheltuiala noastră.',
      p1: 'Cinci posturi de lucru, două elevatoare, stand propriu de geometrie și sector dedicat electronicii auto.',
      p2: 'Deservim mărci europene, japoneze și coreene. Lucrăm atât cu piese originale, cât și cu echivalente verificate — alegerea vă aparține.',
      founderName: 'Andrei Moraru',
      founderRole: 'Fondator «Octan», consultant service',
      founderQuote: 'Mașina pleacă din service doar atunci când aș urca eu însumi la volanul ei.'
    },

    services: {
      label: 'Servicii',
      title: 'Ce facem',
      lead: 'Ciclu complet de întreținere a autoturismului — de la revizia planificată până la reparații complexe de motor.',

      s1title: 'Diagnosticare computerizată',
      s1desc: 'Citim erorile, verificăm parametrii reali ai motorului și găsim cauza, nu simptomul.',
      s1d1: 'Scanarea tuturor calculatoarelor',
      s1d2: 'Verificarea senzorilor în sarcină',
      s1d3: 'Raport scris',

      s2title: 'Revizie tehnică',
      s2desc: 'Revizie planificată conform normelor producătorului, cu mențiune în carnetul de service.',
      s2d1: 'Ulei, filtre, bujii',
      s2d2: 'Verificare în 42 de puncte',
      s2d3: 'Notificare pentru revizia următoare',

      s3title: 'Reparații motor și cutie',
      s3desc: 'De la schimbul curelei de distribuție până la reparația capitală cu alezaj și piston nou.',
      s3d1: 'Curele și lanțuri de distribuție',
      s3d2: 'Chiulasă, garnituri',
      s3d3: 'Ambreiaj și ulei cutie automată',

      s4title: 'Frâne și suspensie',
      s4desc: 'Tot ce ține de frânare și ținută de drum, cu verificare pe stand.',
      s4d1: 'Plăcuțe, discuri, etriere',
      s4d2: 'Amortizoare și brațe',
      s4d3: 'Geometrie 3D',

      s5title: 'Electrică și electronică',
      s5desc: 'Găsim întreruperi și scurgeri de curent acolo unde alții ridică din umeri.',
      s5d1: 'Demaror și alternator',
      s5d2: 'Instalație electrică și consum parazit',
      s5d3: 'Alarmă, camere, multimedia',

      s6title: 'Climatizare și încălzire',
      s6desc: 'Încărcare, detectarea scurgerilor și igienizarea sistemului, după care mirosul din habitaclu dispare.',
      s6d1: 'Freon R134a și R1234yf',
      s6d2: 'Detectarea scurgerilor cu lampă UV',
      s6d3: 'Tratament antibacterian'
    },

    catalog: {
      label: 'Catalog',
      title: 'Lucrări și prețuri',
      lead: 'Prețurile sunt pentru manoperă, fără costul pieselor. Suma exactă o comunicăm după inspecție — și nu se mai schimbă.',
      searchLabel: 'Căutare în catalog',
      searchPh: 'De exemplu: ulei, plăcuțe, distribuție',
      from: 'de la',
      currency: 'MDL',
      countOne: 'poziție',
      countFew: 'poziții',
      countMany: 'de poziții',
      shown: 'Afișate',
      empty: 'Nu am găsit nimic pentru această căutare. Sunați-ne — facem mai multe decât încape în catalog.',
      book: 'Programare',
      note: 'Catalogul conține pozițiile principale. Lista completă depășește 200 de lucrări; dacă nu găsiți serviciul dorit, întrebați mecanicul.',
      cats: {
        all: 'Toate lucrările',
        diag: 'Diagnosticare',
        to: 'Revizie și fluide',
        engine: 'Motor',
        brakes: 'Frâne',
        susp: 'Suspensie și direcție',
        trans: 'Transmisie',
        elec: 'Electrică',
        ac: 'Climatizare',
        tires: 'Vulcanizare'
      }
    },

    process: {
      label: 'Cum lucrăm',
      title: 'Patru pași fără surprize',
      lead: 'Schema este aceeași și pentru un schimb de ulei, și pentru o reparație capitală.',

      p1title: 'Programare și primire',
      p1desc: 'Alegeți ora potrivită și veniți. Consultantul inspectează mașina împreună cu dumneavoastră și consemnează starea într-un proces-verbal.',
      p1meta: 'În aceeași zi',

      p2title: 'Diagnosticare și deviz',
      p2desc: 'Găsim cauza și detaliem lucrările și piesele rând cu rând. Vedeți prețul înainte să punem mâna pe scule.',
      p2meta: '40 minute — 2 ore',

      p3title: 'Reparația',
      p3desc: 'Lucrăm strict după devizul aprobat. Dacă apare ceva în plus, sunăm și așteptăm acordul dumneavoastră, nu vă punem în fața faptului împlinit.',
      p3meta: 'Termen cunoscut din start',

      p4title: 'Predare și garanție',
      p4desc: 'Vă arătăm piesele demontate, vă predăm comanda de lucru și certificatul de garanție. După două săptămâni sunăm să întrebăm dacă totul este în regulă.',
      p4meta: 'Garanție 12 luni'
    },

    pricing: {
      label: 'Pachete de revizie',
      title: 'Costul întreținerii',
      lead: 'Pachete fixe de revizie planificată. Prețul include manopera și consumabilele de bază, tipul caroseriei se schimbă mai jos.',
      car: 'Autoturisme',
      suv: 'Crossover și SUV',
      period: '/ o revizie',
      badge: 'Cel mai ales',
      cta: 'Programare',

      plan1name: 'Revizie de bază',
      plan1for: 'Condus urban, până la 15 000 km pe an',
      plan1f1: 'Schimb de ulei și filtru de ulei',
      plan1f2: 'Schimb filtru de aer',
      plan1f3: 'Verificarea nivelului tuturor fluidelor',
      plan1f4: 'Diagnosticare în 42 de puncte',
      plan1f5: 'Mențiune în carnetul de service',

      plan2name: 'Revizie completă',
      plan2for: 'Norma principală la fiecare 10–15 mii km',
      plan2f1: 'Tot ce include «Revizia de bază»',
      plan2f2: 'Filtru de habitaclu și bujii',
      plan2f3: 'Verificarea și curățarea sistemului de frânare',
      plan2f4: 'Diagnosticare computerizată a tuturor calculatoarelor',
      plan2f5: 'Verificarea strângerilor la trenul de rulare',

      plan3name: 'Revizie + pregătire de sezon',
      plan3for: 'Înainte de iarnă sau de un drum lung',
      plan3f1: 'Tot ce include «Revizia completă»',
      plan3f2: 'Schimb antigel și lichid de frână',
      plan3f3: 'Testarea bateriei și a alternatorului în sarcină',
      plan3f4: 'Întreținerea climatizării sau a încălzirii',
      plan3f5: 'Montarea unui set de roți',

      note: 'Piesele se achită separat — vă propunem varianta originală și echivalentul, cu prețul fiecăreia, fără să insistăm. Reparațiile complexe se calculează individual, după diagnosticare.'
    },

    team: {
      label: 'Mecanici',
      title: 'Cine lucrează la mașina dumneavoastră',
      lead: 'O echipă mică și stabilă — de fiecare dată ajungeți la același mecanic, care vă cunoaște istoricul.',
      expKey: 'Experiență',
      specKey: 'Specializare',

      m1name: 'Andrei Moraru',
      m1role: 'Fondator, consultant service',
      m1quote: 'Explic pe înțelesul tuturor ce s-a stricat și ce urmează dacă nu se repară.',
      m1exp: '18 ani',
      m1spec: 'Primire, devize',

      m2name: 'Serghei Cojocaru',
      m2role: 'Diagnostician electronist',
      m2quote: 'Jumătate dintre «senzorii defecți» sunt, de fapt, un contact oxidat.',
      m2exp: '12 ani',
      m2spec: 'Electronică, cablaje',

      m3name: 'Victor Rusu',
      m3role: 'Mecanic motoare',
      m3quote: 'Motorul avertizează întotdeauna din timp. Întrebarea e dacă îl ascultă cineva.',
      m3exp: '15 ani',
      m3spec: 'Motor, distribuție, cutie',

      m4name: 'Dumitru Balan',
      m4role: 'Specialist tren de rulare',
      m4quote: 'Bătaia în suspensie nu este «firea mașinii», este un diagnostic.',
      m4exp: '9 ani',
      m4spec: 'Suspensie, frâne, geometrie'
    },

    reviews: {
      label: 'Recenzii',
      title: 'Ce spun clienții',

      r1text: 'Trei service-uri au schimbat senzori pe rând, iar mașina tot se oprea. Aici, în o oră și jumătate, au găsit un cablaj ros sub prag. Nota de plată a ieșit mai mică decât una dintre «diagnosticările» anterioare.',
      r1name: 'Igor',
      r1co: 'Škoda Octavia, 2016',

      r2text: 'Am schimbat cureaua de distribuție și pompa de apă. M-au sunat pe parcurs, mi-au arătat poza rolei uzate și m-au întrebat dacă o schimbăm. Nicio linie din deviz nu a fost o surpriză.',
      r2name: 'Natalia',
      r2co: 'Renault Duster, 2019',

      r3text: 'Al treilea an la rând îmi întrețin aici două microbuze de serviciu. Programează la ore convenabile, respectă termenele și nicio revenire pentru aceeași defecțiune.',
      r3name: 'Vitalie',
      r3co: 'Serviciu de livrări, parc de 4 mașini'
    },

    faq: {
      label: 'Întrebări',
      title: 'Ce se întreabă cel mai des',
      lead: 'Dacă întrebarea dumneavoastră nu este aici — scrieți sau sunați, răspundem fără programare și fără obligații.',

      q1: 'Pot veni cu piesele mele?',
      a1: 'Da. În acest caz garanția acoperă manopera noastră, dar nu și piesa în sine — aceasta este singura diferență. Înainte de montaj mecanicul verifică piesa și vă spune dacă ceva nu este în regulă cu ea.',

      q2: 'Ce garanție oferiți la reparații?',
      a2: '12 luni fără limită de kilometraj pentru manoperă și pentru piesele cumpărate de la noi. Certificatul de garanție se eliberează împreună cu comanda de lucru. Dacă problema reapare, veniți — rezolvăm pe cheltuiala noastră.',

      q3: 'Pierd garanția de la dealer dacă vin la voi?',
      a3: 'Nu, dacă revizia se face conform normelor producătorului și cu consumabile potrivite. Punem mențiunea în carnetul de service și păstrăm toate documentele — este suficient pentru menținerea garanției.',

      q4: 'Cât se așteaptă pentru o programare?',
      a4: 'Pentru revizia planificată — de obicei una-două zile. Diagnosticarea expres o facem în aceeași zi, dacă ajungeți până la ora 16:00. Cazurile de avarie încercăm să le preluăm imediat.',

      q5: 'Pot afla prețul din timp, la telefon?',
      a5: 'Pentru lucrările tipice — da, intervalul de prețuri este în catalogul de pe această pagină. Pentru defecțiuni complexe este mai corect să spunem după diagnosticare: nu obișnuim să dăm o cifră la nimereală și apoi să o schimbăm.',

      q6: 'Aveți tractare și mașină de înlocuire?',
      a6: 'Tractarea o chemăm la cererea dumneavoastră, în Chișinău — de la 400 MDL. Mașini de înlocuire nu avem, dar la reparații mai lungi de două zile vă ajutăm cu o închiriere la preț redus, prin partenerii noștri.'
    },

    contact: {
      label: 'Programare',
      title: 'Programați-vă la service',
      lead: 'Completați formularul — vă sunăm în decursul unei ore lucrătoare, alegem ora și vă spunem din timp cât va costa.',

      phoneKey: 'Telefon',
      phoneVal: '+373 22 000-000',
      emailKey: 'E-mail',
      emailVal: 'service@octan.example',
      addrKey: 'Adresa',
      addrVal: 'str. Uzinelor 15, Chișinău',
      hoursKey: 'Program',
      hoursVal: 'Lu–Vi 8:00–19:00, Sâ 9:00–15:00',
      mapAlt: 'Schema de acces către service, str. Uzinelor 15',

      fName: 'Nume',
      fNamePh: 'Cum să vă adresăm',
      fPhone: 'Telefon',
      fPhonePh: '+373 __ ___ ___',
      fEmail: 'E-mail',
      fEmailPh: 'you@example.com',
      fCar: 'Marca, modelul, anul',
      fCarPh: 'De exemplu: Toyota Corolla, 2015',
      fService: 'Ce trebuie făcut',
      fServicePh: 'Alegeți domeniul',
      fServiceOther: 'Altceva / încă nu știu',
      fMsg: 'Descrieți problema',
      fMsgPh: 'Ce vă deranjează, când a apărut, ce s-a încercat deja',
      consent: 'Sunt de acord cu prelucrarea datelor personale pentru a fi contactat',
      submit: 'Trimite programarea',
      sending: 'Se trimite…',

      successTitle: 'Cererea a fost primită',
      successText: 'Vă sunăm în decursul unei ore lucrătoare și stabilim ora. Dacă este urgent — sunați la +373 22 000-000.',
      again: 'Trimite încă una',

      errName: 'Indicați numele — cel puțin două caractere',
      errPhone: 'Verificați numărul: între 10 și 15 cifre',
      errEmail: 'Se pare că adresa conține o greșeală',
      errCar: 'Indicați marca și modelul automobilului',
      errService: 'Alegeți domeniul lucrărilor',
      errMsg: 'Descrieți problema măcar în două cuvinte',
      errConsent: 'Fără acord nu vă putem contacta',
      errSend: 'Cererea nu a putut fi trimisă. Verificați conexiunea și încercați din nou sau sunați-ne.'
    },

    footer: {
      about: 'Service auto independent în Chișinău. Întreținerea și repararea autoturismelor de mărci europene, japoneze și coreene.',
      navTitle: 'Secțiuni',
      contactsTitle: 'Contacte',
      hoursTitle: 'Program',
      hours1: 'Lu–Vi 8:00–19:00',
      hours2: 'Sâ 9:00–15:00',
      hours3: 'Du — închis',
      rights: '© 2026 Service auto «Octan». Toate drepturile rezervate.',
      disclaimer: 'Prețurile de pe site au caracter informativ și nu constituie o ofertă publică.'
    }
  }
};

/* =============================================================================
   Каталог
   ============================================================================= */

/* Порядок кнопок-фильтров. 'all' добавляется первым автоматически. */
var CATEGORIES = ['diag', 'to', 'engine', 'brakes', 'susp', 'trans', 'elec', 'ac', 'tires'];

/* Глифы категорий: контуры в сетке 24×24, рисуются штрихом currentColor.
   Лежат данными, а не в разметке, потому что карточки каталога собирает
   скрипт. Ключи обязаны совпадать с CATEGORIES. */
var CAT_ICONS = {
  diag:   'M3 5h18v11.5H3z M7.5 10.8h2l1.5-3.2 2 6.4 1.4-3.2h2.6 M9 21h6',
  to:     'M12 3.2s5 5.2 5 8.5a5 5 0 0 1-10 .2C7 8.5 12 3.2 12 3.2z M9.6 12.4a2.6 2.6 0 0 0 2.6 2.6',
  engine: 'M8.4 3.4h7.2v5.4H8.4z M8.4 6.1h7.2 M12 8.8v5 M12 13.8a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
  brakes: 'M12 3.2a8.8 8.8 0 1 0 0 17.6 8.8 8.8 0 0 0 0-17.6z M12 8.6a3.4 3.4 0 1 0 0 6.8 3.4 3.4 0 0 0 0-6.8z M18.4 6.6l2.6-1.4 M18.4 17.4l2.6 1.4',
  susp:   'M8.4 2.8h7.2 M8.4 21.2h7.2 M15.6 5.4H8.4l7.2 3.2H8.4l7.2 3.2H8.4l7.2 3.2H8.4l7.2 3.2',
  trans:  'M7 7.6v10.8 M17 7.6v10.8 M7 12.4h10 M17 7.6a2.1 2.1 0 1 0 0-4.2 2.1 2.1 0 0 0 0 4.2z',
  elec:   'M13.2 2.4 4.8 13.4h5.6L9.6 21.6l8.6-11.4h-5.8z',
  ac:     'M12 2.6v18.8 M3.4 12h17.2 M5.6 5.6l12.8 12.8 M18.4 5.6 5.6 18.4 M12 6.6l-2.2-2.2M12 6.6l2.2-2.2 M12 17.4l-2.2 2.2M12 17.4l2.2 2.2',
  tires:  'M12 3.2a8.8 8.8 0 1 0 0 17.6 8.8 8.8 0 0 0 0-17.6z M12 7.6a4.4 4.4 0 1 0 0 8.8 4.4 4.4 0 0 0 0-8.8z M12 3.2v4.4 M12 16.4v4.4 M3.2 12h4.4 M16.4 12h4.4'
};

/* Позиции каталога. Массивы ru и ro должны идти в одном порядке и иметь
   одинаковую длину: фильтр и поиск работают по индексу активного языка.
   price — число в MDL, префикс «от» и валюта подставляются из I18N. */
var CATALOG = {
  ru: [
    { cat: 'diag',   price: 350,  time: '40 мин',   title: 'Компьютерная диагностика',           desc: 'Считываем ошибки всех блоков, проверяем параметры двигателя на ходу, выдаём заключение.' },
    { cat: 'diag',   price: 250,  time: '30 мин',   title: 'Диагностика ходовой части',           desc: 'Осмотр на подъёмнике с люфт-детектором: стуки, течи, износ сайлентблоков и шаровых.' },
    { cat: 'diag',   price: 900,  time: '1,5 часа', title: 'Проверка авто перед покупкой',        desc: 'Толщиномер, сканер, подъёмник, проверка истории. Отчёт со списком проблем и их ценой.' },

    { cat: 'to',     price: 250,  time: '40 мин',   title: 'Замена масла и масляного фильтра',    desc: 'Слив отработки, замена фильтра и уплотнительной шайбы, доливка до уровня.' },
    { cat: 'to',     price: 180,  time: '30 мин',   title: 'Замена воздушного и салонного фильтра', desc: 'Два фильтра за один визит, с продувкой корпуса и посадочных мест.' },
    { cat: 'to',     price: 300,  time: '45 мин',   title: 'Замена свечей зажигания',             desc: 'Комплект свечей с проверкой катушек и состояния колодцев.' },
    { cat: 'to',     price: 400,  time: '1 час',    title: 'Замена антифриза',                    desc: 'Полная замена с промывкой системы и удалением воздушных пробок.' },

    { cat: 'engine', price: 1800, time: '4–6 часов', title: 'Замена ремня ГРМ с роликами',        desc: 'Комплект ремня, ролики, натяжитель. По регламенту меняем помпу в том же заходе.' },
    { cat: 'engine', price: 3200, time: '1 день',    title: 'Замена цепи ГРМ',                    desc: 'Цепь, успокоители, натяжитель и звёздочки с выставлением фаз по меткам.' },
    { cat: 'engine', price: 4500, time: '2 дня',     title: 'Ремонт головки блока цилиндров',     desc: 'Снятие, опрессовка, шлифовка плоскости, замена маслосъёмных колпачков.' },
    { cat: 'engine', price: 700,  time: '2 часа',    title: 'Чистка форсунок и дросселя',         desc: 'Ультразвуковая мойка форсунок, чистка дроссельной заслонки, адаптация.' },

    { cat: 'brakes', price: 300,  time: '1 час',     title: 'Замена тормозных колодок (одна ось)', desc: 'Замена с чисткой и смазкой направляющих суппорта, проверка толщины дисков.' },
    { cat: 'brakes', price: 500,  time: '1,5 часа',  title: 'Замена тормозных дисков (одна ось)',  desc: 'Диски и колодки в комплекте, с прикаткой и проверкой биения.' },
    { cat: 'brakes', price: 350,  time: '1 час',     title: 'Замена тормозной жидкости',           desc: 'Полная прокачка контуров с проверкой точки кипения старой жидкости.' },

    { cat: 'susp',   price: 700,  time: '2 часа',    title: 'Замена амортизаторов (одна ось)',     desc: 'Стойки, отбойники и пыльники. После замены — обязательный развал-схождение.' },
    { cat: 'susp',   price: 900,  time: '3 часа',    title: 'Замена рычагов и сайлентблоков',      desc: 'Прессовка сайлентблоков или замена рычага в сборе — на выбор.' },
    { cat: 'susp',   price: 450,  time: '1 час',     title: 'Развал-схождение 3D',                 desc: 'Регулировка на стенде с распечаткой параметров до и после.' },
    { cat: 'susp',   price: 400,  time: '1 час',     title: 'Замена рулевых наконечников и тяг',   desc: 'Замена с последующей регулировкой схождения.' },

    { cat: 'trans',  price: 900,  time: '2 часа',    title: 'Замена масла в АКПП',                 desc: 'Частичная или полная замена с фильтром и поддоном, по состоянию коробки.' },
    { cat: 'trans',  price: 2400, time: '5 часов',   title: 'Замена сцепления',                    desc: 'Диск, корзина, выжимной подшипник, проверка маховика и заднего сальника.' },

    { cat: 'elec',   price: 600,  time: '2 часа',    title: 'Ремонт стартера',                     desc: 'Снятие, дефектовка, замена щёток или бендикса, установка и проверка.' },
    { cat: 'elec',   price: 800,  time: '2 часа',    title: 'Замена генератора',                   desc: 'Снятие, установка, проверка тока зарядки и натяжения приводного ремня.' },
    { cat: 'elec',   price: 500,  time: '1–3 часа',  title: 'Поиск утечки тока',                   desc: 'Замер по цепям, поиск источника разряда аккумулятора за ночь.' },
    { cat: 'elec',   price: 1500, time: '3 часа',    title: 'Установка сигнализации',              desc: 'Монтаж с обходчиком иммобилайзера и скрытой прокладкой проводки.' },

    { cat: 'ac',     price: 600,  time: '40 мин',    title: 'Заправка кондиционера',               desc: 'Вакуумирование, заправка R134a или R1234yf, проверка давления в контуре.' },
    { cat: 'ac',     price: 450,  time: '1 час',     title: 'Антибактериальная чистка системы',    desc: 'Обработка испарителя и воздуховодов, замена салонного фильтра.' },

    { cat: 'tires',  price: 400,  time: '40 мин',    title: 'Шиномонтаж, комплект R13–R18',        desc: 'Снятие, перебортовка, балансировка четырёх колёс, проверка давления.' },
    { cat: 'tires',  price: 100,  time: '20 мин',    title: 'Ремонт прокола',                      desc: 'Жгут или заплатка изнутри с последующей балансировкой колеса.' },
    { cat: 'tires',  price: 350,  time: 'сезон',     title: 'Сезонное хранение комплекта шин',     desc: 'Мойка, маркировка и хранение на складе до следующей сезонной замены.' }
  ],

  ro: [
    { cat: 'diag',   price: 350,  time: '40 min',   title: 'Diagnosticare computerizată',          desc: 'Citim erorile din toate calculatoarele, verificăm parametrii motorului în mers și eliberăm un raport.' },
    { cat: 'diag',   price: 250,  time: '30 min',   title: 'Diagnosticarea trenului de rulare',    desc: 'Inspecție pe elevator cu detector de jocuri: bătăi, scurgeri, uzura bucșelor și a pivoților.' },
    { cat: 'diag',   price: 900,  time: '1,5 ore',  title: 'Verificare auto înainte de cumpărare', desc: 'Măsurător de vopsea, tester, elevator, verificarea istoricului. Raport cu lista problemelor și costul lor.' },

    { cat: 'to',     price: 250,  time: '40 min',   title: 'Schimb de ulei și filtru de ulei',     desc: 'Golirea uleiului uzat, schimbul filtrului și al șaibei de etanșare, completare până la nivel.' },
    { cat: 'to',     price: 180,  time: '30 min',   title: 'Schimb filtru de aer și de habitaclu', desc: 'Două filtre la o singură vizită, cu suflarea carcasei și a locașurilor.' },
    { cat: 'to',     price: 300,  time: '45 min',   title: 'Schimb bujii',                         desc: 'Set complet de bujii, cu verificarea bobinelor și a stării locașurilor.' },
    { cat: 'to',     price: 400,  time: '1 oră',    title: 'Schimb antigel',                       desc: 'Înlocuire completă, cu spălarea sistemului și eliminarea dopurilor de aer.' },

    { cat: 'engine', price: 1800, time: '4–6 ore',  title: 'Schimb curea de distribuție cu role',  desc: 'Set curea, role și întinzător. Conform normei, schimbăm pompa de apă la aceeași intervenție.' },
    { cat: 'engine', price: 3200, time: '1 zi',     title: 'Schimb lanț de distribuție',           desc: 'Lanț, patine, întinzător și pinioane, cu calarea distribuției după repere.' },
    { cat: 'engine', price: 4500, time: '2 zile',   title: 'Reparația chiulasei',                  desc: 'Demontare, probă de presiune, planare, înlocuirea semeringurilor de supapă.' },
    { cat: 'engine', price: 700,  time: '2 ore',    title: 'Curățarea injectoarelor și a clapetei', desc: 'Spălare cu ultrasunete a injectoarelor, curățarea clapetei de accelerație, adaptare.' },

    { cat: 'brakes', price: 300,  time: '1 oră',    title: 'Schimb plăcuțe de frână (o punte)',    desc: 'Înlocuire cu curățarea și ungerea ghidajelor etrierului, măsurarea grosimii discurilor.' },
    { cat: 'brakes', price: 500,  time: '1,5 ore',  title: 'Schimb discuri de frână (o punte)',    desc: 'Discuri și plăcuțe în set, cu rodaj și verificarea bătăii radiale.' },
    { cat: 'brakes', price: 350,  time: '1 oră',    title: 'Schimb lichid de frână',               desc: 'Aerisirea completă a circuitelor, cu testarea punctului de fierbere al lichidului vechi.' },

    { cat: 'susp',   price: 700,  time: '2 ore',    title: 'Schimb amortizoare (o punte)',         desc: 'Amortizoare, tampoane și burdufuri. După înlocuire, geometria este obligatorie.' },
    { cat: 'susp',   price: 900,  time: '3 ore',    title: 'Schimb brațe și bucșe',                desc: 'Presarea bucșelor sau înlocuirea brațului complet — la alegere.' },
    { cat: 'susp',   price: 450,  time: '1 oră',    title: 'Geometrie 3D',                         desc: 'Reglaj pe stand, cu fișă tipărită a valorilor înainte și după.' },
    { cat: 'susp',   price: 400,  time: '1 oră',    title: 'Schimb capete de bară și bieletele',   desc: 'Înlocuire urmată de reglajul convergenței.' },

    { cat: 'trans',  price: 900,  time: '2 ore',    title: 'Schimb ulei cutie automată',           desc: 'Schimb parțial sau complet, cu filtru și baie de ulei, în funcție de starea cutiei.' },
    { cat: 'trans',  price: 2400, time: '5 ore',    title: 'Schimb ambreiaj',                      desc: 'Disc, placă de presiune, rulment de presiune, verificarea volantei și a semeringului.' },

    { cat: 'elec',   price: 600,  time: '2 ore',    title: 'Reparația demarorului',                desc: 'Demontare, constatare, schimbul periilor sau al bendixului, montare și testare.' },
    { cat: 'elec',   price: 800,  time: '2 ore',    title: 'Schimb alternator',                    desc: 'Demontare, montare, verificarea curentului de încărcare și a întinderii curelei.' },
    { cat: 'elec',   price: 500,  time: '1–3 ore',  title: 'Depistarea consumului parazit',        desc: 'Măsurători pe circuite pentru a găsi ce descarcă bateria peste noapte.' },
    { cat: 'elec',   price: 1500, time: '3 ore',    title: 'Montarea alarmei auto',                desc: 'Montaj cu modul de ocolire a imobilizatorului și cablaj ascuns.' },

    { cat: 'ac',     price: 600,  time: '40 min',   title: 'Încărcarea climatizării',              desc: 'Vidare, încărcare cu R134a sau R1234yf, verificarea presiunii în circuit.' },
    { cat: 'ac',     price: 450,  time: '1 oră',    title: 'Igienizarea antibacteriană a sistemului', desc: 'Tratarea vaporizatorului și a canalelor de aer, schimbul filtrului de habitaclu.' },

    { cat: 'tires',  price: 400,  time: '40 min',   title: 'Vulcanizare, set R13–R18',             desc: 'Demontare, dejantare, echilibrarea a patru roți, verificarea presiunii.' },
    { cat: 'tires',  price: 100,  time: '20 min',   title: 'Reparația unei pene',                  desc: 'Burghiu sau petic aplicat din interior, urmat de echilibrarea roții.' },
    { cat: 'tires',  price: 350,  time: 'sezon',    title: 'Depozitarea sezonieră a unui set',     desc: 'Spălare, marcare și depozitare până la următoarea schimbare de sezon.' }
  ]
};

/* =============================================================================
   Цены пакетов ТО: [Базовое, Полное, Сезонное] для каждого типа кузова
   ============================================================================= */
var PRICING = {
  ru: {
    car: ['890 MDL', '1 690 MDL', '2 690 MDL'],
    suv: ['1 190 MDL', '2 190 MDL', '3 390 MDL']
  },
  ro: {
    car: ['890 MDL', '1 690 MDL', '2 690 MDL'],
    suv: ['1 190 MDL', '2 190 MDL', '3 390 MDL']
  }
};
