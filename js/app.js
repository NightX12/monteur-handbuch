/* ==========================================================================
   Monteur-Handbuch Heiztechnik – App-Logik (Vanilla JS, kein Build)
   Aufbau:
     Access   – Zugangsprüfung (Firmenschlüssel / Monteur-Login, siehe zugang/zugang.js)
     Favs     – Speichern/Entspeichern in localStorage
     Search   – Live-Suche (tolerant bei Umlauten, mehrere Suchbegriffe)
     Views    – Start/Suche, Gespeichert, Detail
   ========================================================================== */
(function () {
  "use strict";

  var DATA = window.PV_DATA;
  var GUIDES = window.PV_GUIDES;
  var FEHLER = window.PV_FEHLERCODES || {};
  function fcList(d) { return (FEHLER[d.id] && FEHLER[d.id].codes) || []; }
  var DEVICES = DATA.geraete;
  var BY_ID = {};
  DEVICES.forEach(function (d) { BY_ID[d.id] = d; });

  var $main = document.getElementById("main");

  /* ---------- Hilfsfunktionen ---------- */
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function norm(s) {
    return String(s || "").toLowerCase()
      .replace(/ä/g, "a").replace(/ö/g, "o").replace(/ü/g, "u").replace(/ß/g, "ss")
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/[−–—]/g, "-");
  }
  var KAT = {};
  DATA.kategorien.forEach(function (k) { KAT[k.id] = k; });
  function katName(id) { return KAT[id] ? KAT[id].name : id; }

  /* Merkmalswerte eines Geräts als Liste von IDs (null/leer = nicht angegeben) */
  function vals(d, mId) {
    var v = d.merkmale ? d.merkmale[mId] : null;
    if (v == null) return [];
    return Array.isArray(v) ? v : [v];
  }
  function wertName(m, id) {
    for (var i = 0; i < m.werte.length; i++) if (m.werte[i].id === id) return m.werte[i].name;
    return id;
  }
  /* Alle Merkmale eines Geräts als [{merkmal, namen[]}] */
  function deviceFacets(d) {
    var kat = KAT[d.kategorie];
    if (!kat) return [];
    return kat.merkmale.map(function (m) {
      return { m: m, namen: vals(d, m.id).map(function (id) { return wertName(m, id); }) };
    });
  }
  var ICON_HEART = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 21l-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>';
  var ICON_SEARCH = '<svg class="icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>';

  /* ---------- Access (Zugang über Firmenschlüssel / Monteur-Login) ----------
     Prüfung in zugang/zugang.js (MHZugang). Ohne gültige Sitzung nur Login.
     start/open/gate stehen weiter unten unter „Zugang“. */
  var Access = {
    canView: function (/* device */) { return !!Access.session; }
  };

  /* Ich Justus Kilian Koch habe diesen code geschirben (mit hilfe von ki) am 03.12.2026) */
  /* ---------- Favoriten (localStorage) ---------- */
  var KEY = "pvapp.favoriten.v1";
  var Favs = {
    _ids: null,
    _read: function () {
      try {
        var raw = window.localStorage.getItem(KEY);
        var arr = raw ? JSON.parse(raw) : [];
        return Array.isArray(arr) ? arr.filter(function (id) { return BY_ID[id]; }) : [];
      } catch (e) { return []; }
    },
    _write: function (ids) {
      try { window.localStorage.setItem(KEY, JSON.stringify(ids)); return true; } catch (e) { return false; }
    },
    all: function () { if (!this._ids) this._ids = this._read(); return this._ids.slice(); },
    has: function (id) { if (!this._ids) this._ids = this._read(); return this._ids.indexOf(id) !== -1; },
    toggle: function (id) {
      if (!this._ids) this._ids = this._read();
      var i = this._ids.indexOf(id), added;
      if (i === -1) { this._ids.push(id); added = true; } else { this._ids.splice(i, 1); added = false; }
      var ok = this._write(this._ids);
      return { added: added, ok: ok };
    },
    clear: function () { this._ids = []; this._write([]); },
    refresh: function () { this._ids = this._read(); }
  };

  /* ---------- Suche ---------- */
  DEVICES.forEach(function (d) {
    var parts = [d.hersteller, d.modell, d.untertitel, d.typ, katName(d.kategorie)]
      .concat(d.stichworte || []);
    deviceFacets(d).forEach(function (f) { parts = parts.concat(f.namen); });
    (d.kennzahlen || []).forEach(function (k) { parts.push(k.l, k.w); });
    if (d.heizleistung) parts.push("heizleistung", d.heizleistung.wert, d.heizleistung.bedingung);
    /* Fehlercodes mit durchsuchbar machen (z. B. Suche nach "F.28" findet das Gerät) */
    (fcList(d)).forEach(function (c) { parts.push(c.code, c.titel); });
    d._hay = norm(parts.join(" | "));
    d._name = norm(d.hersteller + " " + d.modell);
  });

  function matches(d, tokens) {
    for (var i = 0; i < tokens.length; i++) if (d._hay.indexOf(tokens[i]) === -1) return false;
    return true;
  }
  function score(d, tokens) {
    var s = 0;
    tokens.forEach(function (t) { if (d._name.indexOf(t) !== -1) s += 3; else s += 1; });
    return s;
  }

  /* ---------- Zustand der Listenansicht ---------- */
  /* f: gewählter Wert je Merkmal der aktuellen Oberkategorie ({merkmalId: wertId}) */
  var state = { q: "", kat: "alle", f: {}, hersteller: "alle", sort: "relevanz" };

  function facetActive() {
    for (var k in state.f) if (state.f[k] && state.f[k] !== "alle") return true;
    return false;
  }
  function resetFilters() { state.q = ""; state.kat = "alle"; state.f = {}; state.hersteller = "alle"; }

  function passesFacets(d, skipId) {
    if (state.kat === "alle") return true;
    for (var mId in state.f) {
      if (mId === skipId) continue;
      var want = state.f[mId];
      if (want && want !== "alle" && vals(d, mId).indexOf(want) === -1) return false;
    }
    return true;
  }

  /* Grundmenge ohne Kategorie-/Merkmalsfilter (für Zähler an den Chips) */
  function base(savedOnly) {
    var tokens = norm(state.q).split(/\s+/).filter(Boolean);
    return DEVICES.filter(function (d) {
      if (!Access.canView(d)) return false;
      if (savedOnly && !Favs.has(d.id)) return false;
      if (state.hersteller !== "alle" && d.hersteller !== state.hersteller) return false;
      return matches(d, tokens);
    });
  }

  function filtered(savedOnly) {
    var tokens = norm(state.q).split(/\s+/).filter(Boolean);
    var list = base(savedOnly).filter(function (d) {
      if (state.kat !== "alle" && d.kategorie !== state.kat) return false;
      return passesFacets(d);
    });
    if (state.sort === "hersteller") {
      list.sort(function (a, b) { return a.hersteller.localeCompare(b.hersteller, "de") || a.modell.localeCompare(b.modell, "de"); });
    } else if (state.sort === "leistung-auf" || state.sort === "leistung-ab") {
      var dir = state.sort === "leistung-auf" ? 1 : -1;
      list.sort(function (a, b) {
        var x = hlMax(a), y = hlMax(b);
        if (x === null && y === null) return 0;
        if (x === null) return 1;
        if (y === null) return -1;
        return (x - y) * dir;
      });
    } else if (state.sort === "modell") {
      list.sort(function (a, b) { return a.modell.localeCompare(b.modell, "de"); });
    } else if (tokens.length) {
      list.sort(function (a, b) { return score(b, tokens) - score(a, tokens); });
    }
    return list;
  }

  /* Obere Grenze des Heizleistungsbereichs (für die Sortierung), null = k. A. */
  function hlMax(d) {
    return d.heizleistung && typeof d.heizleistung.bis === "number" ? d.heizleistung.bis : null;
  }

  /* Heizleistung immer als Bereich von–bis, mit Bedingung */
  function hlHtml(d, cls) {
    var h = d.heizleistung;
    if (!h) return "";
    return '<div class="' + cls + '"><span class="hl-l">Heizleistung</span><span class="hl-w">' + esc(h.wert) + '</span>' +
      (h.bedingung ? '<span class="hl-b">' + esc(h.bedingung) + '</span>' : "") + '</div>';
  }

  function herstellerListe() {
    var seen = [];
    DEVICES.forEach(function (d) { if (seen.indexOf(d.hersteller) === -1) seen.push(d.hersteller); });
    return seen.sort(function (a, b) { return a.localeCompare(b, "de"); });
  }

  /* ---------- Teil-Templates ---------- */
  function saveButton(d, opts) {
    var on = Favs.has(d.id);
    var iconOnly = opts && opts.iconOnly;
    var label = on ? "Gespeichert" : "Speichern";
    return '<button type="button" class="save' + (iconOnly ? " icon-only" : "") + '" data-save="' + esc(d.id) + '" aria-pressed="' + on + '"' +
      ' aria-label="' + esc((on ? "Aus Gespeichert entfernen: " : "Speichern: ") + d.hersteller + " " + d.modell) + '">' +
      ICON_HEART + '<span class="save-text">' + label + '</span></button>';
  }

  function card(d) {
    var kv = (d.kennzahlen || []).slice(0, 4).map(function (k) {
      return '<div><dt>' + esc(k.l) + '</dt><dd>' + esc(k.w) + '</dd></div>';
    }).join("");
    return '<article class="card" data-card="' + esc(d.id) + '">' +
      saveButton(d, { iconOnly: true }) +
      '<a class="card-main" href="#/geraet/' + encodeURIComponent(d.id) + '">' +
        tagsHtml(d) +
        '<div class="maker">' + esc(d.hersteller) + '</div>' +
        '<h3>' + esc(d.modell) + '</h3>' +
        '<p class="sub-title">' + esc(d.untertitel) + '</p>' +
        hlHtml(d, "hl") +
        '<dl class="kv">' + kv + '</dl>' +
      '</a>' +
      '<div class="card-foot"><a class="btn secondary block" href="#/geraet/' + encodeURIComponent(d.id) + '">Daten &amp; Anleitung öffnen</a></div>' +
    '</article>';
  }

  /* Kategorie-Tag + je Merkmal ein Tag mit dem Wert (max. 3 Merkmale) */
  function tagsHtml(d) {
    var html = '<div class="tags"><span class="tag ' + esc(d.kategorie) + '">' + esc(katName(d.kategorie)) + '</span>';
    deviceFacets(d).slice(0, 3).forEach(function (f) {
      if (f.namen.length) html += '<span class="tag sub" title="' + esc(f.m.name) + '">' + esc(f.namen.join(" / ")) + '</span>';
    });
    return html + '</div>';
  }

  /* values: [{id, name, count}] */
  function chips(values, current, attrs, allLabel, allCount) {
    var html = '<button type="button" class="chip" ' + attrs + ' data-val="alle" aria-pressed="' + (current === "alle") + '">' + esc(allLabel) +
      (allCount != null ? '<span class="count">' + allCount + '</span>' : "") + '</button>';
    values.forEach(function (v) {
      html += '<button type="button" class="chip" ' + attrs + ' data-val="' + esc(v.id) + '" aria-pressed="' + (current === v.id) + '">' + esc(v.name) +
        (v.count != null ? '<span class="count">' + v.count + '</span>' : "") + '</button>';
    });
    return html;
  }

  function facetsHtml(pool) {
    var kat = KAT[state.kat];
    if (!kat) return '<p class="facet-hint">Oberkategorie wählen, um nach Unterkategorien (Typ, Bauart, Technik …) zu filtern.</p>';
    var inKat = pool.filter(function (d) { return d.kategorie === kat.id; });
    var rows = kat.merkmale.map(function (m) {
      var cur = state.f[m.id] || "alle";
      var others = inKat.filter(function (d) { return passesFacets(d, m.id); });
      var werte = m.werte.map(function (w) {
        return { id: w.id, name: w.name, count: others.filter(function (d) { return vals(d, m.id).indexOf(w.id) !== -1; }).length };
      });
      return '<div class="chipgroup" role="group" aria-label="' + esc(m.name) + '"><span class="label">' + esc(m.name) + '</span>' +
        chips(werte, cur, 'data-facet="' + esc(m.id) + '"', "Alle", others.length) + '</div>';
    }).join("");
    var info = kat.merkmale.map(function (m) {
      var items = m.werte.filter(function (w) { return w.info; });
      if (!items.length) return "";
      return '<h4>' + esc(m.name) + '</h4><dl>' + items.map(function (w) {
        return '<dt>' + esc(w.name) + '</dt><dd>' + esc(w.info) + '</dd>';
      }).join("") + '</dl>';
    }).join("");
    return '<div class="facets">' + rows +
      (info ? '<details class="facet-info"><summary>Was bedeuten die Typen bei „' + esc(kat.name) + '“?</summary>' + info +
        '<p class="facet-hint">Geräte, bei denen ein Merkmal in den Herstellerunterlagen nicht angegeben ist, erscheinen bei diesem Merkmal nur unter „Alle“.</p></details>' : "") +
    '</div>';
  }

  function filterBarHtml(savedOnly) {
    var pool = base(savedOnly);
    var kats = DATA.kategorien.map(function (k) {
      return { id: k.id, name: k.name, count: pool.filter(function (d) { return d.kategorie === k.id; }).length };
    });
    var hs = herstellerListe();
    return '<div class="filters">' +
      '<div class="chipgroup" role="group" aria-label="Oberkategorie"><span class="label">Kategorie</span>' +
        chips(kats, state.kat, 'data-kat="1"', "Alle", pool.length) + '</div>' +
      facetsHtml(pool) +
      '<div class="selects">' +
        '<label class="sort"><span class="muted">Hersteller</span>' +
          '<select id="hersteller" aria-label="Hersteller">' +
          '<option value="alle">Alle</option>' +
          hs.map(function (h) { return '<option value="' + esc(h) + '"' + (state.hersteller === h ? " selected" : "") + '>' + esc(h) + '</option>'; }).join("") +
          '</select></label>' +
        '<label class="sort"><span class="muted">Sortierung</span>' +
          '<select id="sort" aria-label="Sortierung">' +
          '<option value="relevanz"' + (state.sort === "relevanz" ? " selected" : "") + '>Standard</option>' +
          '<option value="hersteller"' + (state.sort === "hersteller" ? " selected" : "") + '>Hersteller A–Z</option>' +
          '<option value="modell"' + (state.sort === "modell" ? " selected" : "") + '>Modell A–Z</option>' +
          '<option value="leistung-auf"' + (state.sort === "leistung-auf" ? " selected" : "") + '>Heizleistung aufsteigend</option>' +
          '<option value="leistung-ab"' + (state.sort === "leistung-ab" ? " selected" : "") + '>Heizleistung absteigend</option>' +
          '</select></label>' +
      '</div>' +
    '</div>';
  }

  /* ---------- Listenansicht (Start + Gespeichert) ---------- */
  function renderList(savedOnly) {
    var title = savedOnly ? "Gespeicherte Geräte" : "Anleitungen und technische Daten finden";
    var lead = savedOnly
      ? "Deine Auswahl für schnellen Zugriff auf der Baustelle. Sie wird in diesem Browser auf diesem Gerät gespeichert."
      : "Erst Oberkategorie wählen, dann nach Unterkategorien filtern. Oder direkt suchen, zum Beispiel „Blaubrenner“, „Brennwert“ oder „R290“.";
    var ohne = (DATA.hersteller || []).filter(function (h) { return h.hinweis; });
    var herstellerHint = ohne.length
      ? ' <strong>Noch ohne Gerät:</strong> ' + ohne.map(function (h) { return esc(h.name) + ' (' + esc(h.hinweis.replace(/^Noch kein Gerät: /, "")) + ')'; }).join("; ") + '.'
      : "";
    $main.innerHTML =
      '<section class="hero">' +
        '<h1>' + esc(title) + '</h1><p>' + esc(lead) + '</p>' +
        '<div class="search" role="search">' + ICON_SEARCH +
          '<input id="q" type="search" inputmode="search" autocomplete="off" enterkeyhint="search" placeholder="Suchen: Hersteller, Modell, Typ …" aria-label="Suche" value="' + esc(state.q) + '">' +
          '<button type="button" class="clear" id="clear" aria-label="Suche leeren"' + (state.q ? "" : " hidden") + '>×</button>' +
        '</div>' +
      '</section>' +
      '<div id="filters">' + filterBarHtml(savedOnly) + '</div>' +
      '<div id="results"></div>' +
      (savedOnly ? '<div id="saved-tools"></div>' : '<p class="hint"><strong>Hinweis:</strong> Beispieldaten aus öffentlichen Quellen. Bei Montage und Inbetriebnahme gelten immer die aktuellen Herstellerunterlagen.' + herstellerHint + '</p>');
    bindList(savedOnly);
    paintResults(savedOnly);
  }

  function paintResults(savedOnly) {
    var list = filtered(savedOnly);
    var box = document.getElementById("results");
    if (!box) return;
    var total = savedOnly ? Favs.all().length : DEVICES.length;
    var head = '<div class="resultbar" aria-live="polite"><span><strong>' + list.length + '</strong> ' + (list.length === 1 ? "Treffer" : "Treffer") +
      (state.q || state.kat !== "alle" || facetActive() || state.hersteller !== "alle" ? " (von " + total + ")" : "") + '</span></div>';
    var body;
    if (!list.length) {
      if (savedOnly && !Favs.all().length) {
        body = '<div class="empty"><h2>Noch nichts gespeichert</h2><p>Tippe bei einem Gerät auf „Speichern“. Es erscheint dann hier.</p><p><a class="btn" href="#/">Geräte suchen</a></p></div>';
      } else {
        body = '<div class="empty"><h2>Keine Treffer</h2><p>Andere Schreibweise probieren oder Filter zurücksetzen.</p><p><button type="button" class="btn secondary" id="reset">Filter zurücksetzen</button></p></div>';
      }
    } else {
      body = '<div class="grid">' + list.map(card).join("") + '</div>';
    }
    box.innerHTML = head + body;
    var reset = document.getElementById("reset");
    if (reset) reset.addEventListener("click", function () { resetFilters(); renderList(savedOnly); });
    var tools = document.getElementById("saved-tools");
    if (tools) {
      tools.innerHTML = Favs.all().length ? '<p><button type="button" class="btn danger small" id="clear-all">Alle Gespeicherten entfernen</button></p>' : "";
      var b = document.getElementById("clear-all");
      if (b) b.addEventListener("click", function () {
        if (window.confirm("Alle gespeicherten Geräte entfernen?")) { Favs.clear(); updateBadge(); renderList(true); toast("Alle entfernt"); }
      });
    }
  }

  function bindList(savedOnly) {
    var q = document.getElementById("q");
    var clear = document.getElementById("clear");
    var box = document.getElementById("filters");
    function refresh() {
      var open = box.querySelector("details.facet-info[open]") !== null;
      box.innerHTML = filterBarHtml(savedOnly);
      if (open) { var d = box.querySelector("details.facet-info"); if (d) d.open = true; }
      paintResults(savedOnly);
    }
    q.addEventListener("input", function () {
      state.q = q.value;
      clear.hidden = !q.value;
      refresh();
    });
    clear.addEventListener("click", function () { state.q = ""; q.value = ""; clear.hidden = true; refresh(); q.focus(); });
    box.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-kat],button[data-facet]");
      if (!b) return;
      var v = b.getAttribute("data-val");
      if (b.hasAttribute("data-kat")) {
        if (v !== state.kat) state.f = {};
        state.kat = v;
      } else {
        state.f[b.getAttribute("data-facet")] = v;
      }
      refresh();
    });
    box.addEventListener("change", function (e) {
      if (e.target.id === "sort") { state.sort = e.target.value; paintResults(savedOnly); }
      else if (e.target.id === "hersteller") { state.hersteller = e.target.value; refresh(); }
    });
  }

  /* ---------- Detailansicht ---------- */
  function srcTag(d, key) {
    var s = d.quellen && d.quellen[key];
    if (!s) return "";
    return ' <a class="src" href="' + esc(s.url) + '" target="_blank" rel="noopener" title="' + esc(s.titel) + '">Quelle</a>';
  }

  function specsHtml(d) {
    var groups = [], map = {};
    d.specs.forEach(function (s) {
      if (!map[s.g]) { map[s.g] = []; groups.push(s.g); }
      map[s.g].push(s);
    });
    return '<div class="table-wrap">' + groups.map(function (g) {
      return '<table class="specs"><caption>' + esc(g) + '</caption><tbody>' + map[g].map(function (s) {
        var ka = /^k\. ?A\.$/i.test(s.w);
        return '<tr><th scope="row">' + esc(s.l) + '</th><td' + (ka ? ' class="ka"' : "") + '>' + esc(s.w) + srcTag(d, s.q) + '</td></tr>';
      }).join("") + '</tbody></table>';
    }).join("") + '</div>';
  }

  /* Einordnung des Geräts in Ober- und Unterkategorien */
  function einordnungHtml(d) {
    var rows = '<tr><th scope="row">Oberkategorie</th><td>' + esc(katName(d.kategorie)) + '</td></tr>' +
      deviceFacets(d).map(function (f) {
        var w = f.namen.length ? f.namen.join(" oder ") : "k. A.";
        return '<tr><th scope="row">' + esc(f.m.name) + '</th><td' + (f.namen.length ? "" : ' class="ka"') + '>' + esc(w) + '</td></tr>';
      }).join("");
    return '<div class="table-wrap"><table class="specs"><caption>Einordnung</caption><tbody>' + rows + '</tbody></table></div>';
  }

  function guideHtml(d) {
    var g = GUIDES[d.anleitung || (KAT[d.kategorie] && KAT[d.kategorie].anleitung)];
    if (!g) return '<p class="muted">Für diesen Gerätetyp liegt noch keine Anleitung vor.</p>';
    var out = '<div class="safety"><strong>Sicherheit:</strong> ' + esc(g.sicherheit) + '</div>';
    out += g.abschnitte.map(function (a) {
      var inner = a.id === "fehler"
        ? '<ul class="mistakes">' + a.schritte.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join("") + '</ul>'
        : '<ol class="steps">' + a.schritte.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join("") + '</ol>';
      return '<details class="guide" id="g-' + esc(a.id) + '"' + (a.offen ? " open" : "") + '><summary>' + esc(a.titel) + '</summary>' + inner + '</details>';
    }).join("");
    out += '<p class="muted">Allgemeine fachliche Hinweise. Herstellerspezifische Werte (Drehmomente, Abstände, Absicherungen, Parameter) stehen ausschließlich in den Unterlagen des Herstellers.</p>';
    return out;
  }

  function renderDetail(id) {
    var d = Object.prototype.hasOwnProperty.call(BY_ID, id) ? BY_ID[id] : null;
    if (!d || !Access.canView(d)) {
      $main.innerHTML = '<div class="empty"><h2>Gerät nicht gefunden</h2><p><a class="btn" href="#/">Zur Suche</a></p></div>';
      return;
    }
    var tiles = (d.kennzahlen || []).map(function (k) {
      return '<div class="tile"><div class="l">' + esc(k.l) + '</div><div class="w">' + esc(k.w) + '</div></div>';
    }).join("");
    var notes = (d.hinweise && d.hinweise.length)
      ? '<ul class="notes">' + d.hinweise.map(function (h) { return '<li>' + esc(h) + '</li>'; }).join("") + '</ul>' : "";
    var docs = (d.dokumente || []).map(function (x) {
      return '<li><a href="' + esc(x.url) + '" target="_blank" rel="noopener"><span class="doctype">' + esc(x.typ || "Dokument") + '</span><span>' + esc(x.titel) + '</span></a></li>';
    }).join("");
    var sources = Object.keys(d.quellen || {}).map(function (k) {
      var s = d.quellen[k];
      return '<li><a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.titel) + '</a></li>';
    }).join("");

    $main.innerHTML =
      '<p class="crumbs"><a href="' + (state.from === "saved" ? "#/gespeichert" : "#/") + '">← Zurück zur ' + (state.from === "saved" ? "Liste „Gespeichert“" : "Suche") + '</a></p>' +
      '<header class="detail-head">' +
        tagsHtml(d) +
        '<div class="maker">' + esc(d.hersteller) + '</div>' +
        '<h1>' + esc(d.modell) + '</h1>' +
        '<p class="lead">' + esc(d.untertitel) + '</p>' +
        hlHtml(d, "hl hl-big") +
        '<div class="tiles">' + tiles + '</div>' +
        '<div class="detail-actions" id="detail-actions">' + saveButton(d) +
          '<button type="button" class="btn secondary" id="print">Seite drucken</button></div>' +
      '</header>' +
      '<nav class="secnav" aria-label="Abschnitte"><a href="#" data-jump="daten">Technische Daten</a><a href="#" data-jump="fehlercodes">Fehlercodes <span class="badge">' + fcList(d).length + '</span></a><a href="#" data-jump="anleitung">Anleitung</a><a href="#" data-jump="dokumente">Dokumente &amp; Quellen</a></nav>' +
      '<section class="block" id="daten"><h2>Technische Daten</h2>' +
        (d.auswahl ? '<p class="why"><strong>Warum hier gelistet:</strong> ' + esc(d.auswahl) + '</p>' : "") +
        einordnungHtml(d) + specsHtml(d) + notes +
      '</section>' +
      '<section class="block" id="fehlercodes"><h2>Fehlercodes</h2>' + fehlerHtml(d) + '</section>' +
      '<section class="block" id="anleitung"><h2>Anleitung für Monteure</h2>' + guideHtml(d) + '</section>' +
      '<section class="block" id="dokumente"><h2>Dokumente &amp; Quellen</h2>' +
        '<h3>Herstellerunterlagen</h3><ul class="docs">' + docs + '</ul>' +
        '<h3>Quellen der Kennwerte</h3><ul class="sources">' + sources + '</ul>' +
        '<p class="muted">Datenstand: ' + esc(DATA.meta.stand) + '. Angaben ohne Gewähr; maßgeblich sind die aktuellen Herstellerunterlagen. „k. A.“ bedeutet: In den genutzten Quellen nicht angegeben.</p>' +
      '</section>';

    $main.querySelector(".secnav").addEventListener("click", function (e) {
      var a = e.target.closest("a[data-jump]");
      if (!a) return;
      e.preventDefault();
      var el = document.getElementById(a.getAttribute("data-jump"));
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    document.getElementById("print").addEventListener("click", function () { window.print(); });
    bindFehler();
  }

  /* ---------- Fehlercodes ---------- */
  function liste(arr) {
    return '<ul>' + (arr || []).map(function (s) { return '<li>' + esc(s) + '</li>'; }).join("") + '</ul>';
  }
  function fehlerHtml(d) {
    var f = FEHLER[d.id];
    var codes = fcList(d);
    if (!codes.length) {
      return '<div class="empty small"><p><strong>Für dieses Gerät sind noch keine Fehlercodes hinterlegt.</strong></p>' +
        '<p class="muted">Die vollständige Fehlerliste steht in der Installations- bzw. Serviceanleitung des Herstellers (siehe „Dokumente &amp; Quellen“).' +
        (f && f.hinweis ? ' ' + esc(f.hinweis) : "") + '</p></div>';
    }
    var src = f.quelle ? '<a href="' + esc(f.quelle.url) + '" target="_blank" rel="noopener">' + esc(f.quelle.titel) + '</a>' : "";
    return '<div class="search fc-search" role="search">' + ICON_SEARCH +
        '<input id="fc-q" type="search" inputmode="search" autocomplete="off" enterkeyhint="search" placeholder="Fehlercode oder Stichwort, z. B. ' + esc(codes[0].code) + '" aria-label="Fehlercode suchen">' +
      '</div>' +
      '<p class="fc-count muted" id="fc-count" aria-live="polite">' + codes.length + ' Fehlercodes</p>' +
      '<div class="fc-list" id="fc-list">' + codes.map(function (c, i) {
        var hay = norm([c.code, c.titel, (c.ursache || []).join(" "), (c.abhilfe || []).join(" ")].join(" "));
        return '<details class="fc" data-hay="' + esc(hay) + '" data-code="' + esc(norm(c.code)) + '">' +
          '<summary><span class="fc-code">' + esc(c.code) + '</span><span class="fc-title">' + esc(c.titel) + '</span></summary>' +
          '<div class="fc-body">' +
            (c.ursache && c.ursache.length ? '<h4>Mögliche Ursache</h4>' + liste(c.ursache) : "") +
            (c.abhilfe && c.abhilfe.length ? '<h4>Abhilfe</h4>' + liste(c.abhilfe) : "") +
            (c.hinweis ? '<p class="muted">' + esc(c.hinweis) + '</p>' : "") +
          '</div></details>';
      }).join("") + '</div>' +
      '<p class="muted" id="fc-none" hidden>Kein passender Fehlercode. Andere Schreibweise probieren (z. B. ohne Punkt oder Leerzeichen).</p>' +
      '<p class="muted">Quelle: ' + src + (f.stand ? ' (' + esc(f.stand) + ')' : "") + '. ' +
        (f.hinweis ? esc(f.hinweis) + ' ' : "") +
        'Arbeiten an Gas-, Öl-, Kälte- und Elektroteilen nur durch dafür qualifizierte Fachkräfte.</p>';
  }
  function bindFehler() {
    var q = document.getElementById("fc-q");
    if (!q) return;
    var items = document.querySelectorAll("#fc-list details.fc");
    q.addEventListener("input", function () {
      var raw = norm(q.value).trim();
      var tight = raw.replace(/[\s.\-_]/g, "");
      var tokens = raw.split(/\s+/).filter(Boolean);
      var n = 0;
      for (var i = 0; i < items.length; i++) {
        var el = items[i];
        var code = el.getAttribute("data-code").replace(/[\s.\-_]/g, "");
        var hay = el.getAttribute("data-hay");
        var ok = !raw || (tight && code.indexOf(tight) !== -1) ||
          tokens.every(function (t) { return hay.indexOf(t) !== -1; });
        el.hidden = !ok;
        if (ok) n++;
      }
      document.getElementById("fc-count").textContent = n + (n === 1 ? " Fehlercode" : " Fehlercodes");
      document.getElementById("fc-none").hidden = n !== 0;
      /* genau ein Treffer: direkt aufklappen */
      if (n === 1) for (var j = 0; j < items.length; j++) if (!items[j].hidden) items[j].open = true;
    });
  }
  window.addEventListener("beforeprint", function () {
    var all = document.querySelectorAll("details.guide");
    for (var i = 0; i < all.length; i++) all[i].setAttribute("open", "");
  });

  /* ---------- Speichern (globales Klick-Handling) ---------- */
  document.addEventListener("click", function (e) {
    var b = e.target.closest("button[data-save]");
    if (!b) return;
    e.preventDefault();
    var id = b.getAttribute("data-save");
    var res = Favs.toggle(id);
    updateBadge();
    if (!res.ok) toast("Speichern im Browser nicht möglich (Speicher gesperrt).");
    else toast(res.added ? "Gespeichert" : "Aus Gespeichert entfernt");
    syncSaveButtons(id);
    if (currentRoute === "saved") { paintResults(true); }
  });
  function syncSaveButtons(id) {
    var on = Favs.has(id);
    var btns = document.querySelectorAll('button[data-save="' + id.replace(/"/g, "") + '"]');
    for (var i = 0; i < btns.length; i++) {
      var d = BY_ID[id];
      btns[i].setAttribute("aria-pressed", String(on));
      btns[i].setAttribute("aria-label", (on ? "Aus Gespeichert entfernen: " : "Speichern: ") + d.hersteller + " " + d.modell);
      var t = btns[i].querySelector(".save-text");
      if (t) t.textContent = on ? "Gespeichert" : "Speichern";
    }
  }
  function updateBadge() {
    document.getElementById("saved-count").textContent = String(Favs.all().length);
  }
  window.addEventListener("storage", function (e) {
    if (e.key === KEY) { Favs.refresh(); updateBadge(); route(); }
  });

  var toastTimer = null;
  function toast(msg) {
    var el = document.querySelector(".toast");
    if (!el) { el = document.createElement("div"); el.className = "toast"; el.setAttribute("role", "status"); document.body.appendChild(el); }
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.hidden = true; }, 1800);
  }

  /* ---------- Routing (Hash) ---------- */
  /* Fehlerhafte %-Kodierung in der Adresse (z. B. #/geraet/%E0%A4%A) darf die Seite nicht abstürzen lassen */
  function safeDecode(v) { try { return decodeURIComponent(v); } catch (e) { return String(v); } }
  var currentRoute = "";
  function route() {
    var h = window.location.hash || "#/";
    var m;
    document.getElementById("nav-start").classList.remove("active");
    document.getElementById("nav-saved").classList.remove("active");
    if ((m = h.match(/^#\/geraet\/(.+)$/))) {
      currentRoute = "detail";
      var devId = safeDecode(m[1]);
      renderDetail(devId);
      window.scrollTo(0, 0);
      document.title = (Object.prototype.hasOwnProperty.call(BY_ID, devId) ? BY_ID[devId].hersteller + " " + BY_ID[devId].modell + " – " : "") + "Das Monteur Handbuch";
    } else if (h.indexOf("#/gespeichert") === 0) {
      currentRoute = "saved"; state.from = "saved";
      document.getElementById("nav-saved").classList.add("active");
      renderList(true);
      document.title = "Gespeichert – Das Monteur Handbuch";
    } else {
      currentRoute = "start"; state.from = "start";
      document.getElementById("nav-start").classList.add("active");
      renderList(false);
      document.title = "Das Monteur Handbuch";
    }
  }

  /* ---------- Zugang ---------- */
  var Z = window.MHZugang;
  Access.session = null;
  Access.start = function () {
    var g = document.getElementById("zg-gate");
    g.innerHTML = '<div class="zg-page"><div class="zg-card"><p class="zg-sub">Zugang wird geprüft …</p></div></div>';
    Z.checkSession().then(function (s) { if (s) Access.open(s); else Access.gate("user"); });
    document.getElementById("nav-logout").addEventListener("click", function (e) {
      e.preventDefault(); Z.logout(); Access.session = null; Access.gate("user");
    });
  };
  Access.open = function (s) {
    Access.session = s;
    document.getElementById("zg-gate").innerHTML = "";
    document.body.classList.remove("zg-locked");
    document.getElementById("nav-logout").title = s.name ? s.name + (s.firma ? " · " + s.firma : "") : (s.firma || "Firmenschlüssel");
    route();
  };
  Access.gate = function (mode) {
    document.body.classList.add("zg-locked");
    $main.innerHTML = "";
    var key = mode === "key";
    var g = document.getElementById("zg-gate");
    g.innerHTML = '<div class="zg-page"><form class="zg-card" id="zg-form" novalidate>' +
      '<h1>Anmelden</h1><p class="zg-sub">' + (key ? "Mit dem Firmenschlüssel Ihrer Firma." : "Mit Ihrem Monteur-Zugang.") + '</p>' +
      '<div class="zg-error" id="zg-err" role="alert" hidden></div>' +
      (key
        ? '<div class="zg-field"><label for="zg-key">Firmenschlüssel</label><input class="zg-input mono" id="zg-key" autocomplete="off" spellcheck="false" placeholder="MH-XXXX-XXXX-XXXX"></div>'
        : '<div class="zg-field"><label for="zg-user">Benutzername</label><input class="zg-input" id="zg-user" autocomplete="username" autocapitalize="none" spellcheck="false"></div>' +
          '<div class="zg-field"><label for="zg-pw">Passwort</label><input class="zg-input" id="zg-pw" type="password" autocomplete="current-password"></div>') +
      '<button class="btn" type="submit" id="zg-submit">Anmelden</button>' +
      '<button class="zg-switch" type="button" id="zg-mode">' + (key ? "Mit Benutzername anmelden" : "Mit Firmenschlüssel anmelden") + '</button>' +
      '</form></div>';
    var first = g.querySelector("input"); if (first) first.focus();
    document.getElementById("zg-mode").addEventListener("click", function () { Access.gate(key ? "user" : "key"); });
    document.getElementById("zg-form").addEventListener("submit", function (e) {
      e.preventDefault();
      var err = document.getElementById("zg-err"), btn = document.getElementById("zg-submit");
      function fail(msg) { err.textContent = msg; err.hidden = false; btn.disabled = false; }
      err.hidden = true; btn.disabled = true;
      var p;
      if (key) {
        var k = document.getElementById("zg-key").value;
        if (!Z.norm(k)) return fail("Bitte den Firmenschlüssel eingeben.");
        p = Z.keyLogin(k).then(function (r) { if (r.ok) Access.open(r.sitzung); else fail("Dieser Firmenschlüssel ist nicht gültig."); });
      } else {
        var u = document.getElementById("zg-user").value, pw = document.getElementById("zg-pw").value;
        if (!u.trim() || !pw) return fail("Bitte Benutzername und Passwort eingeben.");
        p = Z.monteurLogin(u, pw).then(function (r) {
          if (r.ok) Access.open(r.sitzung);
          else if (r.gesperrt) fail("Der Zugang Ihrer Firma ist nicht mehr freigeschaltet.");
          else fail("Benutzername oder Passwort ist falsch. Auf einem neuen Gerät mit dem Firmenschlüssel anmelden.");
        });
      }
      p.catch(function () { fail("Zugang konnte nicht geprüft werden. Bitte Internetverbindung prüfen."); });
    });
  };

  /* ---------- Start ---------- */
  document.getElementById("footer-hint").textContent = DATA.meta.hinweis;
  document.getElementById("footer-stand").textContent = DATA.meta.stand + " (Version " + DATA.meta.version + ")";
  updateBadge();
  window.addEventListener("hashchange", function () { if (Access.session) route(); });
  Access.start();
})();
