/* Walking Tours Kolkata - translation offer.
   Detects the visitor's language (browser settings first, then time zone)
   and offers to show the site in Spanish, French, Portuguese, Chinese,
   Malay or Indonesian through Google Translate. Nothing is sent anywhere
   until the visitor chooses a language. */
(function () {
  if (/\.translate\.goog$/.test(location.hostname)) return; // already translated

  var LANGS = {
    es: { name: 'Español', ask: '¿Ver esta página en español?', yes: 'Sí, traducir', no: 'No, gracias' },
    fr: { name: 'Français', ask: 'Voir cette page en français ?', yes: 'Oui, traduire', no: 'Non, merci' },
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

  function goTo(code) {
    store('wtk-lang', code);
    track('translate_select', code);
    var host = location.hostname.replace(/-/g, '--').replace(/\./g, '-') + '.translate.goog';
    location.href = 'https://' + host + location.pathname +
      '?_x_tr_sl=en&_x_tr_tl=' + encodeURIComponent(code) + '&_x_tr_hl=' + encodeURIComponent(code) + '&_x_tr_pto=wapp' + location.hash;
  }

  var css = '.wtk-tr{position:fixed;left:14px;bottom:84px;z-index:60;max-width:330px;background:#fff;color:#16201b;border:1px solid #e7e1d5;border-radius:14px;box-shadow:0 14px 40px rgba(0,0,0,.18);padding:14px 16px;font:15px/1.45 Inter,system-ui,sans-serif}' +
    '.wtk-tr p{margin:0 0 10px;font-weight:600}.wtk-tr .r{display:flex;gap:8px;flex-wrap:wrap}' +
    '.wtk-tr button,.wtk-tr select{font:inherit;border-radius:999px;padding:.45em 1em;cursor:pointer;border:1px solid #16201b;background:#fff}' +
    '.wtk-tr .y{background:#f4c23d;border-color:#f4c23d;font-weight:600}.wtk-tr select{margin-top:10px;width:100%;border-radius:10px}' +
    '.wtk-lang{display:inline-flex;align-items:center;gap:6px;background:none;border:1px solid rgba(255,255,255,.4);color:inherit;border-radius:999px;padding:4px 12px;font:inherit;font-size:.85rem;cursor:pointer}' +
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

  function showOffer(code, manual) {
    if (document.querySelector('.wtk-tr')) return;
    var L = code ? LANGS[code] : null;
    var box = document.createElement('div');
    box.className = 'wtk-tr'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Translate this page');
    var p = document.createElement('p');
    p.textContent = L ? L.ask : 'Read this page in your language';
    box.appendChild(p);
    var row = document.createElement('div'); row.className = 'r';
    if (L) {
      var y = document.createElement('button'); y.className = 'y'; y.textContent = L.yes; y.onclick = function () { goTo(code); };
      row.appendChild(y);
    }
    var n = document.createElement('button'); n.textContent = L ? L.no : 'Close';
    n.onclick = function () { store('wtk-lang-dismissed', '1'); track('translate_dismiss', code || 'manual'); box.remove(); };
    row.appendChild(n);
    box.appendChild(row);
    box.appendChild(picker(L ? 'Other languages…' : 'Choose a language…'));
    document.body.appendChild(box);
    if (!manual) track('translate_prompt', code);
  }

  function addFooterButton() {
    var f = document.querySelector('footer .wrap > div:last-child') || document.querySelector('footer');
    if (!f) return;
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'wtk-lang';
    b.innerHTML = '<span aria-hidden="true">🌐</span> Language';
    b.onclick = function () { showOffer(null, true); };
    var wrap = document.createElement('div'); wrap.style.marginTop = '10px'; wrap.appendChild(b);
    f.appendChild(wrap);
  }

  function init() {
    addFooterButton();
    var code = detect();
    if (code && !store('wtk-lang-dismissed')) setTimeout(function () { showOffer(code, false); }, 1200);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
