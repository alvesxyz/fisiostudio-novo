// FisioStudio v2: comportamento mínimo; o conteúdo funciona sem JavaScript.
(function () {
  'use strict';

  // Cabeçalho: fica fixo e sólido depois do herói
  var header = document.querySelector('.site-header');
  if (header && !header.classList.contains('is-solid')) {
    var hero = document.querySelector('.hero');
    var onScroll = function () {
      var past = window.scrollY > (hero ? hero.offsetHeight - 120 : 80);
      header.classList.toggle('is-fixed', past);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // Menu em ecrãs pequenos
  var toggle = document.querySelector('.menu-toggle');
  var menu = document.getElementById('menu');
  if (toggle && menu) {
    var close = function () { menu.classList.remove('is-open'); toggle.setAttribute('aria-expanded', 'false'); };
    toggle.addEventListener('click', function () {
      var open = menu.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
      if (open) { var first = menu.querySelector('a'); if (first) first.focus(); }
    });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) close(); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('is-open')) { close(); toggle.focus(); }
    });
    header.addEventListener('focusout', function (e) {
      if (menu.classList.contains('is-open') && e.relatedTarget && !header.contains(e.relatedTarget)) close();
    });
  }

  // Carrossel de especialidades
  var rail = document.querySelector('[data-rail]');
  if (rail) {
    var prev = document.querySelector('[data-rail-prev]');
    var next = document.querySelector('[data-rail-next]');
    var step = function () { var c = rail.querySelector('.svc'); return c ? c.getBoundingClientRect().width + 20 : 320; };
    var motion = function () { return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'; };
    var update = function () {
      prev.setAttribute('aria-disabled', String(rail.scrollLeft < 8));
      next.setAttribute('aria-disabled', String(rail.scrollLeft + rail.clientWidth > rail.scrollWidth - 8));
    };
    prev.addEventListener('click', function () { if (prev.getAttribute('aria-disabled') === 'true') return; rail.scrollBy({ left: -step(), behavior: motion() }); });
    next.addEventListener('click', function () { if (next.getAttribute('aria-disabled') === 'true') return; rail.scrollBy({ left: step(), behavior: motion() }); });
    rail.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
  }

  // Onde tratamos: separadores em pílula (padrão WAI-ARIA Tabs)
  var tablist = document.querySelector('[data-places]');
  if (tablist) {
    var tabs = Array.prototype.slice.call(tablist.querySelectorAll('[role="tab"]'));
    var panels = tabs.map(function (t) { return document.getElementById(t.getAttribute('aria-controls')); });
    var select = function (i, focus) {
      tabs.forEach(function (t, k) {
        var on = k === i;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        panels[k].hidden = !on;
      });
      if (focus) tabs[i].focus();
    };
    select(0, false);
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { select(i, false); });
      t.addEventListener('keydown', function (e) {
        var n = null;
        if (e.key === 'ArrowRight') n = (i + 1) % tabs.length;
        if (e.key === 'ArrowLeft') n = (i - 1 + tabs.length) % tabs.length;
        if (e.key === 'Home') n = 0;
        if (e.key === 'End') n = tabs.length - 1;
        if (n !== null) { e.preventDefault(); select(n, true); }
      });
    });
  }

  // Botões "Pedir proposta" marcam a opção certa no formulário
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-pedido]');
    if (!b) return;
    var box = document.querySelector('input[name="pedido"][value="proposta"]');
    if (box) box.checked = true;
  });

  // Artigos: filtrar por tema
  var filters = document.querySelector('[data-filters]');
  if (filters) {
    var posts = Array.prototype.slice.call(document.querySelectorAll('[data-posts] .post'));
    var count = document.querySelector('[data-filter-status]');
    filters.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-filter]');
      if (!btn) return;
      var cat = btn.getAttribute('data-filter');
      filters.querySelectorAll('[data-filter]').forEach(function (b) { b.setAttribute('aria-pressed', String(b === btn)); });
      var shown = 0;
      posts.forEach(function (p) {
        var on = cat === 'todos' || p.getAttribute('data-cat') === cat;
        p.hidden = !on;
        if (on) shown++;
      });
      if (count) count.textContent = shown === 1 ? '1 artigo' : shown + ' artigos';
    });
  }

  // Aparecer suavemente ao entrar no ecrã
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && items.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('is-in'); });
  }

  // Formulários (marcação e lares): validação acessível e envio por email
  var ENDPOINT = 'https://formsubmit.co/ajax/fisiostudioab@gmail.com';
  var CLINIC_EMAIL = 'fisiostudioab@gmail.com';

  Array.prototype.forEach.call(document.querySelectorAll('[data-form]'), function (form) {
    var status = form.querySelector('.form-status');
    var button = form.querySelector('button[type="submit"]');
    var buttonText = button ? button.textContent : '';

    var setError = function (name, show) {
      var err = document.getElementById('erro-' + name);
      if (err) err.hidden = !show;
      form.querySelectorAll('[name="' + name + '"]').forEach(function (f) {
        if (show) f.setAttribute('aria-invalid', 'true');
        else f.removeAttribute('aria-invalid');
      });
    };

    var check = function () {
      var problems = [];
      var seen = {};
      form.querySelectorAll('[required], [data-required-group]').forEach(function (node) {
        var name = node.getAttribute('data-required-group') || node.name;
        if (!name || seen[name]) return;
        seen[name] = true;
        var ok;
        if (node.hasAttribute('data-required-group')) {
          ok = form.querySelectorAll('[name="' + name + '"]:checked').length > 0;
        } else if (node.type === 'checkbox') {
          ok = node.checked;
        } else if (node.type === 'radio') {
          ok = form.querySelectorAll('[name="' + name + '"]:checked').length > 0;
        } else if (node.type === 'email') {
          ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(node.value.trim());
        } else if (node.type === 'tel') {
          ok = node.value.replace(/\D/g, '').length >= 9;
        } else {
          ok = node.value.trim().length > 0;
        }
        setError(name, !ok);
        if (!ok) problems.push(name);
      });
      // Email opcional: só valida se estiver preenchido
      form.querySelectorAll('input[type="email"]:not([required])').forEach(function (node) {
        var v = node.value.trim();
        var ok = !v || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
        setError(node.name, !ok);
        if (!ok) problems.push(node.name);
      });
      return problems;
    };

    var collect = function () {
      var data = {};
      var groups = {};
      Array.prototype.forEach.call(form.elements, function (f) {
        if (!f.name || f.name.charAt(0) === '_' || f.type === 'submit') return;
        var label = f.getAttribute('data-label') || (f.closest('fieldset') && f.closest('fieldset').getAttribute('data-label')) || f.name;
        if (f.type === 'checkbox' || f.type === 'radio') {
          if (!f.checked) return;
          var text = f.getAttribute('data-value') || f.value;
          if (f.name === 'consentimento') { data['Consentimento'] = 'Sim'; return; }
          groups[label] = (groups[label] ? groups[label] + '; ' : '') + text;
          return;
        }
        if (f.tagName === 'SELECT') { data[label] = f.options[f.selectedIndex].text; return; }
        var v = f.value.trim();
        if (v) data[label] = v;
      });
      Object.keys(groups).forEach(function (k) { data[k] = groups[k]; });
      return data;
    };

    var mailtoFrom = function (subject, data) {
      var body = Object.keys(data).map(function (k) { return k + ': ' + data[k]; }).join('\n');
      return 'mailto:' + CLINIC_EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    };

    var show = function (kind, html) {
      status.className = 'form-status form-status--' + kind;
      status.innerHTML = html;
      status.focus();
    };

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var problems = check();
      if (problems.length) {
        var msgs = problems.map(function (n) {
          var err = document.getElementById('erro-' + n);
          return err ? err.textContent : '';
        });
        status.className = 'form-status form-status--error';
        status.textContent = (problems.length === 1 ? 'Falta corrigir 1 campo. ' : 'Faltam corrigir ' + problems.length + ' campos. ') + msgs.join(' ');
        var first = form.querySelector('[name="' + problems[0] + '"]');
        if (first) first.focus();
        return;
      }
      if (form.elements._honey && form.elements._honey.value) return;

      var data = collect();
      var pick = function (n) { return form.elements[n] && form.elements[n].value ? form.elements[n].value.trim() : ''; };
      var who = pick('instituicao') || pick('nome') || pick('news_email');
      var subject = (form.getAttribute('data-subject') || 'Pedido pelo site') + ' - ' + who;
      var fallback = mailtoFrom(subject, data);
      var payload = Object.assign({ _subject: subject, _template: 'table', _captcha: 'false' }, data);
      if (data.Email) payload._replyto = data.Email;

      button.disabled = true;
      button.setAttribute('aria-busy', 'true');
      button.textContent = 'A enviar…';
      status.className = 'form-status';
      status.textContent = '';

      var done = function () {
        button.disabled = false;
        button.removeAttribute('aria-busy');
        button.textContent = buttonText;
      };

      fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload)
      }).then(function (r) { return r.json(); }).then(function (res) {
        done();
        if (res && (res.success === true || res.success === 'true')) {
          show('ok', form.getAttribute('data-success'));
          form.reset();
        } else {
          throw new Error('envio recusado');
        }
      }).catch(function () {
        done();
        show('error', 'Não conseguimos enviar o pedido pelo site. <a href="' + fallback + '">Enviar por email</a> (abre o seu email com o pedido já escrito) ou ligue para o <a href="tel:+351963108844">963 108 844</a>.');
      });
    });

    var recheck = function (e) {
      if (e.target.getAttribute('aria-invalid') !== 'true' && !status.classList.contains('form-status--error')) return;
      if (!check().length && status.classList.contains('form-status--error')) { status.className = 'form-status'; status.textContent = ''; }
    };
    form.addEventListener('input', recheck);
    form.addEventListener('change', recheck);

    // Pré-preencher a partir do link ou da barra de marcação (?servico=&local=&para=)
    var params = new URLSearchParams(location.search);
    var sel = form.querySelector('select[name="servico"]');
    var wanted = params.get('servico');
    if (sel && wanted) {
      Array.prototype.forEach.call(sel.options, function (o) { if (o.value === wanted) sel.value = wanted; });
    }
    ['local', 'para'].forEach(function (n) {
      var v = params.get(n);
      if (!v) return;
      var r = form.querySelector('input[name="' + n + '"][value="' + v + '"]');
      if (r) r.checked = true;
    });
  });
})();
