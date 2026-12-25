/* Walking Tours Kolkata - translation offer.
   Detects the visitor's language (browser settings first, then time zone)
   and offers to show the site in their language. Pages that have a real
   translation (hreflang links in the head) open it; the others go through
   Google Translate. Nothing is sent anywhere
   until the visitor chooses a language. */
(function () {
  if (/\.translate\.goog$/.test(location.hostname)) return; // already translated

  var LANGS = {
    es: { name: 'Español', ask: '¿Ver esta página en español?', yes: 'Sí, traducir', no: 'No, gracias' },
    fr: { name: 'Français', ask: 'Voir cette page en français ?', yes: 'Oui, traduire', no: 'Non, merci' },
    de: { name: 'Deutsch', ask: 'Diese Seite auf Deutsch ansehen?', yes: 'Ja, übersetzen', no: 'Nein, danke' },
    pt: { name: 'Português', ask: 'Ver esta página em português?', yes: 'Sim, traduzir', no: 'Não, obrigado' },
    'zh-CN': { name: '中文', ask: '要用中文查看此页面吗？', yes: '是，翻译', no: '不用了' },
    ms: { name: 'Bahasa Melayu', ask: 'Lihat halaman ini dalam Bahasa Melayu?', yes: 'Ya, terjemah', no: 'Tidak, terima kasih' },
    id: { name: 'Bahasa Indonesia', ask: 'Lihat halaman ini dalam Bahasa Indonesia?', yes: 'Ya, terjemahkan', no: 'Tidak, terima kasih' }
  };

  var TZ = {
    es: ['Europe/Madrid', 'Atlantic/Canary', 'America/Mexico_City', 'America/Bogota', 'America/Lima', 'America/Santiago',
      'America/Argentina/Buenos_Aires', 'America/Buenos_Aires', 'America/Caracas', 'America/Guayaquil', 'America/La_Paz',
      'America/Montevideo', 'America/Asuncion', 'America/Guatemala', 'America/Costa_Rica', 'America/Panama',
      'America/Havana', 'America/Santo_Domingo', 'America/El_Salvador', 'America/Tegucigalpa', 'America/Managua',
      'America/Puerto_Rico', 'America/Monterrey', 'America/Cancun', 'America/Tijuana'],
    fr: ['Europe/Paris', 'Europe/Monaco', 'Europe/Luxembourg', 'Africa/Abidjan', 'Africa/Dakar', 'Africa/Casablanca',
      'Africa/Tunis', 'Africa/Algiers', 'Indian/Reunion', 'Indian/Mauritius', 'Pacific/Tahiti', 'Pacific/Noumea'],
    de: ['Europe/Berlin', 'Europe/Busingen', 'Europe/Vienna', 'Europe/Zurich', 'Europe/Vaduz'],
    pt: ['Europe/Lisbon', 'Atlantic/Madeira', 'Atlantic/Azores', 'America/Sao_Paulo', 'America/Fortaleza', 'America/Recife',
      'America/Bahia', 'America/Manaus', 'America/Belem', 'Africa/Luanda', 'Africa/Maputo'],
    'zh-CN': ['Asia/Shanghai', 'Asia/Chongqing', 'Asia/Harbin', 'Asia/Urumqi', 'Asia/Hong_Kong', 'Asia/Macau', 'Asia/Taipei'],
    ms: ['Asia/Kuala_Lumpur', 'Asia/Kuching', 'Asia/Brunei'],
    id: ['Asia/Jakarta', 'Asia/Pontianak', 'Asia/Makassar', 'Asia/Jayapura']
  };

  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function track(name, lang) { try { if (window.gtag) gtag('event', name, { language: lang }); } catch (e) {} }

  function detect() {
    var list = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || ''];
    for (var i = 0; i < list.length; i++) {
      var l = String(list[i]).toLowerCase();
      if (l.indexOf('en') === 0) return null; // reads English first: don't nag
      if (l.indexOf('zh') === 0) return 'zh-CN';
      var p = l.split('-')[0];
      if (LANGS[p]) return p;
    }
    var tz = '';
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
    for (var code in TZ) { if (TZ[code].indexOf(tz) > -1) return code; }
    return null;
  }

  var PAGE = (document.documentElement.lang || 'en').split('-')[0]; // language this page is written in
  function real(code) { // our own page in that language, if there is one
    var l = document.querySelector('link[rel="alternate"][hreflang="' + code + '"]');
    return l ? new URL(l.href).pathname : '';
  }

  function goTo(code) {
    store('wtk-lang', code);
    track('translate_select', code);
    var own = real(code);
    if (own) { location.href = own + location.hash; return; }
    var path = real('en') || location.pathname; // always translate from the English page
    var host = location.hostname.replace(/-/g, '--').replace(/\./g, '-') + '.translate.goog';
    location.href = 'https://' + host + path +
      '?_x_tr_sl=en&_x_tr_tl=' + encodeURIComponent(code) + '&_x_tr_hl=' + encodeURIComponent(code) + '&_x_tr_pto=wapp' + location.hash;
  }

  var css = '.wtk-tr{position:fixed;left:14px;bottom:84px;z-index:60;max-width:330px;background:#fff;color:#16201b;border:1px solid #e7e1d5;border-radius:14px;box-shadow:0 14px 40px rgba(0,0,0,.18);padding:14px 16px;font:15px/1.45 Inter,system-ui,sans-serif}' +
    '.wtk-tr p{margin:0 0 10px;font-weight:600}.wtk-tr .r{display:flex;gap:8px;flex-wrap:wrap}' +
    '.wtk-tr button,.wtk-tr select{font:inherit;border-radius:999px;padding:.45em 1em;cursor:pointer;border:1px solid #16201b;background:#fff}' +
    '.wtk-tr .y{background:#f4c23d;border-color:#f4c23d;font-weight:600}.wtk-tr select{margin-top:10px;width:100%;border-radius:10px}' +
        '@media(min-width:821px){.wtk-tr{bottom:20px}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function picker(label) {
    var s = document.createElement('select');
    s.setAttribute('aria-label', 'Choose a language');
    var o = document.createElement('option'); o.value = ''; o.textContent = label || 'Other languages…'; s.appendChild(o);
    for (var c in LANGS) { var op = document.createElement('option'); op.value = c; op.textContent = LANGS[c].name; s.appendChild(op); }
    s.onchange = function () { if (s.value) goTo(s.value); };
    return s;
  }

  function showOffer(code) {
    if (document.querySelector('.wtk-tr')) return;
    var L = LANGS[code];
    var box = document.createElement('div');
    box.className = 'wtk-tr'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Translate this page');
    var p = document.createElement('p');
    p.textContent = L.ask;
    box.appendChild(p);
    var row = document.createElement('div'); row.className = 'r';
    if (L) {
      var y = document.createElement('button'); y.className = 'y'; y.textContent = real(code) ? L.yes.split(',')[0] : L.yes; y.onclick = function () { goTo(code); };
      row.appendChild(y);
    }
    var n = document.createElement('button'); n.textContent = L.no;
    n.onclick = function () { store('wtk-lang-dismissed', '1'); track('translate_dismiss', code); box.remove(); };
    row.appendChild(n);
    box.appendChild(row);
    box.appendChild(picker());
    document.body.appendChild(box);
    track('translate_prompt', code);
  }

  function addHeaderButton() {
    var nav = document.getElementById('nav2');
    var btn = nav && nav.querySelector(':scope > .btn');
    if (!btn) return;
    var box = document.createElement('div'); box.className = 'wtk-hl notranslate'; box.setAttribute('translate', 'no');
    var b = document.createElement('button');
    b.type = 'button'; b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-label', 'Language: ' + PAGE.toUpperCase());
    b.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.6 3.9 5.6 3.9 9s-1.3 6.4-3.9 9c-2.6-2.6-3.9-5.6-3.9-9s1.3-6.4 3.9-9z"/></svg><span>' + PAGE.toUpperCase() + '</span>';
    var m = document.createElement('div'); m.className = 'wtk-hm';
    function add(code, name) {
      var a = document.createElement('a'); a.lang = code; a.textContent = name; a.href = real(code) || '#';
      if (code === PAGE) a.setAttribute('aria-current', 'page');
      a.onclick = function (e) { e.preventDefault(); set(false); if (code !== PAGE) goTo(code); };
      m.appendChild(a);
    }
    add('en', 'English');
    ['fr', 'es', 'de', 'pt', 'zh-CN', 'ms', 'id'].forEach(function (c) { add(c, LANGS[c].name); });
    function set(o) { box.classList.toggle('open', o); b.setAttribute('aria-expanded', o ? 'true' : 'false'); }
    b.onclick = function () { set(!box.classList.contains('open')); };
    document.addEventListener('click', function (e) { if (!box.contains(e.target)) set(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
    box.appendChild(b); box.appendChild(m);
    nav.insertBefore(box, btn);
  }

  function init() {
    addHeaderButton();
    var code = detect();
    if (PAGE === 'en' && code && !store('wtk-lang-dismissed')) setTimeout(function () { showOffer(code); }, 1200);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
