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
  '.bnv-rs-nota{margin:-6px 0 16px;font-size:13px;color:#6b665d}' +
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

  // Mercado Libre junta las opiniones de todos los tamaños y colores de una misma línea, así que
  // el tamaño/color de cada opinión no es confiable. En los productos de una línea se muestran
  // las opiniones de toda la línea (como hace Mercado Libre); en el resto, las del producto.
  var LINEAS = { 'classic-1': 'Classic 1 cajón', 'classic-2': 'Classic 2 cajones', duo: 'Duo', pocket: 'Pocket', tolva: 'Tolva colgante' };
  function pedir(url) { return fetch(url, { headers: { apikey: SB_KEY } }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }); }
  function traer(productId) {
    var campos = SB_URL + '/rest/v1/resenas?select=id,tn_product_id,estrellas,titulo,texto,nombre,fecha,fotos,videos,origen,destacada&order=destacada.desc,fecha.desc&limit=1000';
    return pedir(SB_URL + '/rest/v1/productos?select=linea&id=eq.' + encodeURIComponent(productId)).then(function (p) {
      var linea = p[0] && p[0].linea;
      return pedir(campos + (linea ? '&linea=eq.' + encodeURIComponent(linea) : '&tn_product_id=eq.' + encodeURIComponent(productId)))
        .then(function (lista) { lista.linea = linea; return lista; });
    });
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
    var nota = lista.linea && LINEAS[lista.linea] ? '<div class="bnv-rs-nota">Opiniones de toda la línea ' + LINEAS[lista.linea] + ', en todos sus tamaños y colores.</div>' : '';
    caja.innerHTML = '<h2>Lo que dicen quienes ya lo tienen</h2>' + nota +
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

  /* ---------- Estrellas para Google: SOLO reseñas hechas en la web ---------- */
  function schemaGoogle(lista, pid) {
    // Para Google: solo opiniones de la web y solo de este producto.
    var web = lista.filter(function (r) { return r.origen === 'web' && String(r.tn_product_id) === String(pid); });
    if (!web.length) return;
    var prom = web.reduce(function (a, r) { return a + r.estrellas; }, 0) / web.length;
    var agg = { '@type': 'AggregateRating', ratingValue: (Math.round(prom * 10) / 10).toString(), reviewCount: String(web.length), bestRating: '5', worstRating: '1' };
    var revs = web.slice(0, 10).map(function (r) {
      return { '@type': 'Review', datePublished: r.fecha, reviewBody: r.texto || '', author: { '@type': 'Person', name: r.nombre || 'Cliente verificado' },
        reviewRating: { '@type': 'Rating', ratingValue: String(r.estrellas), bestRating: '5', worstRating: '1' } };
    });
    var hecho = false;
    document.querySelectorAll('script[type="application/ld+json"]').forEach(function (s) {
      if (hecho) return;
      try { var j = JSON.parse(s.textContent); if (j && j['@type'] === 'Product') { j.aggregateRating = agg; j.review = revs; s.textContent = JSON.stringify(j); hecho = true; } } catch (e) {}
    });
  }

  /* ---------- Carrusel de destacadas (home) ---------- */
  var CSS_HOME = '' +
  '.bnv-rs-home{max-width:1200px;margin:0 auto;padding:56px 16px;font-family:Montserrat,sans-serif;color:#2B2B2B}' +
  /* Encabezado con el mismo código visual que "Para cada baño de la casa" */
  '.bnv-rs-home-head{text-align:center;margin-bottom:28px}' +
  '.bnv-rs-home .bnv-rs-eti{display:inline-flex;align-items:center;gap:12px;font-size:12px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:#00257A;margin:0 0 14px}' +
  '.bnv-rs-home .bnv-rs-eti:before,.bnv-rs-home .bnv-rs-eti:after{content:"";width:28px;height:2px;background:#00257A}' +
  '.bnv-rs-home h2{font-size:clamp(28px,4.2vw,44px);font-weight:800;line-height:1.15;letter-spacing:0;margin:0 0 12px;color:#1F1D1A}' +
  '.bnv-rs-home .bnv-rs-resu{font-size:14px;font-weight:300;color:#4A453E}' +
  '.bnv-rs-marco{position:relative}' +
  '.bnv-rs-marco>button{position:absolute;top:var(--bnv-ft,40%);transform:translateY(-50%);z-index:2;width:38px;height:38px;border-radius:50%;border:0;background:rgba(255,255,255,.92);box-shadow:0 4px 14px rgba(0,0,0,.18);cursor:pointer;font-size:22px;line-height:1;color:#001744;display:flex;align-items:center;justify-content:center;transition:background .2s,color .2s,transform .2s}' +
  '.bnv-rs-marco>button:hover{background:#001744;color:#fff;transform:translateY(-50%) scale(1.06)}' +
  '.bnv-rs-marco>.ant{left:6px}.bnv-rs-marco>.sig{right:6px}' +
  '@media(min-width:760px){.bnv-rs-marco>button{width:46px;height:46px}.bnv-rs-marco>.ant{left:-18px}.bnv-rs-marco>.sig{right:-18px}}' +
  '.bnv-rs-puntos{display:flex;justify-content:center;gap:6px;margin-top:10px}' +
  '.bnv-rs-puntos span{width:7px;height:7px;border-radius:999px;background:#d9d3c7;transition:width .35s,background .35s}' +
  '.bnv-rs-puntos span.on{width:22px;background:#B08D5B}' +
  '.bnv-rs-pista{display:flex;gap:16px;overflow-x:auto;scroll-snap-type:x mandatory;padding:4px 2px 12px;scrollbar-width:none}' +
  '.bnv-rs-pista::-webkit-scrollbar{display:none}' +
  '.bnv-rs-hc{flex:0 0 82%;max-width:320px;scroll-snap-align:start;background:#fff;border:1px solid #ece8e0;border-radius:18px;overflow:hidden;display:flex;flex-direction:column}' +
  '@media(min-width:760px){.bnv-rs-hc{flex-basis:calc((100% - 48px)/4)}}' +
  '.bnv-rs-hc .foto{aspect-ratio:1/1;background:#f2efe9;overflow:hidden;cursor:zoom-in}' +
  '.bnv-rs-hc .foto img,.bnv-rs-hc .foto video{width:100%;height:100%;object-fit:cover;display:block;background:#000}' +
  '.bnv-rs-hc .foto.vid{position:relative;cursor:default}' +
  '.bnv-rs-play{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:64px;height:64px;border-radius:50%;border:0;background:rgba(0,23,68,.78);color:#fff;font-size:24px;padding-left:5px;cursor:pointer;box-shadow:0 6px 20px rgba(0,0,0,.3);transition:transform .2s,background .2s}' +
  '.bnv-rs-play:hover{background:#001744;transform:translate(-50%,-50%) scale(1.08)}' +
  '.bnv-rs-hc .cuerpo{padding:16px;display:flex;flex-direction:column;gap:10px;flex:1}' +
  '.bnv-rs-hc p{margin:0;font-size:14px;line-height:1.5;display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden}' +
  '.bnv-rs-hc a{margin-top:auto;font-size:13px;font-weight:600;color:#001744;text-decoration:none}' +
  '.bnv-rs-hc a:hover{text-decoration:underline}';

  var VIDEO_HOME = [177, 235];
  function pintarHome(caja, filas) {
    var elegidas = filas.filter(function (r) { var p = r.productos; return p && p.publicado && ((r.fotos && r.fotos.length) || (r.videos && r.videos.length)) && r.texto; });
    if (!elegidas.length) return;
    var st = document.createElement('style'); st.textContent = CSS_HOME; document.head.appendChild(st);
    caja.className = 'bnv-rs-home';
    caja.innerHTML = '<div class="bnv-rs-home-head"><div><p class="bnv-rs-eti">Clientes reales</p><br><h2>Esto opinan nuestros clientes.</h2>' +
      '<div class="bnv-rs-resu">Revisá las reseñas reales con fotos y videos en cada ficha de producto.</div></div></div>' +
      '<div class="bnv-rs-marco"><button type="button" class="ant" aria-label="Anterior">‹</button>' +
      '<div class="bnv-rs-pista"></div>' +
      '<button type="button" class="sig" aria-label="Siguiente">›</button></div>' +
      '<div class="bnv-rs-puntos" aria-hidden="true"></div>';
    var pista = caja.querySelector('.bnv-rs-pista');
    elegidas.forEach(function (r) {
      var nombre = String(r.productos.nombre).split(' | ')[0];
      if (r.linea && LINEAS[r.linea]) {
        var color = (nombre.match(/\b(Olmo|Blanco|Negro)\b/i) || [])[1];
        nombre = (r.linea === 'tolva' ? 'Tolva colgante' : 'Vanitory ' + LINEAS[r.linea]) + (color ? ' · ' + color : '');
      }
      var sello = r.origen === 'mercadolibre' ? 'Compra verificada en Mercado Libre' : 'Compra verificada';
      var el = document.createElement('article'); el.className = 'bnv-rs-hc';
      // [Willy 13/12] Solo 2 tarjetas con video (una entre las primeras 4 y otra más al fondo); el resto muestra la foto.
      var conVideo = r.videos && r.videos.length && (VIDEO_HOME.indexOf(r.id) >= 0 || !(r.fotos && r.fotos.length));
      el.innerHTML = (conVideo
        ? '<div class="foto vid"><video src="' + esc(r.videos[0]) + '#t=1" muted playsinline preload="metadata"></video><button type="button" class="bnv-rs-play" aria-label="Ver video de ' + esc(nombre) + '">▶</button></div>'
        : '<div class="foto"><img src="' + esc(r.fotos[0]) + '" alt="' + esc(nombre) + ' en la casa de un cliente" loading="lazy"></div>') +
        '<div class="cuerpo">' + estrellas(r.estrellas) + '<p>' + esc(r.texto) + '</p>' +
        '<div class="bnv-rs-ver">' + CHECK + sello + '</div>' +
        '<a href="' + esc(r.productos.url) + '">' + esc(nombre) + ' →</a></div>';
      if (conVideo) {
        // El video se reproduce ahí mismo, con sonido; mientras tanto el carrusel no avanza.
        var v = el.querySelector('video'), b = el.querySelector('.bnv-rs-play');
        b.addEventListener('click', function () { v.muted = false; v.controls = true; v.currentTime = 0; v.play(); b.style.display = 'none'; reproduciendo = true; });
        v.addEventListener('pause', function () { reproduciendo = false; pausar(); });
        v.addEventListener('ended', function () { reproduciendo = false; v.controls = false; b.style.display = ''; });
      } else el.querySelector('.foto').addEventListener('click', function () { visor(r.fotos.map(function (u) { return { u: u, v: 0 }; }), 0); });
      pista.appendChild(el);
    });
    var marco = caja.querySelector('.bnv-rs-marco'), puntos = caja.querySelector('.bnv-rs-puntos');
    var n = elegidas.length;
    for (var i = 0; i < n; i++) puntos.appendChild(document.createElement('span'));
    function paso() { var c = pista.querySelector('.bnv-rs-hc'); return c ? c.getBoundingClientRect().width + 16 : 300; }
    function alFinal() { return pista.scrollLeft + pista.clientWidth >= pista.scrollWidth - 8; }
    // Flechas a la altura del medio de las fotos.
    function ubicarFlechas() { var f = pista.querySelector('.foto'); if (f) marco.style.setProperty('--bnv-ft', (f.offsetHeight / 2 + 4) + 'px'); }
    function marcar() {
      var k = alFinal() ? n - 1 : Math.round(pista.scrollLeft / paso());
      [].forEach.call(puntos.children, function (s, j) { s.className = j === k ? 'on' : ''; });
    }
    // Deslizamiento propio, lento y con frenado suave (el "smooth" del navegador es muy brusco).
    var anim = 0;
    function deslizar(destino, ms) {
      cancelAnimationFrame(anim);
      var desde = pista.scrollLeft, max = pista.scrollWidth - pista.clientWidth;
      destino = Math.max(0, Math.min(max, destino));
      var t0 = null, d = destino - desde;
      if (Math.abs(d) < 2) return;
      pista.style.scrollSnapType = 'none';
      function curva(t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
      function cuadro(ts) {
        if (t0 === null) t0 = ts;
        var t = Math.min(1, (ts - t0) / ms);
        pista.scrollLeft = desde + d * curva(t);
        if (t < 1) anim = requestAnimationFrame(cuadro); else pista.style.scrollSnapType = '';
      }
      anim = requestAnimationFrame(cuadro);
    }
    function avanzar(dir) {
      if (dir > 0 && alFinal()) deslizar(0, 1600);
      else if (dir < 0 && pista.scrollLeft <= 4) deslizar(pista.scrollWidth, 1600);
      else deslizar(Math.round(pista.scrollLeft / paso() + dir) * paso(), 1100);
    }
    // Avanza solo hacia la izquierda cada 4,5 s; se frena mientras la persona lo toca o pasa el mouse,
    // cuando no está a la vista o con la pestaña oculta. No se mueve si el sistema pide menos movimiento.
    var quieto = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    var visible = false, encima = false, pausaHasta = 0, reproduciendo = false;
    function pausar() { pausaHasta = Date.now() + 8000; }
    caja.querySelector('.ant').addEventListener('click', function () { pausar(); avanzar(-1); });
    caja.querySelector('.sig').addEventListener('click', function () { pausar(); avanzar(1); });
    marco.addEventListener('mouseenter', function () { encima = true; });
    marco.addEventListener('mouseleave', function () { encima = false; });
    pista.addEventListener('pointerdown', pausar);
    pista.addEventListener('touchstart', pausar, { passive: true });
    pista.addEventListener('scroll', function () { window.requestAnimationFrame(marcar); }, { passive: true });
    window.addEventListener('resize', ubicarFlechas);
    var img0 = pista.querySelector('.foto img'); if (img0) img0.addEventListener('load', ubicarFlechas);
    ubicarFlechas(); marcar();
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }, { threshold: 0.4 }).observe(pista);
    } else visible = true;
    if (!quieto) setInterval(function () {
      if (!visible || encima || reproduciendo || document.hidden || Date.now() < pausaHasta) return;
      avanzar(1);
    }, 4500);
  }

  function iniciarHome(caja) {
    cargarCSS();
    // Carrusel = reseñas con orden_home (elegidas y ordenadas a mano, fotos revisadas).
    var url = SB_URL + '/rest/v1/resenas?select=id,tn_product_id,estrellas,texto,nombre,fecha,fotos,videos,origen,linea,orden_home,productos(nombre,url,publicado)' +
      '&orden_home=not.is.null&order=orden_home.asc&limit=24';
    pedir(url).then(function (filas) { pintarHome(caja, filas); })
      .catch(function (e) { if (window.console) console.warn('Bernova reseñas (home):', e); });
  }

  function iniciar() {
    var home = document.getElementById('bnv-resenas-home');
    if (home) iniciarHome(home);
    var pid = window.LS && LS.product && LS.product.id;
    if (!pid) return;
    cargarCSS();
    traer(pid).then(function (lista) { pintarFicha(lista); schemaGoogle(lista, pid); })
      .catch(function (e) { if (window.console) console.warn('Bernova reseñas:', e); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
