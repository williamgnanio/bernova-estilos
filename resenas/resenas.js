/* =====================================================================
   BERNOVA — Reseñas propias (Supabase + jsDelivr)
   Se carga desde el tema (bloque de código en la ficha de producto).
   Muestra: estrellas debajo del título + bloque de opiniones con fotos,
   filtro por estrellas y "Ver más". Todo con prefijo bnv-rs-.
   ===================================================================== */
(function () {
  if (window.__bnvResenas) return;
  window.__bnvResenas = true;

  var SB_URL = 'https://hotrrpamxncjqvrmiybr.supabase.co';
  var SB_KEY = 'sb_publishable_7fsR0heUY67JI2lDzJdsRg_u1Afnbbk'; // clave pública (solo lee reseñas aprobadas)
  var POR_PAGINA = 6;
  var MESES = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];

  var CSS = '' +
  '.bnv-rs,.bnv-rs-line{font-family:Montserrat,sans-serif;color:#2B2B2B}' +
  '.bnv-rs-line{display:flex;align-items:center;gap:8px;margin:6px 0 14px;cursor:pointer;font-size:14px;text-decoration:none;color:#2B2B2B;background:none;border:0;padding:0}' +
  '.bnv-rs-line:hover .bnv-rs-cant{text-decoration:underline}' +
  '.bnv-rs-st{display:inline-flex;gap:2px;line-height:0}' +
  '.bnv-rs-st svg{width:16px;height:16px}' +
  '.bnv-rs-cant{color:#555}' +
  '.bnv-rs{max-width:1100px;margin:48px auto;padding:0 16px;scroll-margin-top:90px}' +
  '.bnv-rs h2{font-family:Montserrat,sans-serif;font-weight:700;letter-spacing:-0.02em;font-size:clamp(1.5rem,4vw,2rem);margin:0 0 20px}' +
  '.bnv-rs-head{display:grid;grid-template-columns:1fr;gap:20px;background:#F4F1EB;border-radius:18px;padding:22px}' +
  '@media(min-width:760px){.bnv-rs-head{grid-template-columns:220px 1fr;align-items:center;padding:28px 32px}}' +
  '.bnv-rs-prom{display:flex;flex-direction:column;gap:6px}' +
  '.bnv-rs-num{font-size:44px;font-weight:700;line-height:1}' +
  '.bnv-rs-prom .bnv-rs-st svg{width:20px;height:20px}' +
  '.bnv-rs-prom small{color:#555;font-size:13px}' +
  '.bnv-rs-bars{display:flex;flex-direction:column;gap:6px}' +
  '.bnv-rs-bar{display:grid;grid-template-columns:52px 1fr 34px;align-items:center;gap:10px;font-size:13px;background:none;border:0;padding:4px 6px;border-radius:8px;cursor:pointer;color:#2B2B2B;text-align:left;font-family:inherit}' +
  '.bnv-rs-bar:hover,.bnv-rs-bar.on{background:#fff}' +
  '.bnv-rs-bar i{display:block;height:8px;border-radius:99px;background:#e4dfd5;overflow:hidden}' +
  '.bnv-rs-bar i b{display:block;height:100%;background:#B08D5B;border-radius:99px}' +
  '.bnv-rs-bar[disabled]{opacity:.45;cursor:default}' +
  '.bnv-rs-filtro{margin:18px 0 0;font-size:13px;color:#555;display:none}' +
  '.bnv-rs-filtro button{background:none;border:0;color:#001744;text-decoration:underline;cursor:pointer;font:inherit;padding:0 0 0 6px}' +
  '.bnv-rs-list{display:grid;grid-template-columns:1fr;gap:16px;margin-top:18px}' +
  '@media(min-width:760px){.bnv-rs-list{grid-template-columns:1fr 1fr}}' +
  '.bnv-rs-card{background:#fff;border:1px solid #ece8e0;border-radius:16px;padding:18px 18px 16px;display:flex;flex-direction:column;gap:10px}' +
  '.bnv-rs-top{display:flex;justify-content:space-between;align-items:center;gap:10px}' +
  '.bnv-rs-fecha{font-size:12px;color:#888}' +
  '.bnv-rs-card h3{font-size:15px;font-weight:600;margin:0}' +
  '.bnv-rs-card p{margin:0;font-size:14px;line-height:1.55;font-weight:400;color:#333}' +
  '.bnv-rs-ver{display:flex;align-items:center;gap:6px;font-size:12px;color:#5a6b4e;font-weight:500}' +
  '.bnv-rs-ver svg{width:14px;height:14px;flex:none}' +
  '.bnv-rs-media{display:flex;gap:8px;flex-wrap:wrap}' +
  '.bnv-rs-media button{position:relative;width:72px;height:72px;border-radius:10px;overflow:hidden;border:0;padding:0;cursor:pointer;background:#eee}' +
  '.bnv-rs-media img,.bnv-rs-media video{width:100%;height:100%;object-fit:cover;display:block}' +
  '.bnv-rs-media .play{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.25);color:#fff;font-size:22px}' +
  '.bnv-rs-mas{display:block;margin:24px auto 0;padding:13px 30px;border:1px solid #2B2B2B;border-radius:999px;background:#fff;font:500 14px Montserrat,sans-serif;cursor:pointer;color:#2B2B2B}' +
  '.bnv-rs-mas:hover{background:#2B2B2B;color:#fff}' +
  '.bnv-rs-lb{position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.88);display:flex;align-items:center;justify-content:center;padding:16px}' +
  '.bnv-rs-lb img,.bnv-rs-lb video{max-width:100%;max-height:86vh;border-radius:8px}' +
  '.bnv-rs-lb button{position:absolute;background:rgba(255,255,255,.15);border:0;color:#fff;width:44px;height:44px;border-radius:50%;font-size:22px;cursor:pointer}' +
  '.bnv-rs-lb .x{top:14px;right:14px}.bnv-rs-lb .ant{left:10px;top:50%}.bnv-rs-lb .sig{right:10px;top:50%}';

  function estrellas(n) {
    var s = '';
    for (var i = 1; i <= 5; i++) {
      var lleno = n >= i ? 1 : (n > i - 1 ? n - (i - 1) : 0);
      var id = 'g' + Math.random().toString(36).slice(2, 8);
      s += '<svg viewBox="0 0 20 20" aria-hidden="true"><defs><linearGradient id="' + id + '"><stop offset="' + (lleno * 100) + '%" stop-color="#B08D5B"/><stop offset="' + (lleno * 100) + '%" stop-color="#ddd6c8"/></linearGradient></defs><path fill="url(#' + id + ')" d="M10 1.5l2.6 5.5 6 .8-4.4 4.1 1.1 5.9L10 15l-5.3 2.8 1.1-5.9L1.4 7.8l6-.8z"/></svg>';
    }
    return '<span class="bnv-rs-st" role="img" aria-label="' + (Math.round(n * 10) / 10) + ' de 5 estrellas">' + s + '</span>';
  }
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function fecha(f) { var p = String(f).split('-'); return MESES[parseInt(p[1], 10) - 1] + ' ' + p[0]; }
  function plural(n) { return n === 1 ? '1 opinión' : n + ' opiniones'; }
  var CHECK = '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="9" fill="#5a6b4e"/><path d="M6 10.4l2.6 2.6L14.2 7.4" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function cargarCSS() {
    if (document.getElementById('bnv-rs-css')) return;
    var st = document.createElement('style'); st.id = 'bnv-rs-css'; st.textContent = CSS; document.head.appendChild(st);
  }

  function traer(productId) {
    var url = SB_URL + '/rest/v1/resenas?select=id,estrellas,titulo,texto,nombre,fecha,fotos,videos,origen,destacada' +
      '&tn_product_id=eq.' + encodeURIComponent(productId) + '&order=destacada.desc,fecha.desc&limit=1000';
    return fetch(url, { headers: { apikey: SB_KEY } }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); });
  }

  /* ---------- Visor de fotos y videos ---------- */
  function visor(items, i) {
    var lb = document.createElement('div'); lb.className = 'bnv-rs-lb'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-label', 'Foto de la opinión');
    function pintar() {
      var it = items[i];
      lb.innerHTML = (it.v ? '<video src="' + esc(it.u) + '" controls autoplay playsinline></video>' : '<img src="' + esc(it.u) + '" alt="Foto de un cliente">') +
        '<button class="x" aria-label="Cerrar">×</button>' +
        (items.length > 1 ? '<button class="ant" aria-label="Anterior">‹</button><button class="sig" aria-label="Siguiente">›</button>' : '');
    }
    function cerrar() { lb.remove(); document.removeEventListener('keydown', tecla); }
    function tecla(e) { if (e.key === 'Escape') cerrar(); if (e.key === 'ArrowRight') mover(1); if (e.key === 'ArrowLeft') mover(-1); }
    function mover(d) { i = (i + d + items.length) % items.length; pintar(); }
    lb.addEventListener('click', function (e) {
      var c = e.target.className;
      if (e.target === lb || c === 'x') cerrar(); else if (c === 'ant') mover(-1); else if (c === 'sig') mover(1);
    });
    document.addEventListener('keydown', tecla);
    pintar(); document.body.appendChild(lb);
  }

  function tarjeta(r) {
    var media = [];
    (r.videos || []).forEach(function (u) { media.push({ u: u, v: 1 }); });
    (r.fotos || []).forEach(function (u) { media.push({ u: u, v: 0 }); });
    var sello = r.origen === 'mercadolibre' ? 'Compra verificada en Mercado Libre' : 'Compra verificada';
    var html = '<article class="bnv-rs-card">' +
      '<div class="bnv-rs-top">' + estrellas(r.estrellas) + '<span class="bnv-rs-fecha">' + fecha(r.fecha) + '</span></div>' +
      (r.titulo ? '<h3>' + esc(r.titulo) + '</h3>' : '') +
      (r.texto ? '<p>' + esc(r.texto) + '</p>' : '') +
      (media.length ? '<div class="bnv-rs-media">' + media.map(function (m, k) {
        return '<button type="button" data-k="' + k + '" aria-label="Ver ' + (m.v ? 'video' : 'foto') + ' de la opinión">' +
          (m.v ? '<video src="' + esc(m.u) + '#t=0.5" muted playsinline preload="metadata"></video><span class="play">▶</span>' : '<img src="' + esc(m.u) + '" alt="Foto de un cliente" loading="lazy">') + '</button>';
      }).join('') + '</div>' : '') +
      '<div class="bnv-rs-ver">' + CHECK + (r.nombre ? esc(r.nombre) + ' · ' : '') + sello + '</div>' +
      '</article>';
    var w = document.createElement('div'); w.innerHTML = html; var el = w.firstChild;
    el.querySelectorAll('.bnv-rs-media button').forEach(function (b) { b.addEventListener('click', function () { visor(media, +b.getAttribute('data-k')); }); });
    return el;
  }

  function pintarFicha(lista) {
    var n = lista.length; if (!n) return;
    var prom = lista.reduce(function (a, r) { return a + r.estrellas; }, 0) / n;
    var conteo = [0, 0, 0, 0, 0, 0]; lista.forEach(function (r) { conteo[r.estrellas]++; });

    /* 1) Estrellas debajo del título */
    var linea = document.createElement('button'); linea.type = 'button'; linea.className = 'bnv-rs-line';
    linea.innerHTML = estrellas(prom) + '<strong>' + prom.toFixed(1).replace('.', ',') + '</strong><span class="bnv-rs-cant">(' + plural(n) + ')</span>';
    var lugarLinea = document.getElementById('bnv-resenas-estrellas');
    var h1 = document.querySelector('.js-product-name, h1');
    if (lugarLinea) lugarLinea.appendChild(linea); else if (h1) h1.insertAdjacentElement('afterend', linea);

    /* 2) Bloque de opiniones */
    var caja = document.getElementById('bnv-resenas');
    if (!caja) { caja = document.createElement('section'); caja.id = 'bnv-resenas'; var desc = document.querySelector('[data-store="product-description"], #product-description, .product-description'); (desc || document.querySelector('main') || document.body).insertAdjacentElement(desc ? 'afterend' : 'beforeend', caja); }
    caja.className = 'bnv-rs';
    linea.addEventListener('click', function () { caja.scrollIntoView({ behavior: 'smooth' }); });

    var barras = '';
    for (var e = 5; e >= 1; e--) {
      var pct = Math.round(conteo[e] * 100 / n);
      barras += '<button type="button" class="bnv-rs-bar" data-e="' + e + '"' + (conteo[e] ? '' : ' disabled') + ' aria-label="Ver opiniones de ' + e + ' estrellas">' +
        '<span>' + e + ' ★</span><i><b style="width:' + pct + '%"></b></i><span>' + conteo[e] + '</span></button>';
    }
    caja.innerHTML = '<h2>Lo que dicen quienes ya lo tienen</h2>' +
      '<div class="bnv-rs-head"><div class="bnv-rs-prom"><span class="bnv-rs-num">' + prom.toFixed(1).replace('.', ',') + '</span>' + estrellas(prom) + '<small>' + plural(n) + '</small></div>' +
      '<div class="bnv-rs-bars">' + barras + '</div></div>' +
      '<div class="bnv-rs-filtro">Mostrando opiniones de <strong></strong><button type="button">Ver todas</button></div>' +
      '<div class="bnv-rs-list"></div><button type="button" class="bnv-rs-mas">Ver más opiniones</button>';

    var listaEl = caja.querySelector('.bnv-rs-list'), mas = caja.querySelector('.bnv-rs-mas'), filtroEl = caja.querySelector('.bnv-rs-filtro');
    var actual = lista, mostradas = 0;
    function mostrar() {
      actual.slice(mostradas, mostradas + POR_PAGINA).forEach(function (r) { listaEl.appendChild(tarjeta(r)); });
      mostradas = Math.min(mostradas + POR_PAGINA, actual.length);
      mas.style.display = mostradas < actual.length ? '' : 'none';
    }
    function filtrar(e) {
      actual = e ? lista.filter(function (r) { return r.estrellas === e; }) : lista;
      listaEl.innerHTML = ''; mostradas = 0; mostrar();
      caja.querySelectorAll('.bnv-rs-bar').forEach(function (b) { b.classList.toggle('on', +b.getAttribute('data-e') === e); });
      filtroEl.style.display = e ? 'block' : 'none';
      if (e) filtroEl.querySelector('strong').textContent = e + (e === 1 ? ' estrella' : ' estrellas');
    }
    caja.querySelectorAll('.bnv-rs-bar').forEach(function (b) { b.addEventListener('click', function () { filtrar(+b.getAttribute('data-e')); }); });
    filtroEl.querySelector('button').addEventListener('click', function () { filtrar(0); });
    mas.addEventListener('click', mostrar);
    mostrar();
  }

  function iniciar() {
    var pid = window.LS && LS.product && LS.product.id;
    if (!pid) return;
    cargarCSS();
    traer(pid).then(pintarFicha).catch(function (e) { if (window.console) console.warn('Bernova reseñas:', e); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
