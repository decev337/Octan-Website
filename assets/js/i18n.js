/* =============================================================================
   i18n.js — переключение языка (RU / RO).

   Разметка размечается двумя атрибутами:
     data-i18n="hero.lead"                         — подставляет текст в элемент
     data-i18n-attr="placeholder:contact.fNamePh"  — подставляет в атрибут
                                                     (несколько пар — через «;»)
   ============================================================================= */
(function () {
  'use strict';

  var STORAGE_KEY = 'octan:lang';
  var DEFAULT_LANG = 'ru';
  var current = DEFAULT_LANG;

  /* Достаёт значение по пути вида 'catalog.cats.diag' */
  function lookup(lang, path) {
    var node = I18N[lang];
    var parts = path.split('.');

    for (var i = 0; i < parts.length; i++) {
      if (node == null) return null;
      node = node[parts[i]];
    }

    return typeof node === 'string' ? node : null;
  }

  /* localStorage на file:// может быть недоступен — не роняем из-за этого сайт */
  function readStored() {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch (e) {
      return null;
    }
  }

  function writeStored(lang) {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      /* приватный режим или файловый протокол — просто не запоминаем */
    }
  }

  function applyTextNodes(lang) {
    var nodes = document.querySelectorAll('[data-i18n]');

    for (var i = 0; i < nodes.length; i++) {
      var value = lookup(lang, nodes[i].getAttribute('data-i18n'));
      if (value !== null) nodes[i].textContent = value;
    }
  }

  function applyAttributes(lang) {
    var nodes = document.querySelectorAll('[data-i18n-attr]');

    for (var i = 0; i < nodes.length; i++) {
      var pairs = nodes[i].getAttribute('data-i18n-attr').split(';');

      for (var j = 0; j < pairs.length; j++) {
        var pair = pairs[j].trim();
        if (!pair) continue;

        var split = pair.indexOf(':');
        if (split < 1) continue;

        var attr = pair.slice(0, split).trim();
        var value = lookup(lang, pair.slice(split + 1).trim());
        if (value !== null) nodes[i].setAttribute(attr, value);
      }
    }
  }

  function applyMeta(lang) {
    var title = lookup(lang, 'meta.title');
    var description = lookup(lang, 'meta.description');
    var meta = document.querySelector('meta[name="description"]');
    var ogTitle = document.querySelector('meta[property="og:title"]');
    var ogDesc = document.querySelector('meta[property="og:description"]');

    if (title) document.title = title;
    if (description && meta) meta.setAttribute('content', description);
    if (title && ogTitle) ogTitle.setAttribute('content', title);
    if (description && ogDesc) ogDesc.setAttribute('content', description);
  }

  function syncSwitcher(lang) {
    var buttons = document.querySelectorAll('[data-lang-btn]');

    for (var i = 0; i < buttons.length; i++) {
      var isActive = buttons[i].getAttribute('data-lang-btn') === lang;
      buttons[i].setAttribute('aria-pressed', isActive ? 'true' : 'false');
    }
  }

  function setLang(lang, options) {
    if (!I18N[lang]) lang = DEFAULT_LANG;
    current = lang;

    document.documentElement.setAttribute('lang', lang);
    applyTextNodes(lang);
    applyAttributes(lang);
    applyMeta(lang);
    syncSwitcher(lang);

    if (!options || options.persist !== false) writeStored(lang);

    /* Сообщаем остальным скриптам — каталог и цены пересобираются на этом событии */
    document.dispatchEvent(new CustomEvent('langchange', { detail: { lang: lang } }));
  }

  /* Румынский показываем носителям ro/mo, всем остальным — русский:
     сайт молдавский, и русская версия здесь понятнее большинству посетителей,
     чем румынская — англоязычной версии у сайта пока нет. */
  function pickByLocale(tag) {
    var lang = String(tag || '').toLowerCase().split('-')[0];
    if (!lang) return null;

    if (lang === 'ro' || lang === 'mo') return 'ro';
    if (lang === 'ru' || lang === 'uk' || lang === 'be') return 'ru';

    return null;
  }

  function detectInitial() {
    var stored = readStored();
    if (stored && I18N[stored]) return stored;

    /* navigator.languages отражает весь список предпочтений пользователя,
       navigator.language — только первый. Идём по списку и берём первое
       совпадение, чтобы не промахнуться на редком основном языке. */
    var list = navigator.languages && navigator.languages.length
      ? navigator.languages
      : [navigator.language];

    for (var i = 0; i < list.length; i++) {
      var match = pickByLocale(list[i]);
      if (match) return match;
    }

    return DEFAULT_LANG;
  }

  function bindSwitcher() {
    var buttons = document.querySelectorAll('[data-lang-btn]');

    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener('click', function (event) {
        setLang(event.currentTarget.getAttribute('data-lang-btn'));
      });
    }
  }

  function init() {
    bindSwitcher();
    setLang(detectInitial(), { persist: false });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  /* Наружу — чтобы main.js мог спросить текущий язык */
  window.OctanI18n = {
    get lang() { return current; },
    t: function (path) { return lookup(current, path); },
    set: setLang
  };
})();
