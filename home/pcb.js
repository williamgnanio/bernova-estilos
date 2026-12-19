/* Bernova \u00b7 Home \u00b7 "Para cada ba\u00f1o de la casa" (redise\u00f1o con globitos de color y medida) \u00b7 19/12/2026 */
(function(){
var root=document.getElementById('bnv-pcb'); if(!root||root.dataset.ok)return; root.dataset.ok='1';
var SRC=(document.currentScript&&document.currentScript.src)||'';
var REPO=SRC.replace(/home\/pcb\.js.*$/,'');
var IMG=REPO+'combo/img/';
var lk=document.createElement('link');lk.rel='stylesheet';lk.href=REPO+'home/pcb.css';document.head.appendChild(lk);
var PROD={"c2|olmo|45":[349194198,"vanitory-bernova-3-ancho-45-cm-olmo-blanco-negro-1arsj"],"c2|olmo|63":[349185592,"vanitory-bernova-3-ancho-63-cm-olmo-blanco-negro-1ekl9"],"c2|olmo|80":[349204059,"vanitory-bernova-3-ancho-80-cm-olmo-blanco-negro-1nkdq"],"c2|olmo|100":[349207624,"vanitory-bernova-3-ancho-45-63-80-100-cm-olmo-blanco-negro-copia-be1nv"],"c2|olmo|120":[349380362,"vanitory-bernova-3-ancho-120-cm-olmo-blanco-y-negro-14ptu"],"c2|blanco|45":[364379438,"vanitory-bernova-3-ancho-45-cm-color-blanco-brillante-1lbs0"],"c2|blanco|63":[369003757,"vanitory-bernova-3-ancho-63-cm-blanco-olmo-negro"],"c2|blanco|80":[369004995,"vanitory-bernova-3-ancho-80-cm-blanco-olmo-negro"],"c2|blanco|100":[369005085,"vanitory-bernova-3-ancho-100-cm-blanco-olmo-negro"],"c2|blanco|120":[369005166,"vanitory-bernova-3-ancho-120-cm-blanco-olmo-negro"],"c2|negro|45":[364380039,"vanitory-bernova-3-ancho-45-cm-color-negro-brillante-1n5k2"],"c2|negro|63":[369004891,"vanitory-bernova-3-ancho-63-cm-negro-olmo-blanco"],"c2|negro|80":[369005042,"vanitory-bernova-3-ancho-80-cm-negro-olmo-blanco"],"c2|negro|100":[369005125,"vanitory-bernova-3-ancho-100-cm-negro-olmo-blanco"],"c2|negro|120":[369005211,"vanitory-bernova-3-ancho-120-cm-negro-olmo-blanco"],"c1|olmo|63":[348527704,"vanitory-bernova-1-ancho-63-cm-olmo-blanco-negro-1h3yg"],"c1|olmo|80":[348531395,"vanitory-bernova-1-ancho-45-63-80-100-cm-olmo-blanco-negro-copia-1oxah"],"c1|blanco|63":[369256648,"vanitory-bernova-1-ancho-63-cm-blanco-olmo"],"c1|blanco|80":[369256835,"vanitory-bernova-1-ancho-80-cm-blanco-olmo"],"c1|blanco|100":[369257094,"vanitory-bernova-1-ancho-100-cm-blanco-olmo"],"duo|olmo|63":[348684063,"vanitory-bernova-2-ancho-65-80-100-cm-olmo-blanco-negro-copia-1ydl7"],"duo|olmo|80":[348685818,"vanitory-bernova-2-ancho-80-cm-olmo-blanco-negro-1q820"],"duo|olmo|100":[348688622,"vanitory-bernova-2-ancho-100-cm-olmo-blanco-negro-16dxt"],"duo|blanco|63":[368983264,"vanitory-bernova-2-ancho-65cm-blanco-olmo-negro"],"duo|blanco|80":[368983324,"vanitory-bernova-2-ancho-80-cm-blanco-olmo-negro"],"duo|blanco|100":[368983380,"vanitory-bernova-2-ancho-100-cm-blanco-olmo-negro"],"duo|negro|63":[368983280,"vanitory-bernova-2-ancho-65cm-negro-olmo-blanco"],"duo|negro|80":[368983353,"vanitory-bernova-2-ancho-80-cm-negro-olmo-blanco"],"duo|negro|100":[368983413,"vanitory-bernova-2-ancho-100-cm-negro-olmo-blanco"],"zen|olmo|80":[369010133,"vanitory-bernova-4-ancho-80-cm-olmo-blanco-negro"],"zen|blanco|80":[347295672,"bernova-4-de-80cm-pidhc"],"zen|negro|80":[369010204,"vanitory-bernova-4-ancho-80-cm-negro-olmo-blanco"],"pocket|olmo|50":[290919640,"vanitory-bernova-pocket-50-cm-de-ancho-color-olmo-blanco-negro"],"pocket|blanco|50":[369041578,"vanitory-bernova-pocket-ancho-50-cm-blanco-olmo-negro"],"pocket|negro|50":[369041606,"vanitory-bernova-pocket-ancho-50-cm-negro-olmo-blanco"],"bot|olmo|50":[363394427,"botiquin-espejo-led-50-cm-color-olmo"],"bot|blanco|50":[363394615,"botiquin-espejo-led-50-cm-color-blanco-brillante"],"bot|negro|50":[363394626,"botiquin-espejo-led-50-cm-color-negro-brillante"],"bot|olmo|61":[363394647,"botiquin-espejo-led-61-cm-color-olmo"],"bot|blanco|61":[363394664,"botiquin-espejo-led-61-cm-color-blanco-brillante"],"bot|negro|61":[363394681,"botiquin-espejo-led-61-cm-color-negro-brillante"],"bot|olmo|78":[363394746,"botiquin-espejo-led-78-cm-color-olmo"],"bot|blanco|78":[363394768,"botiquin-espejo-led-78-cm-color-blanco-brillante"],"bot|negro|78":[363394796,"botiquin-espejo-led-78-cm-color-negro-brillante"],"bot|olmo|100":[363394825,"botiquin-espejo-led-100-cm-color-olmo"],"bot|blanco|100":[363394853,"botiquin-espejo-led-100-cm-color-blanco-brillante"],"bot|negro|100":[363394874,"botiquin-espejo-led-100-cm-color-negro-brillante"],"bot|olmo|120":[363394941,"botiquin-espejo-led-120-cm-color-olmo"],"bot|blanco|120":[363394961,"botiquin-espejo-led-120-cm-color-blanco-brillante"],"bot|negro|120":[363394980,"botiquin-espejo-led-120-cm-color-negro-brillante"],"tolva|olmo|0":[363396844,"tolva-color-olmo"],"tolva|blanco|0":[369299313,"tolva-color-blanco-brillante"],"tolva|negro|0":[363396882,"tolva-color-negro-brillante"]};
/* Cat\u00e1logo para "Arm\u00e1 tu combo" (precios de lista de la tienda al 17/12; la tienda aplica 25% OFF y 15% m\u00e1s por transferencia) */
var B = (function(){
  const COLORES = {
    olmo:   {n:'Olmo Finland\u00e9s',  c:'Madera c\u00e1lida, la m\u00e1s elegida'},
    blanco: {n:'Blanco Laqueado', c:'Luminoso y f\u00e1cil de combinar'},
    negro:  {n:'Negro Laqueado',  c:'Elegante, con brillo profundo'}
  };
  // anchos agrupados como en la tienda
  const MEDIDAS = [
    {k:'45', n:'45 cm', d:'Toilette'},
    {k:'50', n:'50 cm', d:'27 cm de fondo'},
    {k:'63', n:'63 a 65 cm', d:'Ba\u00f1o chico'},
    {k:'80', n:'80 cm', d:'Ba\u00f1o mediano'},
    {k:'100',n:'100 cm', d:'Ba\u00f1o principal'},
    {k:'120',n:'120 cm', d:'Doble bacha'}
  ];
  // precios[color][medida] = [ancho real, precio de lista]
  const LINEAS = [
    {id:'c2', n:'Bernova 3 \u00b7 2 Cajones', d:'Dos cajones con gu\u00edas telesc\u00f3picas. El m\u00e1s vendido.', ag:false,
      img:{olmo:'c2-olmo-63',blanco:'c2-blanco-63',negro:'c2-negro-63'}, img120:{olmo:'c2-olmo-120'},
      p:{olmo:{45:[45,573000],63:[63,763700],80:[80,995000],100:[100,1286800],120:[120,1562500]},
         blanco:{45:[45,658900],63:[63,878400],80:[80,1144300],100:[100,1479700],120:[120,1796800]},
         negro:{45:[45,792100],63:[63,1056000],80:[80,1372900],100:[100,1772500],120:[120,2152400]}}},
    {id:'c1', n:'Bernova 1 \u00b7 1 Caj\u00f3n Grande', d:'Un caj\u00f3n grande para guardar todo a la vista.', ag:false,
      img:{olmo:'c1-olmo-63',blanco:'c1-blanco-63'},
      p:{olmo:{63:[63,636600],80:[80,829000]}, blanco:{63:[63,732100],80:[80,953500],100:[100,1233200]}}},
    {id:'duo', n:'Bernova 2 \u00b7 Bacha Alta', d:'Bacha alta y caj\u00f3n oculto 2 en 1.', ag:true,
      img:{olmo:'duo-olmo-80',blanco:'duo-blanco-80',negro:'duo-negro-80'},
      p:{olmo:{63:[65,1180400],80:[80,1470700],100:[100,1823000]},
         blanco:{63:[65,1357700],80:[80,1691400],100:[100,2096400]},
         negro:{63:[65,1626400],80:[80,2026300],100:[100,2511500]}}},
    {id:'zen', n:'Bernova Zen', d:'Tirador curvo con perfil cromo, dorado o negro.', ag:true, perfil:true,
      img:{olmo:'zen-olmo',blanco:'zen-blanco',negro:'zen-negro'},
      p:{olmo:{80:[80,1287500]}, blanco:{80:[80,1481300]}, negro:{80:[80,1700000]}}},
    {id:'pocket', n:'Bernova Pocket', d:'Solo 27 cm de fondo: entra donde no entra nada.', ag:true,
      img:{olmo:'pocket-olmo',blanco:'pocket-blanco',negro:'pocket-negro'},
      p:{olmo:{50:[50,572900]}, blanco:{50:[50,658800]}, negro:{50:[50,789300]}}}
  ];
  // botiqu\u00edn seg\u00fan medida del vanitory
  const BOT_ANCHO = {45:50, 50:50, 63:61, 80:78, 100:100, 120:120};
  const BOT = {50:{olmo:500600,blanco:575700,negro:689700}, 61:{olmo:625100,blanco:718800,negro:861000},
               78:{olmo:781200,blanco:898400,negro:1076300}, 100:{olmo:976600,blanco:1123100,negro:1345300},
               120:{olmo:1220700,blanco:1403800,negro:1681600}};
  const TOLVA = {olmo:347200, blanco:399400, negro:478400};
  const ORG_SUP = {olmo:277700, blanco:319400, negro:382600};
  const ORG_LAT = {olmo:578700, blanco:732100, negro:765300};

  const WEB = 0.75, TRANSF = 0.85;            // 25% OFF web y 15% m\u00e1s por transferencia (35% OFF total)
  const fmt = n => '$' + Math.round(n).toLocaleString('es-AR');
  function cuotas(totalWeb){ const n = totalWeb >= 1000000 ? 9 : 6; return {n, v: totalWeb / n}; }
  function img(k){ return IMG + k + '.jpg'; }
  function lineaImg(l, color, med){ return img((med==120 && l.img120 && l.img120[color]) || l.img[color]); }
  return {COLORES, MEDIDAS, LINEAS, BOT_ANCHO, BOT, TOLVA, ORG_SUP, ORG_LAT, WEB, TRANSF, fmt, cuotas, img, lineaImg};
})();

function url(k){var p=PROD[k];return p?'/productos/'+p[1]+'/':null;}
var pc={t:'v',color:'olmo',med:'todas'};
var MEDS=[['todas','Todas'],['45','45 cm'],['50','50 cm'],['63','63-65 cm'],['80','80 cm'],['100','100 cm'],['120','120 cm']];
var TIPO={45:'Toilette',50:'Toilette',63:'Ba\u00f1o chico',80:'Ba\u00f1o mediano',100:'Ba\u00f1o principal',120:'Doble bacha'};
var BOTW=[50,61,78,100,120];
root.innerHTML='<div class="pcb-wrap"><p class="pcb-eyebrow">Vanitorys y complementos</p><h2 class="pcb-title">Para cada ba\u00f1o de la casa.</h2>'+
 '<div class="pcb-tabs" role="tablist"><button type="button" data-t="v" aria-pressed="true">Vanitorys</button><button type="button" data-t="c" aria-pressed="false">Complementos</button></div>'+
 '<div class="pcb-fil"><div class="pcb-row" data-r="col"></div><div class="pcb-row" data-r="med"></div></div><div class="pcb-grid"></div></div>';
var $=function(s){return root.querySelector(s);};
function precio(p){return '<div class="pr"><span class="pw">'+B.fmt(p*B.WEB)+'</span><span class="ptr">'+B.fmt(p*B.WEB*B.TRANSF)+' con transferencia</span></div>';}
function pinta(){
 root.querySelectorAll('.pcb-tabs button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.t===pc.t);});
 $('[data-r=col]').innerHTML='<span class="lb">Color</span>'+Object.keys(B.COLORES).map(function(k){return '<button type="button" class="sw '+k+'" data-pcc="'+k+'" aria-pressed="'+(k===pc.color)+'"><i></i>'+B.COLORES[k].n.split(' ')[0]+'</button>';}).join('');
 var cards=[];
 if(pc.t==='v'){
  var okMed=function(m){return m==='todas'||B.LINEAS.some(function(l){return l.p[pc.color]&&l.p[pc.color][m];});};
  if(!okMed(pc.med))pc.med='todas';
  $('[data-r=med]').innerHTML='<span class="lb">Medida</span>'+MEDS.map(function(x){return '<button type="button" class="gl" data-pcm="'+x[0]+'" aria-pressed="'+(x[0]===pc.med)+'" '+(okMed(x[0])?'':'disabled')+'>'+x[1]+(x[0]!=='todas'?'<small>'+TIPO[x[0]]+'</small>':'')+'</button>';}).join('');
  cards=B.LINEAS.filter(function(l){return l.p[pc.color]&&(pc.med==='todas'||l.p[pc.color][pc.med]);}).map(function(l){
   var ms=Object.keys(l.p[pc.color]);var sel=pc.med!=='todas'?pc.med:ms[0];var wp=l.p[pc.color][sel];
   var u=url(l.id+'|'+pc.color+'|'+sel)||'/vanitorys/';
   return '<article class="pcb-card" data-l="'+l.id+'">'+(l.ag?'<span class="tag">Alta gama</span>':'')+'<a class="ph" href="'+u+'"><img src="'+B.lineaImg(l,pc.color,sel)+'" alt="Vanitory '+l.n+'" loading="lazy"></a><div class="tx"><h3>'+l.n+'</h3><p>'+l.d+'</p><div class="ws">'+ms.map(function(m){return '<button type="button" class="gl s" data-w="'+m+'" aria-pressed="'+(m===sel)+'">'+l.p[pc.color][m][0]+'</button>';}).join('')+'</div>'+precio(wp[1])+'<a href="'+u+'" class="ver">Ver vanitory '+wp[0]+' cm \u2192</a></div></article>';});
 }else{
  $('[data-r=med]').innerHTML='';
  var c=pc.color;
  cards=['<article class="pcb-card"><a class="ph" href="'+(url('bot|'+c+'|78')||'/botiquines/')+'"><img src="'+B.img('bot-'+c)+'" alt="Botiqu\u00edn con espejo y luz LED" loading="lazy"></a><div class="tx"><h3>Botiqu\u00edn con espejo y luz LED</h3><p>Puerta espejada, luz LED y estantes. Uno para cada ancho de vanitory.</p><div class="ws">'+BOTW.map(function(w){return '<button type="button" class="gl s" data-bw="'+w+'" aria-pressed="'+(w===78)+'">'+w+'</button>';}).join('')+'</div>'+precio(B.BOT[78][c])+'<a href="'+(url('bot|'+c+'|78')||'/botiquines/')+'" class="ver">Ver botiqu\u00edn 78 cm \u2192</a></div></article>',
   '<article class="pcb-card"><a class="ph" href="'+(url('tolva|'+c+'|0')||'/organizadores/')+'"><img src="'+B.img('tolva-'+c)+'" alt="Tolva colgante" loading="lazy"></a><div class="tx"><h3>Tolva colgante</h3><p>Columna con puerta y estantes para toallas y frascos.</p>'+precio(B.TOLVA[c])+'<a href="'+(url('tolva|'+c+'|0')||'/organizadores/')+'" class="ver">Ver tolva \u2192</a></div></article>'];
 }
 var g=$('.pcb-grid');g.classList.remove('in');g.innerHTML=cards.join('');void g.offsetWidth;g.classList.add('in');
}
root.addEventListener('click',function(e){
 var t=e.target;
 var tb=t.closest('.pcb-tabs button');if(tb){pc.t=tb.dataset.t;pinta();return;}
 var pcc=t.closest('[data-pcc]');if(pcc){pc.color=pcc.dataset.pcc;pinta();return;}
 var pcm=t.closest('[data-pcm]');if(pcm&&!pcm.disabled){pc.med=pcm.dataset.pcm;pinta();return;}
 var w=t.closest('[data-w]');if(w){var card=w.closest('.pcb-card');var l=B.LINEAS.find(function(x){return x.id===card.dataset.l;});var wp=l.p[pc.color][w.dataset.w];var u=url(l.id+'|'+pc.color+'|'+w.dataset.w)||'/vanitorys/';
  card.querySelectorAll('[data-w]').forEach(function(b){b.setAttribute('aria-pressed',b===w);});
  card.querySelector('img').src=B.lineaImg(l,pc.color,w.dataset.w);card.querySelector('.pw').textContent=B.fmt(wp[1]*B.WEB);card.querySelector('.ptr').textContent=B.fmt(wp[1]*B.WEB*B.TRANSF)+' con transferencia';
  var v=card.querySelector('.ver');v.textContent='Ver vanitory '+wp[0]+' cm \u2192';v.href=u;card.querySelector('.ph').href=u;return;}
 var bw=t.closest('[data-bw]');if(bw){var cd=bw.closest('.pcb-card'),pr=B.BOT[bw.dataset.bw][pc.color],ub=url('bot|'+pc.color+'|'+bw.dataset.bw)||'/botiquines/';
  cd.querySelectorAll('[data-bw]').forEach(function(b){b.setAttribute('aria-pressed',b===bw);});cd.querySelector('.pw').textContent=B.fmt(pr*B.WEB);cd.querySelector('.ptr').textContent=B.fmt(pr*B.WEB*B.TRANSF)+' con transferencia';
  var vb=cd.querySelector('.ver');vb.textContent='Ver botiqu\u00edn '+bw.dataset.bw+' cm \u2192';vb.href=ub;cd.querySelector('.ph').href=ub;return;}
});
/* Precios en vivo: los copia cada hora la funcion precios-sync de Supabase desde las fichas de la tienda (tabla public.precios). */
function bnvPrecios(B,listo){
 var URL='https://hotrrpamxncjqvrmiybr.supabase.co/rest/v1/precios?select=clave,precio,precio_transf,precio_lista,ok&precio=not.is.null',KEY='sb_publishable_7fsR0heUY67JI2lDzJdsRg_u1Afnbbk',hecho=false;
 function fin(){if(!hecho){hecho=true;listo();}}
 var to=setTimeout(fin,6000);
 function aplica(rows){
  var M={},rw=[],rt=[];rows.forEach(function(r){var p=+r.precio;if(!p)return;M[r.clave]=r;if(+r.precio_lista)rw.push(p/ +r.precio_lista);if(+r.precio_transf)rt.push(+r.precio_transf/p);});
  function med(a,d){if(!a.length)return d;a=a.slice().sort(function(x,y){return x-y;});return a[Math.floor(a.length/2)];}
  B.WEB=Math.round(med(rw,B.WEB)*10000)/10000;B.TRANSF=Math.round(med(rt,B.TRANSF)*10000)/10000;
  function lis(k){var r=M[k];return r?(+r.precio)/B.WEB:null;}
  B.LINEAS.forEach(function(l){Object.keys(l.p).forEach(function(c){Object.keys(l.p[c]).forEach(function(m){var v=lis(l.id+'|'+c+'|'+m);if(v)l.p[c][m][1]=v;});});});
  Object.keys(B.BOT).forEach(function(w){Object.keys(B.BOT[w]).forEach(function(c){var v=lis('bot|'+c+'|'+w);if(v)B.BOT[w][c]=v;});});
  Object.keys(B.TOLVA).forEach(function(c){var v=lis('tolva|'+c+'|0');if(v)B.TOLVA[c]=v;});
  B.VIVO=true;
 }
 try{var c=JSON.parse(sessionStorage.getItem('bnvPrecios')||'null');if(c&&Date.now()-c.t<15*60*1000){aplica(c.r);clearTimeout(to);fin();return;}}catch(_){}
 fetch(URL,{headers:{apikey:KEY,Authorization:'Bearer '+KEY}}).then(function(r){return r.json();}).then(function(rows){if(Array.isArray(rows)&&rows.length){aplica(rows);try{sessionStorage.setItem('bnvPrecios',JSON.stringify({t:Date.now(),r:rows}));}catch(_){}}}).catch(function(e){console.warn('[bnv precios]',e);}).then(function(){clearTimeout(to);fin();});
}
bnvPrecios(B,pinta);
})();
