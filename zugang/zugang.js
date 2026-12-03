/* ==========================================================================
   Zugang – Firmenschlüssel, Firmenkonten, Monteur-Login (ohne Server)
   - Gültige Firmenschlüssel stehen in zugang/schluessel.txt (eine Zeile je Schlüssel).
   - Der Admin-Schlüssel steht in zugang/admin-schluessel.txt.
   - Firmen- und Monteurkonten liegen bis zur Datenbank (Supabase) im localStorage
     dieses Browsers. Struktur siehe STORE_KEY unten, später 1:1 als Tabellen
     firmen(id, schluessel, name, email, pw) und monteure(id, firma_id, name, benutzer, pw).
   ========================================================================== */
(function () {
  "use strict";

  var BASE = (function () {
    var s = document.currentScript && document.currentScript.src;
    return s ? s.replace(/[^\/]*$/, "") : "zugang/";
  })();
  var STORE_KEY = "mh.konten.v1";
  var SESSION_KEY = "mh.sitzung.v1";
  var ADMIN_KEY = "mh.admin.v1";
  var ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; /* ohne 0/O/1/I */

  function norm(k) { return String(k || "").toUpperCase().replace(/[\s\-–—_]/g, ""); }

  function fetchText(name) {
    return fetch(BASE + name + "?t=" + Date.now(), { cache: "no-store" }).then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.text();
    });
  }

  /* schluessel.txt lesen -> { text, liste:[{key, hinweis}] } */
  function loadKeys() {
    return fetchText("schluessel.txt").then(function (text) {
      var liste = [];
      text.split(/\r?\n/).forEach(function (line) {
        var t = line.trim();
        if (!t || t.charAt(0) === "#") return;
        var parts = t.split("|");
        var key = parts[0].trim();
        if (key) liste.push({ key: key, hinweis: parts.slice(1).join("|").trim() });
      });
      return { text: text, liste: liste };
    });
  }
  function keyValid(input) {
    var n = norm(input);
    if (!n) return Promise.resolve(null);
    return loadKeys().then(function (d) {
      for (var i = 0; i < d.liste.length; i++) if (norm(d.liste[i].key) === n) return d.liste[i];
      return null;
    });
  }
  function adminValid(input) {
    var n = norm(input);
    if (!n) return Promise.resolve(false);
    return fetchText("admin-schluessel.txt").then(function (t) {
      var line = t.split(/\r?\n/).map(function (l) { return l.trim(); }).filter(function (l) { return l && l.charAt(0) !== "#"; })[0];
      return !!line && norm(line) === n;
    });
  }

  function generateKey() {
    var a = new Uint32Array(12), out = [];
    (window.crypto || window.msCrypto).getRandomValues(a);
    for (var i = 0; i < 12; i++) out.push(ALPHABET.charAt(a[i] % ALPHABET.length));
    var s = out.join("");
    return "MH-" + s.slice(0, 4) + "-" + s.slice(4, 8) + "-" + s.slice(8, 12);
  }

  /* ---------- Passwort-Hash ---------- */
  function salt() {
    var a = new Uint32Array(4); window.crypto.getRandomValues(a);
    return Array.prototype.map.call(a, function (x) { return x.toString(16); }).join("");
  }
  function hash(pw, s) {
    var str = s + ":" + pw;
    if (window.crypto && window.crypto.subtle && window.TextEncoder) {
      return window.crypto.subtle.digest("SHA-256", new TextEncoder().encode(str)).then(function (buf) {
        return Array.prototype.map.call(new Uint8Array(buf), function (b) { return ("0" + b.toString(16)).slice(-2); }).join("");
      });
    }
    var h = 5381; for (var i = 0; i < str.length; i++) h = ((h << 5) + h + str.charCodeAt(i)) | 0;
    return Promise.resolve("x" + (h >>> 0).toString(16));
  }

  /* ---------- Konten im Browser ---------- */
  function readStore() {
    try { var s = JSON.parse(localStorage.getItem(STORE_KEY)); if (s && Array.isArray(s.firmen)) return s; } catch (e) {}
    return { version: 1, firmen: [] };
  }
  function writeStore(s) { localStorage.setItem(STORE_KEY, JSON.stringify(s)); }
  function uid(p) { return p + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }

  function firmaByKey(key) {
    var n = norm(key);
    return readStore().firmen.filter(function (f) { return norm(f.schluessel) === n; })[0] || null;
  }
  function createFirma(key, name, email, pw) {
    var s = readStore();
    if (s.firmen.some(function (f) { return norm(f.schluessel) === norm(key); })) return Promise.reject(new Error("Für diesen Schlüssel gibt es hier schon ein Firmenkonto."));
    var sl = salt();
    return hash(pw, sl).then(function (h) {
      var f = { id: uid("f"), schluessel: key, name: name, email: email, salt: sl, pw: h, erstellt: new Date().toISOString(), monteure: [] };
      s.firmen.push(f); writeStore(s); return f;
    });
  }
  function firmaLogin(key, email, pw) {
    var f = firmaByKey(key);
    if (!f || f.email.toLowerCase() !== String(email).trim().toLowerCase()) return Promise.resolve(null);
    return hash(pw, f.salt).then(function (h) { return h === f.pw ? f : null; });
  }
  function userTaken(user) {
    var u = String(user).trim().toLowerCase();
    return readStore().firmen.some(function (f) { return f.monteure.some(function (m) { return m.benutzer.toLowerCase() === u; }); });
  }
  function addMonteur(firmaId, name, user, pw) {
    if (userTaken(user)) return Promise.reject(new Error("Dieser Benutzername ist schon vergeben."));
    var sl = salt();
    return hash(pw, sl).then(function (h) {
      var s = readStore(), f = s.firmen.filter(function (x) { return x.id === firmaId; })[0];
      if (!f) throw new Error("Firma nicht gefunden.");
      var m = { id: uid("m"), name: name, benutzer: String(user).trim(), salt: sl, pw: h, erstellt: new Date().toISOString() };
      f.monteure.push(m); writeStore(s); return m;
    });
  }
  function removeMonteur(firmaId, monteurId) {
    var s = readStore(), f = s.firmen.filter(function (x) { return x.id === firmaId; })[0];
    if (!f) return;
    f.monteure = f.monteure.filter(function (m) { return m.id !== monteurId; }); writeStore(s);
  }
  function getFirma(id) { return readStore().firmen.filter(function (f) { return f.id === id; })[0] || null; }

  /* Monteur-Login: Benutzername + Passwort, Firmenschlüssel muss noch in der Datei stehen */
  function monteurLogin(user, pw) {
    var u = String(user).trim().toLowerCase(), hit = null;
    readStore().firmen.forEach(function (f) { f.monteure.forEach(function (m) { if (m.benutzer.toLowerCase() === u) hit = { f: f, m: m }; }); });
    if (!hit) return Promise.resolve({ ok: false });
    return hash(pw, hit.m.salt).then(function (h) {
      if (h !== hit.m.pw) return { ok: false };
      return keyValid(hit.f.schluessel).then(function (k) {
        if (!k) return { ok: false, gesperrt: true };
        var sess = { art: "monteur", schluessel: hit.f.schluessel, firma: hit.f.name, name: hit.m.name, benutzer: hit.m.benutzer, seit: Date.now() };
        localStorage.setItem(SESSION_KEY, JSON.stringify(sess)); return { ok: true, sitzung: sess };
      });
    });
  }
  function keyLogin(key) {
    return keyValid(key).then(function (k) {
      if (!k) return { ok: false };
      var sess = { art: "schluessel", schluessel: k.key, firma: k.hinweis || "", name: "", seit: Date.now() };
      localStorage.setItem(SESSION_KEY, JSON.stringify(sess)); return { ok: true, sitzung: sess };
    });
  }
  /* Bestehende Sitzung prüfen: Schlüssel muss weiterhin in schluessel.txt stehen */
  function checkSession() {
    var s;
    try { s = JSON.parse(localStorage.getItem(SESSION_KEY)); } catch (e) { s = null; }
    if (!s || !s.schluessel) return Promise.resolve(null);
    return keyValid(s.schluessel).then(function (k) {
      if (!k) { localStorage.removeItem(SESSION_KEY); return null; }
      return s;
    }, function () { return null; });
  }
  function logout() { localStorage.removeItem(SESSION_KEY); }

  /* Admin-Sitzung (nur in diesem Tab/Fenster) */
  function adminLogin(key) {
    return adminValid(key).then(function (ok) { if (ok) sessionStorage.setItem(ADMIN_KEY, norm(key)); return ok; });
  }
  function adminCheck() {
    var k = sessionStorage.getItem(ADMIN_KEY);
    if (!k) return Promise.resolve(false);
    return adminValid(k).then(function (ok) { if (!ok) sessionStorage.removeItem(ADMIN_KEY); return ok; }, function () { return false; });
  }
  function adminLogout() { sessionStorage.removeItem(ADMIN_KEY); }

  window.MHZugang = {
    norm: norm, loadKeys: loadKeys, keyValid: keyValid, generateKey: generateKey,
    firmaByKey: firmaByKey, createFirma: createFirma, firmaLogin: firmaLogin, getFirma: getFirma,
    addMonteur: addMonteur, removeMonteur: removeMonteur, userTaken: userTaken,
    monteurLogin: monteurLogin, keyLogin: keyLogin, checkSession: checkSession, logout: logout,
    adminLogin: adminLogin, adminCheck: adminCheck, adminLogout: adminLogout
  };
})();
