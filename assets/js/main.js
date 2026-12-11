(function () {
  'use strict';
  document.documentElement.classList.remove('no-js');

  // ----- Menu mobile -----
  var burger = document.getElementById('burger');
  var menu = document.getElementById('menu');
  function closeMenu() {
    menu.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Ouvrir le menu');
  }
  burger.addEventListener('click', function () {
    var open = menu.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
  });
  menu.addEventListener('click', function (e) {
    if (e.target.closest('a')) closeMenu();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu.classList.contains('is-open')) { closeMenu(); burger.focus(); }
  });

  // ----- Barre de navigation au défilement -----
  var nav = document.getElementById('nav');
  function onScroll() { nav.classList.toggle('is-scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ----- Lien actif selon la section visible -----
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav__links a[href^="#"]'));
  var sections = links.map(function (a) { return document.querySelector(a.getAttribute('href')); }).filter(Boolean);
  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (a) { a.classList.toggle('is-active', a.getAttribute('href') === '#' + en.target.id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { spy.observe(s); });
  }

  // ----- Apparition discrète des blocs -----
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  }

  // ----- Année du pied de page -----
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // ----- Langues -----
  var cfg = window.I18N || { dict: { fr: {} }, defaultLang: 'fr', labels: {}, rtl: [] };
  var langs = Object.keys(cfg.dict);
  var originals = {};
  document.querySelectorAll('[data-i18n]').forEach(function (el) { originals[el.getAttribute('data-i18n')] = el.textContent; });

  function readLang() { try { return localStorage.getItem('lang'); } catch (e) { return null; } }
  function saveLang(l) { try { localStorage.setItem('lang', l); } catch (e) { /* stockage indisponible */ } }

  function applyLang(lang) {
    var d = cfg.dict[lang] || {};
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      el.textContent = d[k] || originals[k];
    });
    document.documentElement.lang = lang;
    document.documentElement.dir = cfg.rtl.indexOf(lang) >= 0 ? 'rtl' : 'ltr';
    document.querySelectorAll('#lang button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.lang === lang)); });
    saveLang(lang);
  }

  if (langs.length > 1) {
    var box = document.getElementById('lang');
    langs.forEach(function (l) {
      var b = document.createElement('button');
      b.type = 'button';
      b.dataset.lang = l;
      b.textContent = cfg.labels[l] || l.toUpperCase();
      b.addEventListener('click', function () { applyLang(l); });
      box.appendChild(b);
    });
    box.hidden = false;
    var saved = readLang();
    applyLang(langs.indexOf(saved) >= 0 ? saved : cfg.defaultLang);
  }

  // ----- Formulaire de contact (ouvre la messagerie) -----
  var form = document.getElementById('contact-form');
  var err = document.getElementById('form-error');
  var EMAIL = 'aboud.moktarhe@gmail.com';
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var fields = ['name', 'email', 'subject', 'message'].map(function (n) { return form.elements[n]; });
    var missing = [];
    fields.forEach(function (f) {
      var bad = !f.value.trim() || (f.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value.trim()));
      f.setAttribute('aria-invalid', String(bad));
      if (bad) missing.push(f);
    });
    if (missing.length) {
      err.textContent = 'Merci de remplir tous les champs avec une adresse e-mail valide.';
      err.hidden = false;
      missing[0].focus();
      return;
    }
    err.hidden = true;
    var v = function (n) { return form.elements[n].value.trim(); };
    var body = v('message') + '\n\n' + v('name') + '\n' + v('email');
    window.location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(v('subject')) + '&body=' + encodeURIComponent(body);
  });
})();
