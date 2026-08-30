/* =============================================================================
   main.js — поведение страницы:
   навбар, мобильное меню, появление при скролле, каталог с фильтром и поиском,
   тумблер цен, подсветка активного раздела, валидация и отправка формы.
   ============================================================================= */
(function () {
  'use strict';

  /* ===========================================================================
     НАСТРОЙКА ОТПРАВКИ ЗАЯВОК

     Вставьте сюда endpoint формы — и заявки начнут приходить на почту.
     Пока строка пустая, форма работает в демо-режиме: валидирует поля
     и показывает экран успеха, но никуда не отправляет.

     Formspree:  зарегистрируйтесь на formspree.io, создайте форму,
                 скопируйте её адрес вида https://formspree.io/f/xxxxxxxx
     Web3Forms, Getform, Basin настраиваются так же — любой сервис,
     принимающий POST с FormData и отвечающий 2xx, подойдёт.

     Важно: fetch не работает при открытии файла по file:// — проверять
     отправку нужно на хостинге (GitHub Pages подойдёт).
     =========================================================================== */
  var FORM_ENDPOINT = '';

  var t = function (key) {
    return (window.OctanI18n && window.OctanI18n.t(key)) || '';
  };

  var lang = function () {
    return (window.OctanI18n && window.OctanI18n.lang) || 'ru';
  };

  /* ---------------------------------------------------------------- Навбар -- */
  function initNav() {
    var nav = document.querySelector('[data-nav]');
    var burger = document.querySelector('[data-burger]');
    var mobile = document.querySelector('[data-mobile-menu]');
    var main = document.getElementById('main');
    var footer = document.querySelector('.footer');
    if (!nav) return;

    var menuOpen = false;

    /* Уплотняем панель после небольшой прокрутки.
       Пока меню открыто, body переведён в position:fixed и scrollY обнуляется —
       без этой проверки навбар на глазах терял бы фон при открытии меню */
    var onScroll = function () {
      if (menuOpen) return;
      nav.classList.toggle('is-scrolled', window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    if (!burger || !mobile) return;

    var savedScrollY = 0;

    /* overflow:hidden на body не держит скролл в Safari на iOS — фон всё
       равно можно протащить пальцем. Фиксируем body через position:fixed
       со смещением на текущий scrollY и возвращаем его при закрытии. */
    var lockScroll = function () {
      savedScrollY = window.scrollY;
      document.body.style.position = 'fixed';
      document.body.style.top = -savedScrollY + 'px';
      document.body.style.left = '0';
      document.body.style.right = '0';
    };

    var unlockScroll = function () {
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.left = '';
      document.body.style.right = '';
      window.scrollTo(0, savedScrollY);
    };

    var setOpen = function (open) {
      menuOpen = open;
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      mobile.classList.toggle('is-open', open);

      if (open) lockScroll(); else unlockScroll();

      /* Пока открыт оверлей, контент под ним визуально скрыт, но без inert
         остаётся в порядке табуляции — Tab и скринридер уходят «под» меню.
         inert выключает фокус и доступность для всего, что лежит ниже. */
      if (main) main.toggleAttribute('inert', open);
      if (footer) footer.toggleAttribute('inert', open);

      /* Позиция восстановлена — пересчитываем фон навбара по реальному скроллу */
      if (!open) onScroll();
    };

    burger.addEventListener('click', function () {
      setOpen(burger.getAttribute('aria-expanded') !== 'true');
    });

    /* Закрываем по клику на пункт и по Escape */
    mobile.addEventListener('click', function (event) {
      if (event.target.closest('a')) setOpen(false);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') setOpen(false);
    });
  }

  /* ------------------------------------------- Подсветка активного раздела -- */
  function initActiveLink() {
    var links = document.querySelectorAll('[data-nav-link]');
    var sections = [];
    if (!links.length || !('IntersectionObserver' in window)) return;

    for (var i = 0; i < links.length; i++) {
      var target = document.querySelector(links[i].getAttribute('href'));
      if (target) sections.push(target);
    }

    /* Держим множество секций в центральной полосе экрана и пересобираем
       подсветку целиком — иначе последний активный пункт «залипает»,
       когда в полосе не осталось ни одной секции (например, на самом верху) */
    var inBand = [];

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var at = inBand.indexOf(entry.target);

        if (entry.isIntersecting && at === -1) inBand.push(entry.target);
        else if (!entry.isIntersecting && at !== -1) inBand.splice(at, 1);
      });

      var activeId = inBand.length ? '#' + inBand[inBand.length - 1].id : null;

      for (var i = 0; i < links.length; i++) {
        links[i].classList.toggle('is-active', links[i].getAttribute('href') === activeId);
      }
    }, { rootMargin: '-45% 0px -50% 0px' });

    sections.forEach(function (section) { observer.observe(section); });
  }

  /* ------------------------------------------------ Появление при скролле -- */
  function initReveal() {
    var items = document.querySelectorAll('.reveal');
    if (!items.length) return;

    /* Без IntersectionObserver просто показываем всё сразу */
    if (!('IntersectionObserver' in window)) {
      for (var i = 0; i < items.length; i++) items[i].classList.add('is-visible');
      return;
    }

    var observer = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });

    for (var j = 0; j < items.length; j++) {
      /* Небольшая каскадная задержка внутри одной группы */
      var index = Number(items[j].getAttribute('data-reveal-index') || 0);
      items[j].style.setProperty('--reveal-delay', (index * 80) + 'ms');
      observer.observe(items[j]);
    }
  }

  /* ---------------------------------------------------------- Каталог ------ */
  /* Каталог рисуется из данных: разметка на 29 позиций × 2 языка руками
     не поддерживается, а фильтр и поиск всё равно требуют JS. */
  function initCatalog() {
    if (typeof CATALOG === 'undefined' || typeof CATEGORIES === 'undefined') return;

    var grid = document.querySelector('[data-catalog-grid]');
    var filters = document.querySelector('[data-catalog-filters]');
    var search = document.querySelector('[data-catalog-search]');
    var count = document.querySelector('[data-catalog-count]');
    var empty = document.querySelector('[data-catalog-empty]');
    if (!grid || !filters) return;

    var activeCat = 'all';
    var query = '';

    /* Плюрализация: у русского три формы, у румынского — три с «de» после 20 */
    var plural = function (n) {
      if (lang() === 'ro') {
        if (n === 1) return t('catalog.countOne');
        return (n % 100 >= 1 && n % 100 <= 19) ? t('catalog.countFew') : t('catalog.countMany');
      }

      var mod10 = n % 10;
      var mod100 = n % 100;

      if (mod10 === 1 && mod100 !== 11) return t('catalog.countOne');
      if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return t('catalog.countFew');
      return t('catalog.countMany');
    };

    var catName = function (key) {
      return t('catalog.cats.' + key) || key;
    };

    /* Пробелы-разделители тысяч: 1800 → «1 800». Неразрывный, чтобы число
       не переносилось по строке. */
    var money = function (value) {
      return String(value).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    };

    var el = function (tag, className, text) {
      var node = document.createElement(tag);
      if (className) node.className = className;
      if (text != null) node.textContent = text;
      return node;
    };

    var buildFilters = function () {
      filters.textContent = '';

      var keys = ['all'].concat(CATEGORIES);

      keys.forEach(function (key) {
        var button = el('button', 'filters__btn', catName(key));
        button.type = 'button';
        button.setAttribute('data-cat', key);
        button.setAttribute('aria-pressed', key === activeCat ? 'true' : 'false');

        button.addEventListener('click', function () {
          activeCat = key;
          render();
        });

        filters.appendChild(button);
      });
    };

    var syncFilters = function () {
      var buttons = filters.querySelectorAll('[data-cat]');

      for (var i = 0; i < buttons.length; i++) {
        buttons[i].setAttribute(
          'aria-pressed',
          buttons[i].getAttribute('data-cat') === activeCat ? 'true' : 'false'
        );
      }
    };

    /* Глиф категории. SVG живёт в своём пространстве имён, обычный
       createElement собрал бы тег, который браузер не отрисует. */
    var NS = 'http://www.w3.org/2000/svg';

    var buildGlyph = function (cat) {
      var paths = (typeof CAT_ICONS !== 'undefined') && CAT_ICONS[cat];
      var box = el('span', 'item__glyph');
      if (!paths) return box;

      var svg = document.createElementNS(NS, 'svg');
      svg.setAttribute('viewBox', '0 0 24 24');
      svg.setAttribute('fill', 'none');
      svg.setAttribute('stroke', 'currentColor');
      svg.setAttribute('stroke-width', '1.7');
      svg.setAttribute('stroke-linecap', 'round');
      svg.setAttribute('stroke-linejoin', 'round');
      /* Картинка декоративная: рядом лежит название категории словами */
      svg.setAttribute('aria-hidden', 'true');

      var path = document.createElementNS(NS, 'path');
      path.setAttribute('d', paths);
      svg.appendChild(path);
      box.appendChild(svg);

      return box;
    };

    var buildCard = function (item) {
      var card = el('article', 'card card--hover item');

      var top = el('div', 'item__top');

      var mark = el('div', 'item__mark');
      mark.appendChild(buildGlyph(item.cat));
      mark.appendChild(el('span', 'item__cat', catName(item.cat)));

      top.appendChild(mark);
      top.appendChild(el('span', 'item__time', item.time));
      card.appendChild(top);

      card.appendChild(el('h3', 'item__title', item.title));
      card.appendChild(el('p', 'item__desc', item.desc));

      var foot = el('div', 'item__foot');

      var price = el('div', 'item__price');
      price.appendChild(el('span', 'item__price-from', t('catalog.from')));
      price.appendChild(el('span', 'item__price-val', money(item.price) + ' ' + t('catalog.currency')));
      foot.appendChild(price);

      var book = el('button', 'btn btn--ghost btn--sm', t('catalog.book'));
      book.type = 'button';
      book.addEventListener('click', function () { bookItem(item); });
      foot.appendChild(book);

      card.appendChild(foot);
      return card;
    };

    /* Клик по «Записаться» — переносим позицию в форму, чтобы человеку
       не пришлось переписывать название работы руками */
    var bookItem = function (item) {
      var form = document.querySelector('[data-form]');
      var contact = document.getElementById('contact');

      if (form) {
        var service = form.elements.service;
        var message = form.elements.message;

        if (service) service.value = item.cat;
        if (message && !message.value.trim()) message.value = item.title;
      }

      if (contact) contact.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    var matches = function (item) {
      if (activeCat !== 'all' && item.cat !== activeCat) return false;
      if (!query) return true;

      var haystack = (item.title + ' ' + item.desc + ' ' + catName(item.cat)).toLowerCase();
      return haystack.indexOf(query) !== -1;
    };

    var render = function () {
      var items = CATALOG[lang()] || CATALOG.ru;
      var shown = items.filter(matches);

      grid.textContent = '';
      shown.forEach(function (item) { grid.appendChild(buildCard(item)); });

      if (empty) {
        empty.hidden = shown.length > 0;
        empty.textContent = t('catalog.empty');
      }

      if (count) {
        count.textContent = shown.length
          ? t('catalog.shown') + ' ' + shown.length + ' ' + plural(shown.length)
          : '';
      }

      syncFilters();
    };

    if (search) {
      search.addEventListener('input', function () {
        query = search.value.trim().toLowerCase();
        render();
      });
    }

    buildFilters();
    render();

    /* Смена языка перерисовывает и подписи фильтров, и сами карточки */
    document.addEventListener('langchange', function () {
      buildFilters();
      render();
    });
  }

  /* ------------------------------------------------------ Тумблер цен ------ */
  function initPricing() {
    /* Если content.js не подгрузился (сеть моргнула, опечатка в пути),
       PRICING не существует — без этой проверки ReferenceError уронит init()
       и до initForm() дело не дойдёт: форма перестанет работать целиком */
    if (typeof PRICING === 'undefined') return;

    var buttons = document.querySelectorAll('[data-body]');
    var values = document.querySelectorAll('[data-plan]');
    if (!values.length) return;

    var body = 'car';

    var render = function () {
      var table = (PRICING[lang()] || PRICING.ru)[body];
      if (!table) return;

      for (var i = 0; i < values.length; i++) {
        var index = Number(values[i].getAttribute('data-plan'));
        if (table[index]) values[i].textContent = table[index];
      }

      for (var j = 0; j < buttons.length; j++) {
        buttons[j].setAttribute(
          'aria-pressed',
          buttons[j].getAttribute('data-body') === body ? 'true' : 'false'
        );
      }
    };

    for (var k = 0; k < buttons.length; k++) {
      buttons[k].addEventListener('click', function (event) {
        body = event.currentTarget.getAttribute('data-body');
        render();
      });
    }

    render();
    document.addEventListener('langchange', render);
  }

  /* ------------------------------- Список направлений в форме -------------- */
  /* Собираем <option> из тех же категорий, что и фильтры каталога: так
     список направлений не разъедется с каталогом при правке контента */
  function initServiceSelect() {
    if (typeof CATEGORIES === 'undefined') return;

    var select = document.querySelector('[data-service-select]');
    if (!select) return;

    var fill = function () {
      var previous = select.value;
      select.textContent = '';

      var placeholder = document.createElement('option');
      placeholder.value = '';
      placeholder.textContent = t('contact.fServicePh');
      placeholder.disabled = true;
      placeholder.selected = true;
      select.appendChild(placeholder);

      CATEGORIES.forEach(function (key) {
        var option = document.createElement('option');
        option.value = key;
        option.textContent = t('catalog.cats.' + key) || key;
        select.appendChild(option);
      });

      var other = document.createElement('option');
      other.value = 'other';
      other.textContent = t('contact.fServiceOther');
      select.appendChild(other);

      /* Не сбрасываем то, что человек уже выбрал, при смене языка */
      if (previous) select.value = previous;
    };

    fill();
    document.addEventListener('langchange', fill);
  }

  /* ---------------------------------------------------- Валидация формы ---- */
  function initForm() {
    var form = document.querySelector('[data-form]');
    if (!form) return;

    var success = form.querySelector('[data-form-success]');
    var again = form.querySelector('[data-form-again]');

    var EMAIL = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;

    /* Правила: имя поля → проверка + ключ сообщения об ошибке */
    var rules = {
      name: {
        error: 'contact.errName',
        test: function (value) { return value.trim().length >= 2; }
      },
      phone: {
        error: 'contact.errPhone',
        test: function (value) {
          var digits = value.replace(/\D/g, '');
          return /^[\d\s+()-]+$/.test(value.trim()) && digits.length >= 10 && digits.length <= 15;
        }
      },
      email: {
        error: 'contact.errEmail',
        test: function (value) { return EMAIL.test(value.trim()); }
      },
      car: {
        error: 'contact.errCar',
        test: function (value) { return value.trim().length >= 2; }
      },
      service: {
        error: 'contact.errService',
        test: function (value) { return value !== ''; }
      },
      message: {
        error: 'contact.errMsg',
        test: function (value) { return value.trim().length >= 5; }
      },
      consent: {
        error: 'contact.errConsent',
        test: function (value, field) { return field.checked; }
      }
    };

    var wrapperOf = function (field) {
      return field.closest('.field') || field.closest('.checkbox');
    };

    var showError = function (field, messageKey) {
      var wrapper = wrapperOf(field);
      if (!wrapper) return;

      wrapper.classList.add('has-error');
      field.setAttribute('aria-invalid', 'true');

      var slot = wrapper.querySelector('.field__error');
      if (slot) {
        slot.textContent = t(messageKey);
        slot.setAttribute('data-i18n', messageKey);
      }
    };

    var clearError = function (field) {
      var wrapper = wrapperOf(field);
      if (!wrapper) return;

      wrapper.classList.remove('has-error');
      field.removeAttribute('aria-invalid');

      var slot = wrapper.querySelector('.field__error');
      /* Снимаем ключ, иначе при смене языка ошибка «всплывёт» заново */
      if (slot) slot.removeAttribute('data-i18n');
    };

    var validateField = function (name) {
      var field = form.elements[name];
      var rule = rules[name];
      if (!field || !rule) return true;

      if (rule.test(field.value, field)) {
        clearError(field);
        return true;
      }

      showError(field, rule.error);
      return false;
    };

    var submitBtn = form.querySelector('button[type="submit"]');
    var sendError = form.querySelector('[data-form-send-error]');

    var showSuccess = function () {
      form.classList.add('is-sent');
      if (!success) return;

      success.classList.add('is-shown');
      success.setAttribute('tabindex', '-1');
      success.focus();
    };

    /* Блокируем повторные нажатия, пока запрос в полёте */
    var setBusy = function (busy) {
      if (!submitBtn) return;

      submitBtn.disabled = busy;
      submitBtn.setAttribute('aria-busy', busy ? 'true' : 'false');
      submitBtn.textContent = busy
        ? (t('contact.sending') || 'Отправляем…')
        : (t('contact.submit') || 'Записаться на сервис');
    };

    var showSendError = function () {
      if (!sendError) return;
      sendError.textContent = t('contact.errSend');
      sendError.setAttribute('data-i18n', 'contact.errSend');
      sendError.hidden = false;
    };

    var hideSendError = function () {
      if (!sendError) return;
      sendError.hidden = true;
      sendError.removeAttribute('data-i18n');
    };

    /* Проверяем на blur, а после первой ошибки — сразу при вводе */
    Object.keys(rules).forEach(function (name) {
      var field = form.elements[name];
      if (!field) return;

      field.addEventListener('blur', function () { validateField(name); });

      field.addEventListener('input', function () {
        var wrapper = wrapperOf(field);
        if (wrapper && wrapper.classList.contains('has-error')) validateField(name);
      });

      if (field.type === 'checkbox' || field.tagName === 'SELECT') {
        field.addEventListener('change', function () { validateField(name); });
      }
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      /* Honeypot: скрытое от людей поле, которое видят и заполняют только
         боты. Если оно непустое — молча отбрасываем заявку, без ошибок
         и без экрана успеха, чтобы не подсказывать боту, что его поймали */
      var honeypot = form.elements.website;
      if (honeypot && honeypot.value) return;

      var firstInvalid = null;

      Object.keys(rules).forEach(function (name) {
        if (!validateField(name) && !firstInvalid) firstInvalid = form.elements[name];
      });

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      /* Endpoint не настроен — демо-режим: показываем успех без отправки */
      if (!FORM_ENDPOINT) {
        showSuccess();
        return;
      }

      setBusy(true);
      hideSendError();

      fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form)
      })
        .then(function (response) {
          if (!response.ok) throw new Error('HTTP ' + response.status);
          setBusy(false);
          showSuccess();
        })
        .catch(function () {
          /* Не теряем заполненные поля: показываем ошибку и оставляем
             форму как есть, чтобы человек мог просто нажать ещё раз */
          setBusy(false);
          showSendError();
        });
    });

    if (again) {
      again.addEventListener('click', function () {
        form.reset();
        form.classList.remove('is-sent');
        if (success) success.classList.remove('is-shown');
        hideSendError();

        Object.keys(rules).forEach(function (name) {
          if (form.elements[name]) clearError(form.elements[name]);
        });

        form.elements.name.focus();
      });
    }
  }

  /* ------------------------------------------------------------------ init -- */
  /* Каждый блок инициализации независим: если один упадёт (например, из-за
     отсутствующего файла или неожиданной разметки), остальные всё равно
     должны запуститься — форма не должна умирать из-за поломки каталога */
  function safeInit(fn) {
    try {
      fn();
    } catch (e) {
      if (window.console) console.error(e);
    }
  }

  function init() {
    safeInit(initNav);
    safeInit(initActiveLink);
    safeInit(initReveal);
    safeInit(initCatalog);
    safeInit(initPricing);
    safeInit(initServiceSelect);
    safeInit(initForm);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
