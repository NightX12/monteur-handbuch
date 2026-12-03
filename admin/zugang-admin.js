/* Admin-Login (Admin-Schlüssel aus zugang/admin-schluessel.txt) und Bereich „Schlüssel“ */
(function () {
  'use strict';
  var Z = window.MHZugang;
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  /* ---------- Login ---------- */
  function showGate() {
    document.body.classList.add('zg-admin-locked');
    var g = document.getElementById('adminGate');
    g.hidden = false;
    g.innerHTML = '<form class="card" id="adminLoginForm" novalidate>' +
      '<h1>Admin</h1><p class="sub">Bitte den Admin-Schlüssel eingeben.</p>' +
      '<div class="field"><label for="adminKey">Admin-Schlüssel</label><input class="input" id="adminKey" type="password" autocomplete="off" spellcheck="false"></div>' +
      '<div class="error" id="adminErr" role="alert" hidden></div>' +
      '<button class="btn btn-primary" type="submit" id="adminBtn">Anmelden</button>' +
      '</form>';
    var inp = document.getElementById('adminKey'); inp.focus();
    document.getElementById('adminLoginForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var err = document.getElementById('adminErr'), btn = document.getElementById('adminBtn');
      err.hidden = true; btn.disabled = true;
      Z.adminLogin(inp.value).then(function (ok) {
        btn.disabled = false;
        if (ok) unlock();
        else { err.textContent = 'Dieser Admin-Schlüssel ist nicht gültig.'; err.hidden = false; }
      }, function () { btn.disabled = false; err.textContent = 'Schlüssel konnte nicht geprüft werden.'; err.hidden = false; });
    });
  }
  function unlock() {
    var g = document.getElementById('adminGate'); g.hidden = true; g.innerHTML = '';
    document.body.classList.remove('zg-admin-locked');
  }
  document.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('#adminLogout')) { e.preventDefault(); Z.adminLogout(); showGate(); }
  });
  Z.adminCheck().then(function (ok) { if (ok) unlock(); else showGate(); });

  /* ---------- Bereich „Schlüssel“ ---------- */
  var neu = []; /* in dieser Sitzung erzeugte Schlüssel: {key, hinweis} */
  var fileText = null;

  function updatedFile() {
    var t = (fileText || '').replace(/\s*$/, '');
    neu.forEach(function (n) { t += '\n' + n.key + (n.hinweis ? ' | ' + n.hinweis.replace(/[\r\n|]/g, ' ') : ''); });
    return t + '\n';
  }
  function html() {
    return '<h1>Schlüssel</h1><p class="sub">Firmenschlüssel für die Freischaltung. Gültig ist nur, was in <code>zugang/schluessel.txt</code> steht.</p>' +
      '<div class="stack" style="max-width:820px">' +
      '<div class="card section"><h2>Schlüssel erzeugen</h2><p class="hint">Den Schlüssel an die Firma geben. Er gilt, sobald er in der Datei steht.</p>' +
        '<form id="genForm"><div class="field"><label for="genHint">Hinweis (optional, z. B. Firmenname)</label><input class="input" id="genHint" maxlength="80" autocomplete="off"></div>' +
        '<button class="btn btn-primary" type="submit">Schlüssel erzeugen</button></form>' +
        '<div id="genOut"></div></div>' +
      '<div class="card"><div class="panel-toolbar"><b>Schlüssel in zugang/schluessel.txt</b><span class="spacer"></span><button class="btn" id="keysReload">Neu laden</button></div>' +
        '<table class="zg-keys"><thead><tr><th>Schlüssel</th><th>Hinweis</th></tr></thead><tbody id="keyRows"><tr><td colspan="2" class="empty">Wird geladen …</td></tr></tbody></table></div>' +
      '</div>';
  }
  function fillKeys() {
    var rows = document.getElementById('keyRows'); if (!rows) return;
    Z.loadKeys().then(function (d) {
      fileText = d.text;
      rows.innerHTML = d.liste.length ? d.liste.map(function (k) {
        return '<tr><td><code>' + esc(k.key) + '</code></td><td>' + esc(k.hinweis || '–') + '</td></tr>';
      }).join('') : '<tr><td colspan="2" class="empty">Noch keine Schlüssel eingetragen.</td></tr>';
    }, function () { rows.innerHTML = '<tr><td colspan="2" class="empty">Datei konnte nicht geladen werden.</td></tr>'; });
  }
  function showNew() {
    var out = document.getElementById('genOut'); if (!out || !neu.length) return;
    var last = neu[neu.length - 1];
    out.innerHTML = '<div style="margin-top:18px"><div class="zg-keybox"><code id="genKey">' + esc(last.key) + '</code><span class="spacer" style="flex:1"></span>' +
      '<button class="btn" type="button" id="genCopy">Kopieren</button>' +
      '<button class="btn btn-primary" type="button" id="genDl">schluessel.txt herunterladen</button></div>' +
      '<p class="hint" style="margin:0;color:var(--muted)">Diese Datei bei GitHub in <code>zugang/schluessel.txt</code> ersetzen, dann gilt der Schlüssel.' +
      (neu.length > 1 ? ' Die Datei enthält alle ' + neu.length + ' neuen Schlüssel aus dieser Sitzung.' : '') + '</p></div>';
  }
  function copy(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(text);
    var ta = document.createElement('textarea'); ta.value = text; document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); } catch (e) {} ta.remove(); return Promise.resolve();
  }
  function toast(msg) { var t = document.getElementById('toast'); if (!t) return; t.textContent = msg; t.hidden = false; setTimeout(function () { t.hidden = true; }, 2600); }
  function bind() {
    fillKeys(); showNew();
    document.getElementById('keysReload').addEventListener('click', fillKeys);
    document.getElementById('genForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var hint = document.getElementById('genHint').value.trim();
      var go = function () {
        var k; do { k = Z.generateKey(); } while (neu.some(function (n) { return n.key === k; }));
        neu.push({ key: k, hinweis: hint }); document.getElementById('genHint').value = ''; showNew();
      };
      if (fileText === null) Z.loadKeys().then(function (d) { fileText = d.text; go(); }, go); else go();
    });
    document.getElementById('genOut').addEventListener('click', function (e) {
      if (e.target.id === 'genCopy') copy(neu[neu.length - 1].key).then(function () { toast('Schlüssel kopiert.'); }, function () { toast('Kopieren nicht möglich.'); });
      if (e.target.id === 'genDl') {
        var blob = new Blob([updatedFile()], { type: 'text/plain;charset=utf-8' });
        var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'schluessel.txt';
        document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
      }
    });
  }
  window.MHAdminSchluessel = { html: html, bind: bind };
})();
