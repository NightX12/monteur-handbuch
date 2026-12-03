(function () {
  'use strict';
  var KEY = 'installdata-admin-v1';
  var TOTAL_SEATS = 10;
  var BILLING_DATE = '2027-01-01';

  var I = {
    dashboard: '<path d="M3 11l9-8 9 8v9a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1z"/>',
    monteure: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    sitze: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    firma: '<path d="M6 3h12a1 1 0 011 1v17H5V4a1 1 0 011-1zM9 8h2M13 8h2M9 12h2M13 12h2M10 21v-4h4v4"/>',
    abrechnung: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/>',
    einstellungen: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6M16 4.6a3.5 3.5 0 010 6.8M21.5 20c0-2.8-1.7-4.8-4-5.6"/>',
    seat: '<path d="M7 3h6a2 2 0 012 2v7H7zM5 12h14v3a2 2 0 01-2 2H7a2 2 0 01-2-2zM8 17v4M16 17v4"/>',
    cal: '<rect x="3" y="4.5" width="18" height="16.5" rx="2.5"/><path d="M3 10h18M8 2.5v4M16 2.5v4"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
    filter: '<path d="M4 6h16M7 12h10M10 18h4"/>',
    chev: '<path d="M6 9l6 6 6-6"/>',
    unlock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 017.5-2"/>',
    schluessel: '<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M15 8l2 2"/>',
    userplus: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6M19 8v6M16 11h6"/>'
  };
  function icon(n) { return '<svg class="ico" viewBox="0 0 24 24">' + I[n] + '</svg>'; }

  var ROUTES = [
    ['dashboard', 'Dashboard'], ['monteure', 'Monteure'], ['sitze', 'Sitze'],
    ['firma', 'Firma'], ['abrechnung', 'Abrechnung'], ['schluessel', 'Schlüssel'], ['einstellungen', 'Einstellungen']
  ];

  /* ---------- State ---------- */
  function defaults() {
    var m = [
      { id: 'm1', name: 'Max Mustermann', email: 'max.mustermann@mustermann.de', role: 'Monteur', status: 'on', login: 'Heute, 07:42', seat: 1 },
      { id: 'm2', name: 'Anna Schneider', email: 'anna.schneider@mustermann.de', role: 'Monteur', status: 'on', login: 'Gestern, 16:18', seat: 2 },
      { id: 'm3', name: 'Tobias Weber', email: 'tobias.weber@mustermann.de', role: 'Monteur', status: 'on', login: '02.06.2025, 09:11', seat: 3 },
      { id: 'm4', name: 'Lukas Fischer', email: 'lukas.fischer@mustermann.de', role: 'Monteur', status: 'off', login: '15.05.2025, 11:37', seat: null },
      { id: 'm5', name: 'Julia Berger', email: 'julia.berger@mustermann.de', role: 'Monteur', status: 'on', login: 'Heute, 06:59', seat: 4 }
    ];
    m.forEach(function (x) { x.example = true; });
    var seats = [];
    for (var i = 1; i <= TOTAL_SEATS; i++) {
      var o = null;
      if (i <= 3) o = 'm' + i; else if (i === 4) o = 'm5'; else if (i <= 8) o = 'extra';
      seats.push({ n: i, who: o });
    }
    return { company: 'Mustermann Installationen GmbH', monteure: m, seats: seats, settings: { mail: true, weekly: false, compact: false } };
  }
  var state;
  function load() {
    try { var s = JSON.parse(localStorage.getItem(KEY)); if (s && s.monteure && s.seats) return s; } catch (e) {}
    return defaults();
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }
  state = load();

  function occupied() { return state.seats.filter(function (s) { return s.who; }).length; }
  function free() { return TOTAL_SEATS - occupied(); }
  function byId(id) { return state.monteure.filter(function (m) { return m.id === id; })[0]; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function daysToBilling() {
    var t = new Date(), a = Date.UTC(t.getFullYear(), t.getMonth(), t.getDate());
    var p = BILLING_DATE.split('-'), b = Date.UTC(+p[0], p[1] - 1, +p[2]);
    return Math.round((b - a) / 86400000);
  }
  function daysText() {
    var d = daysToBilling();
    if (d === 0) return 'Heute';
    if (d === 1) return 'In 1 Tag';
    if (d < 0) return 'Seit ' + (-d) + ' Tagen fällig';
    return 'In ' + d + ' Tagen';
  }

  /* ---------- Helpers ---------- */
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var toastT;
  function toast(msg) {
    var t = $('#toast'); t.textContent = msg; t.hidden = false;
    clearTimeout(toastT); toastT = setTimeout(function () { t.hidden = true; }, 2600);
  }
  function updateChrome() {
    $('#topSeats').textContent = occupied() + ' von ' + TOTAL_SEATS + ' Sitze belegt';
    $('#companyName').textContent = state.company;
    $('#companyMenuName').textContent = state.company;
  }
  function pill(s) { return '<span class="pill ' + s + '">' + (s === 'on' ? 'Aktiv' : 'Inaktiv') + '</span>'; }

  /* ---------- Monteure table (shared) ---------- */
  var tbl = { q: '', status: 'all' };
  function tableHtml() {
    return '<div class="card">' +
      '<div class="panel-toolbar">' +
        '<label class="search">' + icon('search') + '<input id="q" type="search" placeholder="Suchen nach Name oder E-Mail..." aria-label="Suchen nach Name oder E-Mail" value="' + esc(tbl.q) + '"></label>' +
        '<div class="filter-wrap"><button class="btn" id="filterBtn" aria-haspopup="true">' + icon('filter') + 'Filter<span id="filterBadge"></span>' + icon('chev') + '</button>' +
          '<div class="menu" id="filterMenu" hidden>' +
            [['all', 'Alle Status'], ['on', 'Aktiv'], ['off', 'Inaktiv']].map(function (o) {
              return '<div class="menu-item" data-status="' + o[0] + '"><span>' + o[1] + '</span><span class="menu-check"></span></div>';
            }).join('') +
          '</div></div>' +
        '<span class="spacer"></span>' +
        '<button class="btn btn-ghost" data-action="release">' + icon('unlock') + 'Sitz freigeben</button>' +
        '<button class="btn btn-primary" data-action="invite">' + icon('userplus') + 'Monteur einladen</button>' +
      '</div>' +
      '<table><thead><tr><th>Name</th><th>E-Mail</th><th>Rolle</th><th>Status</th><th>Letzter Login</th></tr></thead><tbody id="rows"></tbody></table>' +
      '<div class="table-note">Beispieldaten aus dem Entwurf (mit „Beispiel“ markiert). Änderungen werden nur lokal in diesem Browser gespeichert.</div>' +
    '</div>';
  }
  function fillRows() {
    var q = tbl.q.trim().toLowerCase();
    var list = state.monteure.filter(function (m) {
      if (tbl.status !== 'all' && m.status !== tbl.status) return false;
      return !q || m.name.toLowerCase().indexOf(q) > -1 || m.email.toLowerCase().indexOf(q) > -1;
    });
    $('#rows').innerHTML = list.length ? list.map(function (m) {
      return '<tr><td class="name">' + esc(m.name) + (m.example ? '<span class="tag">Beispiel</span>' : '') + '</td><td>' + esc(m.email) + '</td><td>' + esc(m.role) + '</td><td>' + pill(m.status) + '</td><td>' + esc(m.login) + '</td></tr>';
    }).join('') : '<tr><td colspan="5" class="empty">Keine Monteure gefunden.</td></tr>';
    $('#filterBadge').innerHTML = tbl.status === 'all' ? '' : ' <span class="filter-badge">' + (tbl.status === 'on' ? 'Aktiv' : 'Inaktiv') + '</span>';
    var items = document.querySelectorAll('#filterMenu .menu-item');
    for (var i = 0; i < items.length; i++) items[i].querySelector('.menu-check').textContent = items[i].dataset.status === tbl.status ? '✓' : '';
  }
  function bindTable() {
    fillRows();
    $('#q').addEventListener('input', function (e) { tbl.q = e.target.value; fillRows(); });
    $('#filterBtn').addEventListener('click', function (e) { e.stopPropagation(); closeMenus('filterMenu'); var m = $('#filterMenu'); m.hidden = !m.hidden; });
    $('#filterMenu').addEventListener('click', function (e) {
      var it = e.target.closest('.menu-item'); if (!it) return;
      tbl.status = it.dataset.status; fillRows(); $('#filterMenu').hidden = true;
    });
  }

  /* ---------- Views ---------- */
  var views = {
    dashboard: function () {
      return '<h1>Dashboard</h1><p class="sub">Übersicht über Ihre Monteure und Sitze.</p>' +
        '<div class="cards">' +
          '<div class="card stat"><div class="stat-icon">' + icon('users') + '</div><div><div class="stat-label">Aktive Monteure</div><div class="stat-value">' + occupied() + '</div></div></div>' +
          '<div class="card stat"><div class="stat-icon">' + icon('seat') + '</div><div><div class="stat-label">Verfügbare Sitze</div><div class="stat-value">' + free() + '</div></div></div>' +
          '<div class="card stat"><div class="stat-icon grey">' + icon('cal') + '</div><div><div class="stat-label">Nächste Abrechnung</div><div class="stat-value dark">01.01.2027</div><div class="stat-note">' + daysText() + '</div></div></div>' +
        '</div>' + tableHtml();
    },
    monteure: function () {
      return '<h1>Monteure</h1><p class="sub">Alle Monteure Ihrer Firma verwalten und neue Monteure einladen.</p>' + tableHtml();
    },
    sitze: function () {
      var cells = state.seats.map(function (s) {
        var title, sub = '', btn = '';
        if (!s.who) { title = 'Frei'; sub = 'Dieser Sitz ist verfügbar.'; btn = '<button class="btn btn-sm" data-action="invite">Besetzen</button>'; }
        else if (s.who === 'extra') { title = 'Weiterer Monteur'; sub = 'Nicht in den Beispieldaten aufgeführt'; btn = '<button class="btn btn-sm" data-release="' + s.n + '">Freigeben</button>'; }
        else { var m = byId(s.who); title = m ? esc(m.name) : 'Belegt'; sub = m ? esc(m.email) : ''; btn = '<button class="btn btn-sm" data-release="' + s.n + '">Freigeben</button>'; }
        return '<div class="seat' + (s.who ? '' : ' free') + '"><div class="seat-no">' + s.n + '</div><div class="seat-main"><div class="seat-title">' + title + '</div><div class="seat-sub">' + sub + '</div></div>' + btn + '</div>';
      }).join('');
      return '<h1>Sitze</h1><p class="sub">Jeder aktive Monteur belegt einen Sitz.</p>' +
        '<div class="cards">' +
          '<div class="card stat"><div class="stat-icon">' + icon('seat') + '</div><div><div class="stat-label">Gesamt</div><div class="stat-value dark">' + TOTAL_SEATS + '</div></div></div>' +
          '<div class="card stat"><div class="stat-icon">' + icon('users') + '</div><div><div class="stat-label">Belegt</div><div class="stat-value">' + occupied() + '</div></div></div>' +
          '<div class="card stat"><div class="stat-icon grey">' + icon('seat') + '</div><div><div class="stat-label">Frei</div><div class="stat-value dark">' + free() + '</div></div></div>' +
        '</div>' +
        '<div class="card"><div class="panel-toolbar"><b>Sitzübersicht</b><span class="spacer"></span>' +
          '<button class="btn btn-ghost" data-action="release">' + icon('unlock') + 'Sitz freigeben</button>' +
          '<button class="btn btn-primary" data-action="invite">' + icon('userplus') + 'Monteur einladen</button></div>' +
          '<div class="seat-grid" style="padding-top:4px">' + cells + '</div></div>';
    },
    firma: function () {
      return '<h1>Firma</h1><p class="sub">Stammdaten Ihrer Firma.</p>' +
        '<div class="card section" style="max-width:640px"><h2>Stammdaten</h2><p class="hint">Der Firmenname erscheint oben in der Leiste.</p>' +
          '<form id="firmForm"><div class="field"><label for="fname">Firmenname</label><input class="input" id="fname" value="' + esc(state.company) + '" maxlength="80"></div>' +
          '<div class="error" id="firmErr" hidden>Bitte einen Firmennamen eingeben.</div>' +
          '<button class="btn btn-primary" type="submit">Speichern</button></form></div>';
    },
    abrechnung: function () {
      var pct = Math.round(occupied() / TOTAL_SEATS * 100);
      return '<h1>Abrechnung</h1><p class="sub">Informationen zu Ihrer nächsten Abrechnung.</p>' +
        '<div class="two">' +
          '<div class="card section"><h2>Nächste Abrechnung</h2><p class="hint">Datum und Frist bis zur nächsten Abrechnung.</p>' +
            '<dl class="kv"><dt>Datum</dt><dd>01.01.2027</dd><dt>Verbleibend</dt><dd>' + daysText() + '</dd><dt>Firma</dt><dd>' + esc(state.company) + '</dd></dl></div>' +
          '<div class="card section"><h2>Sitze</h2><p class="hint">Belegte und freie Sitze.</p>' +
            '<div style="display:flex;justify-content:space-between;margin-bottom:8px"><b>' + occupied() + ' von ' + TOTAL_SEATS + ' Sitzen</b><span style="color:var(--muted)">' + free() + ' frei</span></div>' +
            '<div class="bar" role="progressbar" aria-valuenow="' + occupied() + '" aria-valuemin="0" aria-valuemax="' + TOTAL_SEATS + '"><span style="width:' + pct + '%"></span></div></div>' +
        '</div>' +
        '<p class="sub" style="margin-top:18px">In dieser Vorschau sind keine Beträge hinterlegt.</p>';
    },
    schluessel: function () { return window.MHAdminSchluessel.html(); },
    einstellungen: function () {
      var s = state.settings;
      function sw(id, on) { return '<span class="switch"><input type="checkbox" id="' + id + '"' + (on ? ' checked' : '') + '><i></i></span>'; }
      return '<h1>Einstellungen</h1><p class="sub">Darstellung und Benachrichtigungen anpassen.</p>' +
        '<div class="stack" style="max-width:720px">' +
        '<div class="card section"><h2>Benachrichtigungen</h2><p class="hint">Gelten nur für diese Vorschau.</p>' +
          '<div class="setting"><div><b>E-Mail-Benachrichtigungen</b><span class="d">Bei neuen Einladungen und freigegebenen Sitzen informieren.</span></div>' + sw('s_mail', s.mail) + '</div>' +
          '<div class="setting"><div><b>Wöchentliche Zusammenfassung</b><span class="d">Übersicht über Monteure und Sitze jede Woche.</span></div>' + sw('s_weekly', s.weekly) + '</div></div>' +
        '<div class="card section"><h2>Darstellung</h2><p class="hint">&nbsp;</p>' +
          '<div class="setting"><div><b>Kompakte Tabellen</b><span class="d">Weniger Abstand in den Tabellenzeilen.</span></div>' + sw('s_compact', s.compact) + '</div>' +
          '<div class="setting"><div><b>Sprache</b><span class="d">Die Oberfläche ist auf Deutsch.</span></div><select class="select" style="width:160px" disabled><option>Deutsch</option></select></div></div>' +
        '<div class="card section"><h2>Beispieldaten</h2><p class="hint">Setzt Monteure, Sitze und Firmenname auf den Stand des Entwurfs zurück.</p>' +
          '<button class="btn" id="resetBtn">Zurücksetzen</button></div></div>';
    }
  };

  /* ---------- Dialogs ---------- */
  function openModal(html) {
    var m = $('#modal'); m.innerHTML = '<div class="modal" role="dialog" aria-modal="true">' + html + '</div>'; m.hidden = false;
    var f = m.querySelector('input,select'); if (f) f.focus();
  }
  function closeModal() { $('#modal').hidden = true; $('#modal').innerHTML = ''; }

  function inviteDialog() {
    openModal('<h3>Monteur einladen</h3><p>Die Person wird lokal zur Tabelle hinzugefügt und belegt einen freien Sitz.</p>' +
      '<form id="inviteForm" novalidate><div class="field"><label for="iname">Name</label><input class="input" id="iname" maxlength="80" autocomplete="off"></div>' +
      '<div class="field"><label for="imail">E-Mail</label><input class="input" id="imail" type="email" maxlength="120" autocomplete="off"></div>' +
      '<div class="error" id="iErr" hidden></div>' +
      '<div class="modal-actions"><button type="button" class="btn" data-close>Abbrechen</button><button type="submit" class="btn btn-primary">Einladen</button></div></form>');
    $('#inviteForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var name = $('#iname').value.trim(), mail = $('#imail').value.trim(), err = '';
      if (!name) err = 'Bitte einen Namen eingeben.';
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) err = 'Bitte eine gültige E-Mail-Adresse eingeben.';
      else if (state.monteure.some(function (m) { return m.email.toLowerCase() === mail.toLowerCase(); })) err = 'Diese E-Mail-Adresse ist bereits in der Liste.';
      else if (free() < 1) err = 'Kein freier Sitz verfügbar. Bitte zuerst einen Sitz freigeben.';
      if (err) { var el = $('#iErr'); el.textContent = err; el.hidden = false; return; }
      var seat = state.seats.filter(function (s) { return !s.who; })[0];
      var id = 'm' + Date.now();
      state.monteure.push({ id: id, name: name, email: mail, role: 'Monteur', status: 'on', login: 'Eingeladen, noch nicht angemeldet', seat: seat.n });
      seat.who = id; save(); closeModal(); render(); toast(name + ' wurde eingeladen.');
    });
  }

  function releaseDialog(preselect) {
    var occ = state.seats.filter(function (s) { return s.who; });
    if (!occ.length) { toast('Es ist kein Sitz belegt.'); return; }
    var opts = occ.map(function (s) {
      var m = s.who === 'extra' ? null : byId(s.who);
      return '<option value="' + s.n + '"' + (preselect === s.n ? ' selected' : '') + '>Sitz ' + s.n + ' – ' + (m ? esc(m.name) : 'Weiterer Monteur') + '</option>';
    }).join('');
    openModal('<h3>Sitz freigeben</h3><p>Der Monteur auf diesem Sitz wird auf „Inaktiv“ gesetzt, der Sitz wird wieder verfügbar.</p>' +
      '<form id="releaseForm"><div class="field"><label for="rseat">Sitz</label><select class="select" id="rseat">' + opts + '</select></div>' +
      '<div class="modal-actions"><button type="button" class="btn" data-close>Abbrechen</button><button type="submit" class="btn btn-danger">Sitz freigeben</button></div></form>');
    $('#releaseForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var n = +$('#rseat').value, s = state.seats.filter(function (x) { return x.n === n; })[0];
      if (s.who && s.who !== 'extra') { var m = byId(s.who); if (m) { m.status = 'off'; m.seat = null; } }
      s.who = null; save(); closeModal(); render(); toast('Sitz ' + n + ' wurde freigegeben.');
    });
  }

  /* ---------- Routing / render ---------- */
  function route() {
    var r = (location.hash.replace(/^#\/?/, '') || 'dashboard').split('/')[0];
    return Object.prototype.hasOwnProperty.call(views, r) ? r : 'dashboard';
  }
  function render() {
    var r = route();
    $('#nav').innerHTML = ROUTES.map(function (x) {
      return '<a href="#/' + x[0] + '"' + (x[0] === r ? ' class="active" aria-current="page"' : '') + '>' + icon(x[0]) + '<span>' + x[1] + '</span></a>';
    }).join('');
    $('#view').innerHTML = views[r]();
    document.body.classList.toggle('compact', !!state.settings.compact);
    document.title = 'Das Monteur Handbuch – ' + ROUTES.filter(function (x) { return x[0] === r; })[0][1];
    updateChrome();
    if ($('#rows')) bindTable();
    if (r === 'schluessel') window.MHAdminSchluessel.bind();
    if (r === 'firma') $('#firmForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var v = $('#fname').value.trim();
      if (!v) { $('#firmErr').hidden = false; return; }
      state.company = v; save(); updateChrome(); toast('Firmenname gespeichert.');
    });
    if (r === 'einstellungen') {
      [['s_mail', 'mail'], ['s_weekly', 'weekly'], ['s_compact', 'compact']].forEach(function (p) {
        $('#' + p[0]).addEventListener('change', function (e) { state.settings[p[1]] = e.target.checked; save(); document.body.classList.toggle('compact', !!state.settings.compact); toast('Einstellung gespeichert.'); });
      });
      $('#resetBtn').addEventListener('click', function () {
        openModal('<h3>Beispieldaten zurücksetzen?</h3><p>Alle lokalen Änderungen gehen verloren.</p><div class="modal-actions"><button class="btn" data-close>Abbrechen</button><button class="btn btn-danger" data-confirm-reset>Zurücksetzen</button></div>');
      });
    }
    window.scrollTo(0, 0);
  }

  function closeMenus(except) {
    ['companyMenu', 'bellMenu', 'avatarMenu', 'filterMenu'].forEach(function (id) { var m = document.getElementById(id); if (m && id !== except) m.hidden = true; });
  }
  function toggle(btn, menu) {
    $('#' + btn).addEventListener('click', function (e) { e.stopPropagation(); closeMenus(menu); var m = $('#' + menu); m.hidden = !m.hidden; });
  }
  toggle('companyBtn', 'companyMenu'); toggle('bellBtn', 'bellMenu'); toggle('avatarBtn', 'avatarMenu');

  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t.closest('.menu')) closeMenus();
    else if (t.closest('a.menu-item')) closeMenus();
    var a = t.closest('[data-action]');
    if (a) { if (a.dataset.action === 'invite') inviteDialog(); else releaseDialog(); return; }
    var r = t.closest('[data-release]'); if (r) { releaseDialog(+r.dataset.release); return; }
    if (t.closest('[data-close]') || t === $('#modal')) closeModal();
    if (t.closest('[data-confirm-reset]')) { state = defaults(); save(); tbl = { q: '', status: 'all' }; closeModal(); render(); toast('Beispieldaten wurden zurückgesetzt.'); }
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeModal(); closeMenus(); } });
  window.addEventListener('hashchange', function () { closeModal(); closeMenus(); render(); });
  render();
})();
