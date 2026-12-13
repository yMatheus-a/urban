/* Urban Lux Club BCN — catálogo, filtros, buscador, carrito y WhatsApp */
(function(){
'use strict';
var WA='34649581055';
var CAT_LABEL={bambas:'Bambas',chaquetas:'Chaquetas',bolsos:'Bolsos y bandoleras',sudaderas:'Sudaderas y jerseys',sandalias:'Sandalias',relojes:'Relojes',complementos:'Complementos e invierno'};
var CAT_SHORT={bambas:'Bambas',chaquetas:'Chaquetas',bolsos:'Bolsos',sudaderas:'Sudaderas',sandalias:'Sandalias',relojes:'Relojes',complementos:'Complementos'};
var CAT_ORDER={hombre:['chaquetas','bambas','sudaderas','bolsos','sandalias','relojes','complementos'],
mujer:['bolsos','bambas','sandalias','chaquetas','sudaderas','relojes','complementos']};
var FEAT={hombre:['Moncler Chaqueta Negra','Canada Goose Chaqueta Langford Negra con Pelo','Louis Vuitton Chaqueta Monogram Negra','Moncler Chaqueta Maya Negra con Capucha','Stone Island Sudadera Media Cremallera Negra','Chrome Hearts Sudadera Negra','Louis Vuitton Bambas Trainer Blancas','Dior Bambas B30 Negras Suela Gruesa','Air Jordan 4 Bred','Numeris Atelier Acrylic Black','Maison Mihara Yasuhiro Hank Negra','New Balance 9060 Gris','Yeezy 350 V2 Zebra','Prada Bandolera Negra','Rolex Reloj Negro','Adidas Samba Blanca'],
mujer:['Coach Rowan Rosa Lazo','Gucci Ophidia Tote Beige','Louis Vuitton Neverfull Monogram','Telfar Shopping Rosa','Zadig Rock Rojo','Coach Tabby Negro','Miu Miu Bolso Negro','Chanel Bolso Acolchado Beige con Cadena','Hermès Sandalias Negras','Coach Tacón Signature Beige','Numeris Atelier Pink Denim','Adidas Gazelle Bold Crema','New Balance 9060 Gris','Dior Collar CD Cadena Dorada','Cartier Reloj Santos Rosa Blanco','Louis Vuitton Sandalias Negras']};
var SYN={bambas:'zapatillas tenis sneakers calzado shoes trainers bambas botas',
chaquetas:'chaqueta abrigo campera parka plumas plumifero jacket',
bolsos:'bolso bolsa cartera bandolera mochila tote bag',
sudaderas:'sudadera hoodie jersey sweater',
sandalias:'sandalias chanclas slides',
relojes:'reloj watch',
complementos:'complemento gorra gorro bufanda guantes tarjetero charm collar'};
var TILE_IMG={chaquetas:'assets/img-d2370c5220dbc896.jpg',bambas:'assets/img-ef197bbfb471c462.jpg',sudaderas:'assets/img-e6ac0c0a98d406c1.jpg',bolsos:'assets/img-5431153fb298630f.jpg',sandalias:'assets/img-a16b5fc500d94d28.jpg',relojes:'assets/img-22e3c89d95f38533.jpg',complementos:'assets/img-508ceb9105db8316.jpg'};
var HERO={hombre:['assets/img-d2370c5220dbc896.jpg','Chaqueta larga negra brillante con fondo negro'],
mujer:['assets/img-83babe887d81bb8a.jpg','Bolso negro acolchado con fondo negro']};
var G_LABEL={hombre:'Hombre',mujer:'Mujer',nino:'Niño'};
var COLORS=[
{k:'negro',l:'Negro',c:'#111',w:['negro','negra','negros','negras']},
{k:'blanco',l:'Blanco',c:'#f3f1ea',w:['blanco','blanca','blancos','blancas']},
{k:'gris',l:'Gris',c:'#8b8b8b',w:['gris','grises']},
{k:'beige',l:'Beige',c:'#d8c29c',w:['beige','crema','camel','caramelo']},
{k:'marron',l:'Marrón',c:'#6e4529',w:['marron','marrones']},
{k:'azul',l:'Azul',c:'#2c4374',w:['azul','azules','marino','denim']},
{k:'verde',l:'Verde',c:'#40603f',w:['verde','verdes','oliva','menta']},
{k:'rojo',l:'Rojo',c:'#9d1f2c',w:['rojo','roja','burdeos','infrarrojo']},
{k:'rosa',l:'Rosa',c:'#e4a7b7',w:['rosa']},
{k:'morado',l:'Morado',c:'#5c3b7c',w:['morado','lila']},
{k:'naranja',l:'Naranja',c:'#d9772c',w:['naranja']},
{k:'dorado',l:'Dorado',c:'linear-gradient(135deg,#f0d896,#b8893a)',w:['dorado','dorada']},
{k:'plateado',l:'Plateado',c:'linear-gradient(135deg,#f4f4f4,#9a9a9a)',w:['plateado','plateada']}];
var COLOR_BY={};COLORS.forEach(function(c){COLOR_BY[c.k]=c;});

function $(id){return document.getElementById(id);}
function el(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e;}
function icon(n){return '<svg class="ic" aria-hidden="true"><use href="#i-'+n+'"/></svg>';}
function norm(s){return (s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');}
function plural(n,one,many){return n+' '+(n===1?one:many);}
function cap1(s){return s?s.charAt(0).toUpperCase()+s.slice(1):s;}
function waLink(msg){return 'https://wa.me/'+WA+'?text='+encodeURIComponent(msg);}

var pool=$('pool'),grid=$('grid'),input=$('searchCatalog'),clearBtn=$('clearSearch'),suggest=$('suggest'),
home=$('home'),catalogo=$('catalogo'),hdr=$('hdr');

/* ---------- Productos ---------- */
var ALL=[].slice.call(pool.querySelectorAll('.item'));
var byName={},BRAND_ALL={};
function colorDot(f){
var s=el('span');
var d=el('i','dot');
d.style.background=f._colors.length?COLOR_BY[f._colors[0]].c:'linear-gradient(135deg,#c9a45c,#555)';
s.appendChild(d);s.appendChild(document.createTextNode(f._color?cap1(f._color):'Varios colores'));
return s;}
ALL.forEach(function(f,i){
var btn=f.querySelector('.add-cart'),name=btn.getAttribute('data-add');
f._i=i;f._name=name;f._brand=f.getAttribute('data-brand');f._cat=f.getAttribute('data-cat');
f._g=f.getAttribute('data-gender');f._color=f.getAttribute('data-color')||'';
var cw=norm(f._color).split(/[^a-z]+/);
f._colors=COLORS.filter(function(c){return c.w.some(function(w){return cw.indexOf(w)>-1;});}).map(function(c){return c.k;});
byName[name]=f;BRAND_ALL[f._brand]=(BRAND_ALL[f._brand]||0)+1;
var extra='';
if(f._brand==='Louis Vuitton')extra=' lv';
if(f._brand==='New Balance')extra=' nb';
if(f._brand==='Jordan')extra=' aj air jordan nike';
var sub=f.querySelector('.sub');
f._index=norm(name+' '+f._brand+' '+CAT_LABEL[f._cat]+' '+f._cat+' '+f._g+' '+(sub?sub.textContent:'')+' '+f._color+' '+(f.getAttribute('data-search')||'')+' '+(SYN[f._cat]||'')+extra);
f._words=f._index.split(/[^a-z0-9]+/).filter(Boolean);
/* tarjeta */
f.classList.add('pcard');
var img=f.querySelector('img'),ph=el('div','ph');
f.insertBefore(ph,img);ph.appendChild(img);
img.setAttribute('aria-label','Ver '+name);
var cap=f.querySelector('figcaption');
cap.insertBefore(el('span','brand',f._brand),cap.firstChild);
var meta=f.querySelector('.meta');
if(meta){meta.innerHTML='';meta.appendChild(colorDot(f));}
f.appendChild(btn);
btn.innerHTML=icon('bag')+'<span class="sr-only">Añadir al carrito</span>';
btn.setAttribute('aria-label','Añadir al carrito: '+name);btn.title='Añadir al carrito';
btn.addEventListener('click',function(){addToCart(name,btn);});
ph.addEventListener('click',function(){openProduct(f);});
img.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();openProduct(f);}});
cap.querySelector('.name').addEventListener('click',function(){openProduct(f);});
});
var BRAND_NAMES=Object.keys(BRAND_ALL);

/* ---------- Estado ---------- */
var S={view:'home',g:'hombre',cat:null,brands:[],colors:[],q:'',sort:'feat'};
var PAGE=24,limit=PAGE;
function inGender(f,g){return g==='todo'||f._g===g||f._g==='ambos';}
function navG(){return S.g==='nino'?'hombre':S.g;}
function countIn(g,pred){var n=0;ALL.forEach(function(f){if(inGender(f,g)&&(!pred||pred(f)))n++;});return n;}
function brandCounts(g){var c={};ALL.forEach(function(f){if(inGender(f,g))c[f._brand]=(c[f._brand]||0)+1;});return c;}

function searchList(q){
var toks=norm(q.trim()).split(/\s+/).filter(Boolean);
if(!toks.length)return [];
var nq=norm(q.trim()),scored=[];
ALL.forEach(function(f){
var score=0,ok=true;
toks.forEach(function(t){
var best=0;
f._words.forEach(function(w){
if(w===t)best=Math.max(best,4);
else if(w.indexOf(t)===0)best=Math.max(best,3);
else if(t.length>2&&w.indexOf(t)>-1)best=Math.max(best,1);});
if(!best)ok=false;else score+=best;});
if(ok){
if(norm(f._name).indexOf(nq)>-1)score+=6;
if(norm(f._brand).indexOf(nq)===0)score+=4;
if(S.g!=='nino'&&inGender(f,S.g))score+=2;
scored.push({f:f,s:score});}});
scored.sort(function(a,b){return b.s-a.s||a.f._i-b.f._i;});
return scored.map(function(x){return x.f;});}

function baseList(skip){
var q=S.q.trim(),list;
if(q)list=searchList(q);
else if(S.g==='nino')return [];
else list=ALL.filter(function(f){return inGender(f,S.g);});
return list.filter(function(f){
if(skip!=='cat'&&S.cat&&f._cat!==S.cat)return false;
if(skip!=='brand'&&S.brands.length&&S.brands.indexOf(f._brand)<0)return false;
if(skip!=='color'&&S.colors.length&&!S.colors.some(function(c){return f._colors.indexOf(c)>-1;}))return false;
return true;});}
function sortList(list){
var g=navG();
if(S.sort==='brand')return list.slice().sort(function(a,b){return a._brand.localeCompare(b._brand,'es')||a._name.localeCompare(b._name,'es');});
if(S.sort==='name')return list.slice().sort(function(a,b){return a._name.localeCompare(b._name,'es');});
if(S.q.trim())return list;
return featSort(list,g);}
function featSort(list,g){
var feat=FEAT[g],order=CAT_ORDER[g];
return list.slice().sort(function(a,b){
var fa=feat.indexOf(a._name),fb=feat.indexOf(b._name);
fa=fa<0?999:fa;fb=fb<0?999:fb;
if(fa!==fb)return fa-fb;
var ca=order.indexOf(a._cat),cb=order.indexOf(b._cat);
if(ca!==cb)return ca-cb;
if(a._cat==='chaquetas'){var an=/negr/i.test(a._name)?0:1,bn=/negr/i.test(b._name)?0:1;if(an!==bn)return an-bn;}
return a._i-b._i;});}

/* ---------- Dirección (para compartir y para el botón atrás) ---------- */
if('scrollRestoration' in history)history.scrollRestoration='manual';
function hashFor(){
if(S.view!=='catalog')return '';
var p=['g='+S.g];
if(S.cat)p.push('cat='+S.cat);
if(S.brands.length)p.push('b='+S.brands.map(encodeURIComponent).join(','));
if(S.colors.length)p.push('col='+S.colors.join(','));
if(S.q.trim())p.push('q='+encodeURIComponent(S.q.trim()));
if(S.sort!=='feat')p.push('s='+S.sort);
return '#catalogo?'+p.join('&');}
function writeURL(push){
var url=hashFor()||(location.pathname+location.search);
try{if(push)history.pushState({v:1},'',url);else history.replaceState({v:1},'',url);}catch(e){}}
function readURL(){
var h=location.hash;
if(h.indexOf('#catalogo')!==0){S.view='home';return;}
var P={};
(h.split('?')[1]||'').split('&').forEach(function(kv){if(!kv)return;var i=kv.indexOf('=');if(i>0)P[kv.slice(0,i)]=kv.slice(i+1);});
S.view='catalog';
S.g=G_LABEL[P.g]?P.g:'hombre';
S.cat=CAT_LABEL[P.cat]?P.cat:null;
S.brands=P.b?P.b.split(',').map(function(b){try{return decodeURIComponent(b);}catch(e){return b;}}).filter(function(b){return BRAND_ALL[b];}):[];
S.colors=P.col?P.col.split(',').filter(function(c){return COLOR_BY[c];}):[];
try{S.q=P.q?decodeURIComponent(P.q):'';}catch(e){S.q='';}
S.sort=(P.s==='brand'||P.s==='name')?P.s:'feat';
input.value=S.q;clearBtn.hidden=!input.value;}

/* ---------- Vistas ---------- */
function showView(){home.hidden=S.view!=='home';catalogo.hidden=S.view!=='catalog';
var hw=document.querySelector('.hero-thumbs-wrap');if(hw)hw.hidden=S.view!=='home';
var qn=document.querySelector('.quicknav');if(qn)qn.hidden=S.view==='home';
if(HS.g)heroPlay();}
function renderAll(){renderNav();if(S.view==='home')renderHome();else renderCatalog();}
function go(push){S.view='catalog';limit=PAGE;writeURL(push);showView();renderAll();window.scrollTo(0,0);}
function goHome(){S.view='home';if(S.g==='nino')S.g='hombre';S.q='';input.value='';clearBtn.hidden=true;
S.cat=null;S.brands=[];S.colors=[];writeURL(true);showView();renderAll();window.scrollTo(0,0);}
function resetFilters(){S.cat=null;S.brands=[];S.colors=[];}
function clearQuery(){S.q='';input.value='';clearBtn.hidden=true;}
function openGender(g){S.g=g;resetFilters();clearQuery();go(true);}
function openCat(cat){if(S.g==='nino')S.g='hombre';resetFilters();clearQuery();S.cat=cat;go(true);}
function openBrand(b){
if(S.g==='nino'||!countIn(S.g,function(f){return f._brand===b;}))
S.g=countIn('hombre',function(f){return f._brand===b;})?'hombre':'mujer';
resetFilters();clearQuery();S.brands=[b];go(true);}
function update(){limit=PAGE;writeURL(false);renderNav();renderCatalog();}
function setGender(g){
S.g=g;S.brands=[];S.colors=[];
if(g==='nino')S.cat=null;
else if(S.cat&&!countIn(g,function(f){return f._cat===S.cat;}))S.cat=null;
if(S.view==='catalog'||g==='nino'){clearQuery();go(true);}
else renderAll();}

/* Cabecera: secciones + categorías con iconos */
function renderNav(){
document.querySelectorAll('[data-gender-btn]').forEach(function(b){
var on=b.getAttribute('data-gender-btn')===S.g;
b.classList.toggle('is-active',on);b.setAttribute('aria-selected',on?'true':'false');});
var bar=$('catBar');bar.innerHTML='';bar.hidden=S.g==='nino';
var g=navG(),inCat=S.view==='catalog'&&!S.q.trim();
function chip(key,label,n,ic,on,fn){
var b=el('button','cchip'+(on?' is-active':''));b.type='button';
b.innerHTML='<span class="cchip-ic">'+icon(ic)+'</span>';
b.appendChild(el('span','cchip-name',label));b.appendChild(el('span','cchip-count',String(n)));
b.setAttribute('aria-label',label+', '+plural(n,'modelo','modelos'));
if(on)b.setAttribute('aria-current','true');
b.addEventListener('click',fn);bar.appendChild(b);}
chip(null,'Todo',countIn(g),'todo',inCat&&!S.cat,function(){openGender(g);});
CAT_ORDER[g].forEach(function(cat){
chip(cat,CAT_SHORT[cat],countIn(g,function(f){return f._cat===cat;}),cat,inCat&&S.cat===cat,function(){openCat(cat);});});
renderMenu();}

/* Inicio */
function renderHome(){
var g=navG();
$('heroMeta').textContent=ALL.length+' piezas — '+BRAND_NAMES.length+' marcas — Pedido por WhatsApp';
if(HS.g!==g)heroBuild(g);else heroPlay();
var ig=$('iconGrid');ig.innerHTML='';
function icard(label,n,ic,fn){
var b=el('button','icard');b.type='button';
b.innerHTML=icon(ic);b.appendChild(el('strong',null,label));b.appendChild(el('span',null,plural(n,'modelo','modelos')));
b.insertAdjacentHTML('beforeend',icon('arrow').replace('class="ic"','class="ic go"'));
b.addEventListener('click',fn);ig.appendChild(b);}
CAT_ORDER[g].forEach(function(cat){icard(CAT_SHORT[cat],countIn(g,function(f){return f._cat===cat;}),cat,function(){openCat(cat);});});
icard('Ver todo',countIn(g),'todo',function(){openGender(g);});
var fr=$('featRail');fr.innerHTML='';
FEAT[g].forEach(function(n){if(byName[n])fr.appendChild(miniCard(byName[n]));});
fr.scrollLeft=0;
var bn=$('banners');bn.innerHTML='';
CAT_ORDER[g].forEach(function(cat){
var b=el('button','banner');b.type='button';
var im=el('img');im.src=TILE_IMG[cat];im.alt='';im.loading='lazy';im.width=900;im.height=1125;
var c=el('span','banner-cap');
c.appendChild(el('span','mono','// '+plural(countIn(g,function(f){return f._cat===cat;}),'modelo','modelos')));
c.appendChild(el('strong',null,CAT_SHORT[cat]));
var go2=el('span','b-go');go2.innerHTML='Ver '+CAT_SHORT[cat].toLowerCase()+' '+icon('arrow');c.appendChild(go2);
b.appendChild(im);b.appendChild(c);b.setAttribute('aria-label','Ver '+CAT_LABEL[cat]);
b.addEventListener('click',function(){openCat(cat);});bn.appendChild(b);});
bn.scrollLeft=0;
var counts=brandCounts(g),brands=Object.keys(counts).sort(function(a,b){return counts[b]-counts[a]||a.localeCompare(b);});
$('brandTotal').textContent=brands.length;
var bg=$('brandGrid');bg.innerHTML='';
brands.slice(0,12).forEach(function(b){
var c=el('button','bcell');c.type='button';
c.appendChild(el('strong',null,b));c.appendChild(el('span',null,plural(counts[b],'modelo','modelos')));
c.addEventListener('click',function(){openBrand(b);});bg.appendChild(c);});
document.querySelectorAll('[data-gender-count]').forEach(function(e){
e.textContent=plural(countIn(e.getAttribute('data-gender-count')),'modelo','modelos');});}

/* Catálogo */
function renderCatalog(){
var q=S.q.trim(),nino=S.g==='nino'&&!q;
var list=sortList(baseList()),shown=list.slice(0,limit);
ALL.forEach(function(f){if(f.parentNode!==pool)pool.appendChild(f);});
var frag=document.createDocumentFragment();
shown.forEach(function(f){frag.appendChild(f);});
grid.appendChild(frag);
var crumb,title;
if(q){crumb='// Búsqueda';title='«'+q+'»';}
else if(nino){crumb='// Catálogo';title='Niño';}
else{
var parts=['// '+G_LABEL[S.g]];
if(S.cat){parts.push(CAT_SHORT[S.cat]);title=CAT_LABEL[S.cat];if(S.brands.length===1)parts.push(S.brands[0]);}
else if(S.brands.length===1){parts.push('Marcas');title=S.brands[0];}
else title=G_LABEL[S.g];
crumb=parts.join(' / ');}
$('crumb').textContent=crumb;$('gridTitle').textContent=title;
$('gridSub').textContent=nino?'Modelos por WhatsApp':plural(list.length,q?'resultado':'modelo',q?'resultados':'modelos');
$('ninoEmpty').hidden=!nino;
$('toolbar').hidden=nino;
$('filters').hidden=nino;
$('noResults').hidden=nino||list.length>0;
var mw=$('moreWrap');
if(nino||limit>=list.length){mw.hidden=true;}
else{mw.hidden=false;
$('moreInfo').textContent='Has visto '+shown.length+' de '+list.length;
$('moreBar').style.transform='scaleX('+(shown.length/list.length).toFixed(3)+')';
$('moreBtn').textContent='Ver '+Math.min(PAGE,list.length-shown.length)+' más';}
$('sortSel').value=S.sort;
renderPills();renderFilters(list.length);}

function renderPills(){
var box=$('pills');box.innerHTML='';
function pill(label,fn,dot){
var b=el('button','pill');b.type='button';
if(dot){var d=el('i','dot');d.style.background=dot;b.appendChild(d);}
b.appendChild(document.createTextNode(label));b.insertAdjacentHTML('beforeend',icon('close'));
b.setAttribute('aria-label','Quitar filtro '+label);
b.addEventListener('click',fn);box.appendChild(b);}
if(S.q.trim())pill('«'+S.q.trim()+'»',function(){clearQuery();update();});
if(S.cat)pill(CAT_SHORT[S.cat],function(){S.cat=null;update();});
S.brands.forEach(function(b){pill(b,function(){S.brands=S.brands.filter(function(x){return x!==b;});update();});});
S.colors.forEach(function(c){pill(COLOR_BY[c].l,function(){S.colors=S.colors.filter(function(x){return x!==c;});update();},COLOR_BY[c].c);});
var n=(S.cat?1:0)+S.brands.length+S.colors.length;
if(n+(S.q.trim()?1:0)>1){var cl=el('button','pill-clear','Borrar todo');cl.type='button';
cl.addEventListener('click',function(){resetFilters();clearQuery();update();});box.appendChild(cl);}
var badge=$('filterCount');badge.hidden=!n;badge.textContent=n;}

function renderFilters(total){
var q=S.q.trim();
var seg=$('fGender');seg.innerHTML='';seg.parentNode.hidden=!!q;
['hombre','mujer','nino'].forEach(function(g){
var b=el('button',g===S.g?'is-active':null,G_LABEL[g]);b.type='button';b.setAttribute('aria-pressed',g===S.g?'true':'false');
b.addEventListener('click',function(){setGender(g);});seg.appendChild(b);});
/* categorías */
var cl=baseList('cat'),cc={};cl.forEach(function(f){cc[f._cat]=(cc[f._cat]||0)+1;});
var fc=$('fCats');fc.innerHTML='';
function catOpt(key,label,n,ic){
var on=S.cat===key;
var b=el('button','f-opt cat-opt'+(on?' is-on':''));b.type='button';b.setAttribute('aria-pressed',on?'true':'false');
b.innerHTML=icon(ic);b.appendChild(el('span',null,label));b.appendChild(el('span','f-n',String(n)));
b.addEventListener('click',function(){S.cat=key;update();});fc.appendChild(b);}
catOpt(null,'Todo',cl.length,'todo');
CAT_ORDER[navG()].forEach(function(cat){if(cc[cat]||S.cat===cat)catOpt(cat,CAT_SHORT[cat],cc[cat]||0,cat);});
/* marcas */
var bl=baseList('brand'),bc={};bl.forEach(function(f){bc[f._brand]=(bc[f._brand]||0)+1;});
var fq=norm($('fBrandSearch').value.trim());
var names=Object.keys(bc);S.brands.forEach(function(b){if(names.indexOf(b)<0)names.push(b);});
names=names.filter(function(b){return !fq||norm(b).indexOf(fq)>-1;});
names.sort(function(a,b){var sa=S.brands.indexOf(a)>-1?0:1,sb=S.brands.indexOf(b)>-1?0:1;return sa-sb||(bc[b]||0)-(bc[a]||0)||a.localeCompare(b);});
var fb=$('fBrands');fb.innerHTML='';
names.forEach(function(b){
var on=S.brands.indexOf(b)>-1;
var o=el('button','f-opt'+(on?' is-on':''));o.type='button';o.setAttribute('aria-pressed',on?'true':'false');
o.innerHTML='<span class="box">'+icon('check')+'</span>';o.appendChild(el('span',null,b));o.appendChild(el('span','f-n',String(bc[b]||0)));
o.addEventListener('click',function(){
if(on)S.brands=S.brands.filter(function(x){return x!==b;});else S.brands.push(b);update();});
fb.appendChild(o);});
if(!names.length)fb.appendChild(el('p','f-n','Ninguna marca con ese nombre.'));
/* colores */
var col=baseList('color'),ccount={};col.forEach(function(f){f._colors.forEach(function(c){ccount[c]=(ccount[c]||0)+1;});});
var fcl=$('fColors');fcl.innerHTML='';
COLORS.forEach(function(c){
var on=S.colors.indexOf(c.k)>-1;
if(!ccount[c.k]&&!on)return;
var b=el('button','sw'+(on?' is-on':''));b.type='button';b.setAttribute('aria-pressed',on?'true':'false');
b.setAttribute('aria-label',c.l+', '+plural(ccount[c.k]||0,'modelo','modelos'));
var i=el('i');i.style.background=c.c;b.appendChild(i);b.appendChild(el('span',null,c.l));
b.addEventListener('click',function(){
if(on)S.colors=S.colors.filter(function(x){return x!==c.k;});else S.colors.push(c.k);update();});
fcl.appendChild(b);});
$('filterApply').textContent='Ver '+plural(total,'modelo','modelos');}

/* Tarjeta pequeña (carruseles) */
function miniCard(f){
var fig=el('figure','pcard mini');
var ph=el('div','ph');
var img=el('img');img.width=900;img.height=1125;img.loading='lazy';img.decoding='async';
img.src=f.querySelector('img').getAttribute('src');img.alt=f._name;
img.tabIndex=0;img.setAttribute('role','button');img.setAttribute('aria-label','Ver '+f._name);
img.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();openProduct(f);}});
ph.appendChild(img);ph.addEventListener('click',function(){openProduct(f);});
var cap=el('figcaption');
cap.appendChild(el('span','brand',f._brand));
var nm=el('span','name',f._name);nm.addEventListener('click',function(){openProduct(f);});cap.appendChild(nm);
var meta=el('span','meta');meta.appendChild(colorDot(f));cap.appendChild(meta);
var q=el('button','quick');q.type='button';q.innerHTML=icon('bag');
q.setAttribute('aria-label','Añadir al carrito: '+f._name);q.title='Añadir al carrito';
q.addEventListener('click',function(){addToCart(f._name,q);});
fig.appendChild(ph);fig.appendChild(cap);fig.appendChild(q);
return fig;}

/* ---------- Escaparate interactivo (inicio) ---------- */
var HERO_MS=4500,HERO_PER_CAT=4;
var HS={g:null,list:[],total:0,i:0,front:0,t:null,hold:null,token:0,hover:false};
var heroEl=$('hero'),stage=$('heroStage'),heroImgs=[$('heroImg'),$('heroImg2')],
heroTimer=$('heroTimer'),thumbs=$('heroThumbs'),heroAmb=$('heroAmb'),heroInfo=$('heroInfo');
var reduceMotion=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
document.documentElement.style.setProperty('--hero-dur',HERO_MS/1000+'s');
function srcOf(f){return f.querySelector('img').getAttribute('src');}
function pad2(n){return ('0'+n).slice(-2);}
/* Selección variada: unas pocas piezas de cada categoría (marcas distintas primero), intercaladas */
function heroPick(g){
var all=featSort(ALL.filter(function(f){return inGender(f,g);}),g);
var groups=CAT_ORDER[g].map(function(cat){
var items=all.filter(function(f){return f._cat===cat;}),out=[],seen={};
items.forEach(function(f){if(out.length<HERO_PER_CAT&&!seen[f._brand]){seen[f._brand]=1;out.push(f);}});
items.forEach(function(f){if(out.length<HERO_PER_CAT&&out.indexOf(f)<0)out.push(f);});
return out;}).filter(function(x){return x.length;});
var mix=[];
for(var r=0;r<HERO_PER_CAT;r++)groups.forEach(function(gr){if(gr[r])mix.push(gr[r]);});
return {list:mix,total:all.length};}
function heroBuild(g){
var pick=heroPick(g);HS.g=g;HS.list=pick.list;HS.total=pick.total;HS.i=0;
$('thumbsLabel').textContent='// Selección · '+G_LABEL[g];
thumbs.innerHTML='';
var frag=document.createDocumentFragment();
HS.list.forEach(function(f,i){
var b=el('button','hthumb');b.type='button';b.setAttribute('aria-label',f._name);b.title=f._name;
var im=el('img');im.src=srcOf(f);im.alt='';im.loading='lazy';im.decoding='async';im.width=900;im.height=1125;
b.appendChild(im);
b.addEventListener('click',function(){if(i===HS.i)openProduct(f,HS.list);else{heroShow(i,false,i>HS.i?1:-1);heroHold();}});
frag.appendChild(b);});
var all=el('button','hthumb hthumb-all');all.type='button';
all.innerHTML='<span>Ver las '+HS.total+'</span>'+icon('arrow');
all.setAttribute('aria-label','Ver las '+HS.total+' piezas de '+G_LABEL[g]);
all.addEventListener('click',function(){openGender(g);});
frag.appendChild(all);
thumbs.appendChild(frag);thumbs.scrollLeft=0;
heroShow(0,true);}
function heroShow(i,instant,dir){
var n=HS.list.length;if(!n)return;
dir=dir||1;HS.i=(i%n+n)%n;var f=HS.list[HS.i],src=srcOf(f),tok=++HS.token;
var cur=heroImgs[HS.front],nxt=heroImgs[1-HS.front];
stage.style.setProperty('--dir',dir);
function swap(){if(tok!==HS.token)return;
nxt.style.transition='none';nxt.classList.remove('is-out');void nxt.offsetWidth;nxt.style.transition='';
nxt.classList.add('is-on');cur.classList.remove('is-on');cur.classList.add('is-out');
nxt.removeAttribute('aria-hidden');cur.setAttribute('aria-hidden','true');HS.front=1-HS.front;}
if(instant){cur.src=src;cur.alt=f._name;cur.classList.remove('is-out');cur.classList.add('is-on');cur.removeAttribute('aria-hidden');
nxt.classList.remove('is-on');nxt.setAttribute('aria-hidden','true');heroAmb.src=src;}
else{nxt.alt=f._name;nxt.src=src;
if(nxt.decode)nxt.decode().then(swap,swap);else if(nxt.complete)swap();else nxt.onload=swap;
heroAmb.classList.add('fade');
setTimeout(function(){if(tok!==HS.token)return;heroAmb.src=src;heroAmb.classList.remove('fade');},300);}
$('heroBrand').textContent=f._brand+' · '+CAT_SHORT[f._cat];
$('heroName').textContent=f._name;
stage.setAttribute('aria-label','Pieza '+(HS.i+1)+' de '+n+': '+f._name+'. Pulsa para verla');
heroInfo.classList.remove('swap');if(!instant){void heroInfo.offsetWidth;heroInfo.classList.add('swap');}
$('heroCount').textContent=pad2(HS.i+1)+' / '+pad2(n);
var old=thumbs.querySelector('.is-active');if(old){old.classList.remove('is-active');old.removeAttribute('aria-current');}
var tb=thumbs.children[HS.i];
if(tb){tb.classList.add('is-active');tb.setAttribute('aria-current','true');
var left=tb.offsetLeft-thumbs.clientWidth/2+tb.offsetWidth/2;
if(!HS.hover)thumbs.scrollTo({left:Math.max(0,left),behavior:instant?'auto':'smooth'});}
var pre=HS.list[(HS.i+1)%n];if(pre){var p=new Image();p.src=srcOf(pre);}
heroPlay();}
function heroRunning(){return !reduceMotion&&!HS.hold&&!HS.hover&&!document.hidden&&S.view==='home'&&HS.list.length>1&&$('lightbox').hidden;}
function heroPlay(){
clearTimeout(HS.t);
heroEl.classList.toggle('paused',!heroRunning());
heroTimer.classList.remove('run');
if(!heroRunning())return;
void heroTimer.offsetWidth;heroTimer.classList.add('run');
HS.t=setTimeout(function(){heroShow(HS.i+1);},HERO_MS);}
function heroHold(){clearTimeout(HS.hold);HS.hold=setTimeout(function(){HS.hold=null;heroPlay();},9000);heroPlay();}
$('heroPrev').addEventListener('click',function(){heroShow(HS.i-1,false,-1);heroHold();});
$('heroNext').addEventListener('click',function(){heroShow(HS.i+1,false,1);heroHold();});
$('heroOpen').addEventListener('click',function(){openProduct(HS.list[HS.i],HS.list);});
var sx=null,sy=0;
stage.addEventListener('pointerdown',function(e){sx=e.clientX;sy=e.clientY;});
stage.addEventListener('pointercancel',function(){sx=null;});
stage.addEventListener('pointerup',function(e){
if(sx===null)return;var dx=e.clientX-sx,dy=e.clientY-sy;sx=null;
if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)){var d=dx<0?1:-1;heroShow(HS.i+d,false,d);heroHold();}
else if(Math.abs(dx)<10&&Math.abs(dy)<10)openProduct(HS.list[HS.i],HS.list);});
stage.addEventListener('keydown',function(e){
if(e.key==='ArrowLeft'){heroShow(HS.i-1,false,-1);heroHold();}
if(e.key==='ArrowRight'){heroShow(HS.i+1,false,1);heroHold();}
if(e.key==='Enter'||e.key===' '){e.preventDefault();openProduct(HS.list[HS.i],HS.list);}});
[stage,thumbs].forEach(function(z){
z.addEventListener('mouseenter',function(){HS.hover=true;heroPlay();});
z.addEventListener('mouseleave',function(){HS.hover=false;heroPlay();});});
thumbs.addEventListener('touchstart',function(){heroHold();},{passive:true});
document.addEventListener('visibilitychange',heroPlay);

/* ---------- Cabecera que se esconde al bajar y vuelve al subir ---------- */
(function(){
var root=document.documentElement,lastY=window.pageYOffset,off=false,ticking=false;
function busy(){var a=document.activeElement;
return (a&&hdr.contains(a)&&a.tagName==='INPUT')||!$('suggest').hidden||document.body.style.overflow==='hidden';}
function set(v){if(v!==off){off=v;root.classList.toggle('hdr-off',v);}}
function onScroll(){ticking=false;
var y=window.pageYOffset,dy=y-lastY;
if(y<=hdr.offsetHeight){set(false);lastY=y;return;}
if(Math.abs(dy)<8)return;
set(dy>0&&!busy());lastY=y;}
window.addEventListener('scroll',function(){if(!ticking){ticking=true;requestAnimationFrame(onScroll);}},{passive:true});
hdr.addEventListener('focusin',function(){set(false);});
})();

/* ---------- Buscador con sugerencias ---------- */
function hideSuggest(){suggest.hidden=true;suggest.innerHTML='';}
function sgGroup(t){suggest.appendChild(el('p','sg-group',t));}
function sgChips(items){var w=el('div','sg-chips');items.forEach(function(it){
var b=el('button','sg-chip');b.type='button';if(it.ic)b.innerHTML=icon(it.ic);
b.appendChild(document.createTextNode(it.label));if(it.n!=null)b.appendChild(el('small',null,String(it.n)));
b.addEventListener('click',function(){hideSuggest();input.blur();it.fn();});w.appendChild(b);});suggest.appendChild(w);}
function showSuggest(){
var q=input.value.trim(),g=navG();
suggest.innerHTML='';
if(!q){
sgGroup('Categorías');
sgChips(CAT_ORDER[g].map(function(cat){return {label:CAT_SHORT[cat],ic:cat,fn:function(){openCat(cat);}};}));
var bc=brandCounts(g);
sgGroup('Marcas más buscadas');
sgChips(Object.keys(bc).sort(function(a,b){return bc[b]-bc[a];}).slice(0,8).map(function(b){return {label:b,n:bc[b],fn:function(){openBrand(b);}};}));
suggest.hidden=false;return;}
var nq=norm(q);
var cats=Object.keys(CAT_LABEL).filter(function(cat){
return norm(CAT_LABEL[cat]).indexOf(nq)>-1||SYN[cat].split(' ').some(function(w){return w.indexOf(nq)===0;});});
var brands=BRAND_NAMES.filter(function(b){var nb=norm(b);return nb.split(/\s+/).some(function(w){return w.indexOf(nq)===0;})||nb.indexOf(nq)===0||nq.indexOf(nb+' ')===0;})
.sort(function(a,b){return BRAND_ALL[b]-BRAND_ALL[a];}).slice(0,6);
var list=searchList(q);
if(cats.length){sgGroup('Categorías');sgChips(cats.map(function(cat){return {label:CAT_SHORT[cat],ic:cat,fn:function(){openCat(cat);}};}));}
if(brands.length){sgGroup('Marcas');sgChips(brands.map(function(b){return {label:b,n:BRAND_ALL[b],fn:function(){openBrand(b);}};}));}
if(list.length){
sgGroup('Modelos');
list.slice(0,5).forEach(function(f){
var b=el('button','sg-item');b.type='button';b.setAttribute('role','option');
var img=el('img');img.src=f.querySelector('img').getAttribute('src');img.alt='';img.loading='lazy';
var tx=el('span');tx.appendChild(el('span','sg-name',f._name));
tx.appendChild(el('span','sg-cat',f._brand+' · '+CAT_SHORT[f._cat]+(f._color?' · '+f._color:'')));
b.appendChild(img);b.appendChild(tx);
b.addEventListener('click',function(){hideSuggest();input.blur();openProduct(f);});
suggest.appendChild(b);});
var all=el('button','sg-all');all.type='button';
all.innerHTML='<span>Ver los '+list.length+' resultados</span>'+icon('arrow');
all.addEventListener('click',submitSearch);suggest.appendChild(all);}
else if(!cats.length&&!brands.length){
sgGroup('Sin resultados para «'+q+'»');
var a=el('a','sg-all');a.href=waLink('Hola, busco: '+q);a.target='_blank';a.rel='noopener';
a.innerHTML='<span>Pregúntanos por WhatsApp</span>'+icon('wa');suggest.appendChild(a);}
suggest.hidden=false;}
function submitSearch(){
var q=input.value.trim();hideSuggest();input.blur();
if(!q)return;
var wasCat=S.view==='catalog'&&!!S.q;
S.q=q;resetFilters();S.sort='feat';go(!wasCat);}
var typing=null;
input.addEventListener('input',function(){
clearBtn.hidden=!input.value;showSuggest();
if(S.view==='catalog'&&(S.q||input.value.trim())){
clearTimeout(typing);typing=setTimeout(function(){
var v=input.value.trim();if(!S.q&&v){resetFilters();S.sort='feat';}
S.q=v;update();},220);}});
input.addEventListener('focus',showSuggest);
input.addEventListener('keydown',function(e){
if(e.key==='Enter'){e.preventDefault();submitSearch();}
if(e.key==='Escape'){hideSuggest();input.blur();}
if(e.key==='ArrowDown'){var first=suggest.querySelector('button,a');if(first){e.preventDefault();first.focus();}}});
document.addEventListener('click',function(e){if(!e.target.closest('.search-wrap'))hideSuggest();});
clearBtn.addEventListener('click',function(){
input.value='';clearBtn.hidden=true;
if(S.q){S.q='';update();}
input.focus();showSuggest();});

/* ---------- Filtros (hoja en móvil) ---------- */
var filters=$('filters'),fBack=$('filtersBackdrop');
function openFilters(){filters.classList.add('open');fBack.hidden=false;document.body.style.overflow='hidden';$('filterClose').focus();}
function closeFilters(){if(!filters.classList.contains('open'))return;filters.classList.remove('open');fBack.hidden=true;document.body.style.overflow='';}
$('filterOpen').addEventListener('click',openFilters);
$('filterClose').addEventListener('click',closeFilters);
$('filterApply').addEventListener('click',function(){closeFilters();window.scrollTo({top:catalogo.offsetTop-hdr.offsetHeight,behavior:'smooth'});});
fBack.addEventListener('click',closeFilters);
$('filterReset').addEventListener('click',function(){resetFilters();$('fBrandSearch').value='';update();});
$('noResReset').addEventListener('click',function(){resetFilters();clearQuery();update();});
$('fBrandSearch').addEventListener('input',function(){renderFilters(baseList().length);});
$('sortSel').addEventListener('change',function(){S.sort=this.value;update();});
$('moreBtn').addEventListener('click',function(){limit+=PAGE;renderCatalog();});
if(window.matchMedia){var mq=window.matchMedia('(min-width:960px)');
var onMq=function(){if(mq.matches)closeFilters();};
if(mq.addEventListener)mq.addEventListener('change',onMq);else if(mq.addListener)mq.addListener(onMq);}

/* ---------- Botones de la página ---------- */
document.querySelectorAll('[data-gender-btn]').forEach(function(b){
b.addEventListener('click',function(){setGender(b.getAttribute('data-gender-btn'));});});
document.querySelectorAll('[data-gender-tile],[data-foot-gender]').forEach(function(b){
b.addEventListener('click',function(){openGender(b.getAttribute('data-gender-tile')||b.getAttribute('data-foot-gender'));});});
document.querySelectorAll('[data-open-catalog]').forEach(function(b){
b.addEventListener('click',function(){openGender(navG());});});
document.querySelectorAll('[data-home]').forEach(function(a){
a.addEventListener('click',function(e){e.preventDefault();closeMenu();goHome();});});
$('closeCatalog').addEventListener('click',goHome);
document.querySelectorAll('[data-rail-prev],[data-rail-next]').forEach(function(b){
b.addEventListener('click',function(){
var rail=$(b.getAttribute('data-rail-prev')||b.getAttribute('data-rail-next'));if(!rail)return;
var dir=b.hasAttribute('data-rail-next')?1:-1;
rail.scrollBy({left:dir*Math.max(240,rail.clientWidth*0.8),behavior:'smooth'});});});

/* ---------- Menú ---------- */
var menuDrawer=$('menuDrawer'),menuOverlay=$('menuOverlay'),menuOpenBtn=$('menuOpen');
function renderMenu(){
var mg=$('menuGender');mg.innerHTML='';
['hombre','mujer','nino'].forEach(function(g){
var b=el('button',g===S.g?'is-active':null,G_LABEL[g]);b.type='button';
b.addEventListener('click',function(){
if(g==='nino'){closeMenu();openGender('nino');return;}
S.g=g;S.brands=[];S.colors=[];
if(S.view==='catalog'){if(S.cat&&!countIn(g,function(f){return f._cat===S.cat;}))S.cat=null;update();}
else renderAll();});
mg.appendChild(b);});
var box=$('menuCats');box.innerHTML='';
var g=navG();
function row(label,n,ic,fn){
var b=el('button','menu-row');b.type='button';b.innerHTML=icon(ic);
b.appendChild(el('span',null,label));b.appendChild(el('span','mr-n',String(n)));
b.insertAdjacentHTML('beforeend',icon('chev').replace('class="ic"','class="ic mr-go"'));
b.addEventListener('click',function(){closeMenu();fn();});box.appendChild(b);}
row('Todo '+G_LABEL[g].toLowerCase(),countIn(g),'todo',function(){openGender(g);});
CAT_ORDER[g].forEach(function(cat){row(CAT_LABEL[cat],countIn(g,function(f){return f._cat===cat;}),cat,function(){openCat(cat);});});}
function openMenu(){menuDrawer.hidden=false;menuOverlay.hidden=false;document.body.style.overflow='hidden';
menuOpenBtn.setAttribute('aria-expanded','true');$('menuClose').focus();}
function closeMenu(){if(menuDrawer.hidden)return;menuDrawer.hidden=true;menuOverlay.hidden=true;
document.body.style.overflow='';menuOpenBtn.setAttribute('aria-expanded','false');}
menuOpenBtn.addEventListener('click',openMenu);
$('menuClose').addEventListener('click',closeMenu);
menuOverlay.addEventListener('click',closeMenu);
document.querySelectorAll('[data-close-menu]').forEach(function(a){
a.addEventListener('click',function(){closeMenu();
if(S.view!=='home'){S.view='home';if(S.g==='nino')S.g='hombre';showView();renderAll();}});});

/* ---------- Marcas A–Z ---------- */
var sheet=$('brandSheet');
function renderSheet(){
var g=navG(),counts=brandCounts(g),fq=norm($('sheetSearch').value.trim());
var names=Object.keys(counts).filter(function(b){return !fq||norm(b).indexOf(fq)>-1;}).sort(function(a,b){return a.localeCompare(b,'es');});
$('sheetTitle').textContent='Marcas · '+G_LABEL[g];
var groups={},letters=[];
names.forEach(function(b){var L=norm(b).charAt(0).toUpperCase();if(!/[A-Z]/.test(L))L='#';if(!groups[L]){groups[L]=[];letters.push(L);}groups[L].push(b);});
var az=$('azLetters');az.innerHTML='';
var box=$('sheetBrands');box.innerHTML='';
letters.forEach(function(L){
var lb=el('button',null,L);lb.type='button';lb.setAttribute('aria-label','Ir a la letra '+L);
lb.addEventListener('click',function(){var t=$('az-'+L);if(t)t.scrollIntoView({behavior:'smooth',block:'start'});});az.appendChild(lb);
var grp=el('div','az-group');var h=el('h4',null,L);h.id='az-'+L;grp.appendChild(h);
groups[L].forEach(function(b){
var r=el('button','az-row');r.type='button';r.appendChild(document.createTextNode(b));r.appendChild(el('span',null,plural(counts[b],'modelo','modelos')));
r.addEventListener('click',function(){closeSheet();openBrand(b);});grp.appendChild(r);});
box.appendChild(grp);});
if(!names.length)box.appendChild(el('p','cart-note','Ninguna marca con ese nombre.'));}
function openSheet(){closeMenu();$('sheetSearch').value='';renderSheet();sheet.hidden=false;document.body.style.overflow='hidden';$('sheetClose').focus();}
function closeSheet(){if(sheet.hidden)return;sheet.hidden=true;document.body.style.overflow='';}
document.querySelectorAll('[data-open-brands]').forEach(function(b){b.addEventListener('click',openSheet);});
$('sheetClose').addEventListener('click',closeSheet);
sheet.querySelector('[data-close-sheet]').addEventListener('click',closeSheet);
$('sheetSearch').addEventListener('input',renderSheet);

/* ---------- Ficha de producto ---------- */
var lb=$('lightbox'),lbImg=$('lbImg'),curFig=null,lbList=[];
function relatedFor(f){
var g=f._g==='ambos'?navG():f._g;
var scored=ALL.filter(function(x){return x!==f&&x._cat===f._cat&&inGender(x,g);}).map(function(x){var s=0;
if(x._brand===f._brand)s+=3;
if(f._colors.length&&x._colors.indexOf(f._colors[0])>-1)s+=1;
if(FEAT[navG()].indexOf(x._name)>-1)s+=1;
return {f:x,s:s};});
scored.sort(function(a,b){return b.s-a.s||a.f._i-b.f._i;});
return scored.slice(0,10).map(function(x){return x.f;});}
function showProduct(f){
curFig=f;
var img=f.querySelector('img');
lbImg.src=img.getAttribute('src');lbImg.alt=f._name;
$('lbName').textContent=f._name;
$('lbBrand').textContent=f._brand+' · '+CAT_LABEL[f._cat];
var sub=f.querySelector('.sub');$('lbDesc').textContent=sub?sub.textContent:'';
$('lbColor').textContent=f._color?cap1(f._color):'Pregunta colores por WhatsApp';
renderLbSizes(f);
var rr=$('relatedRail');rr.innerHTML='';
relatedFor(f).forEach(function(r){rr.appendChild(miniCard(r));});
rr.scrollLeft=0;lb.scrollTop=0;}
function openProduct(f,list){
var inGrid=[].slice.call(grid.querySelectorAll('.item'));
lbList=list&&list.indexOf(f)>-1?list:inGrid.indexOf(f)>-1?inGrid:[f].concat(relatedFor(f));
var wasOpen=!lb.hidden;
lb.hidden=false;document.body.style.overflow='hidden';
showProduct(f);
if(!wasOpen){try{history.pushState({lb:1},'',location.href);}catch(e){}}
heroPlay();
$('lbClose').focus();}
function hideLb(){if(lb.hidden)return;lb.hidden=true;heroPlay();
if(menuDrawer.hidden&&sheet.hidden&&$('cartDrawer').hidden)document.body.style.overflow='';}
function closeLb(){if(history.state&&history.state.lb)history.back();else hideLb();}
function stepProduct(dir){
if(!lbList.length||!curFig)return;
var i=lbList.indexOf(curFig);if(i<0)i=0;
showProduct(lbList[(i+dir+lbList.length)%lbList.length]);}
$('lbClose').addEventListener('click',closeLb);
$('lbPrev').addEventListener('click',function(){stepProduct(-1);});
$('lbNext').addEventListener('click',function(){stepProduct(1);});
/* ---------- Tallas ---------- */
var SHOE_SIZES={hombre:['38','39','40','41','42','43','44','45','46'],mujer:['35','36','37','38','39','40','41','42'],
ambos:['35','36','37','38','39','40','41','42','43','44','45','46']};
var CLOTH_SIZES=['XS','S','M','L','XL','XXL'];
var SHOE_CM={'35':'22,5','36':'23','37':'23,5','38':'24','39':'25','40':'25,5','41':'26','42':'27','43':'27,5','44':'28','45':'29','46':'29,5'};
var CLOTH_CM={XS:'84–88',S:'88–94',M:'94–100',L:'100–106',XL:'106–112',XXL:'112–118'};
var UNSURE='?';
function sizeKind(f){return f._cat==='bambas'||f._cat==='sandalias'?'shoe':f._cat==='chaquetas'||f._cat==='sudaderas'?'cloth':null;}
function sizesFor(f){var k=sizeKind(f);return k==='shoe'?SHOE_SIZES[f._g]||SHOE_SIZES.ambos:k==='cloth'?CLOTH_SIZES:null;}
function sizeText(s){return s===UNSURE?'no sé mi talla, ayudadme':s;}
var lastSize={};
try{lastSize=JSON.parse(localStorage.getItem('ulc-size')||'{}')||{};}catch(e){lastSize={};}
function rememberSize(f,s){var k=sizeKind(f);if(!k||!s||s===UNSURE)return;lastSize[k]=s;
try{localStorage.setItem('ulc-size',JSON.stringify(lastSize));}catch(e){}}
var lbSel='';
function lbWaUpdate(){if(!curFig)return;var f=curFig;
$('lbWa').href=waLink('Hola, quiero pedir: '+f._name+(sizesFor(f)?'\nTalla: '+(lbSel||'(por confirmar)'):'')+(f._color?'\nColor: '+f._color:''));}
function buildGuide(f){
var k=sizeKind(f),g=$('lbGuide');g.innerHTML='';
var t=el('table'),th=el('thead'),hr=el('tr'),tb=el('tbody');
hr.appendChild(el('th',null,k==='shoe'?'Talla EU':'Talla'));
hr.appendChild(el('th',null,k==='shoe'?'Largo del pie':'Contorno de pecho'));
th.appendChild(hr);t.appendChild(th);
sizesFor(f).forEach(function(s){var r=el('tr',s===lbSel?'is-on':null);
r.appendChild(el('td',null,s));r.appendChild(el('td',null,(k==='shoe'?SHOE_CM[s]:CLOTH_CM[s])+' cm'));tb.appendChild(r);});
t.appendChild(tb);g.appendChild(t);
g.appendChild(el('p',null,k==='shoe'?'Mide tu pie del talón a la punta del dedo más largo. Si estás entre dos tallas, elige la mayor.':'Mide el pecho por la parte más ancha. Si estás entre dos tallas, elige la mayor.'));
g.appendChild(el('p','mono','Medidas orientativas · cada marca puede variar · te lo confirmamos por WhatsApp'));}
function pickSize(s){lbSel=s;rememberSize(curFig,s);
[].forEach.call($('lbSizes').children,function(b){var on=b.getAttribute('data-size')===s;
b.classList.toggle('is-on',on);b.setAttribute('aria-pressed',on?'true':'false');});
$('lbSizeErr').hidden=true;$('lbSizes').classList.remove('is-err');
$('lbSizeLabel').textContent='Tu talla: '+s;
if(!$('lbGuide').hidden)buildGuide(curFig);
lbWaUpdate();}
function renderLbSizes(f){
var sizes=sizesFor(f),grid2=$('lbSizes');
lbSel='';grid2.innerHTML='';$('lbSizeErr').hidden=true;grid2.classList.remove('is-err');
$('lbSizeRow').hidden=!!sizes;$('lbSizeBox').hidden=!sizes;
$('lbGuide').hidden=true;$('lbGuideBtn').setAttribute('aria-expanded','false');
if(sizes){
$('lbSizeLabel').textContent=sizeKind(f)==='shoe'?'Elige tu talla (EU)':'Elige tu talla';
sizes.forEach(function(s){var b=el('button','size-btn',s);b.type='button';
b.setAttribute('data-size',s);b.setAttribute('aria-pressed','false');
b.addEventListener('click',function(){pickSize(s);});grid2.appendChild(b);});
var prev=lastSize[sizeKind(f)];if(prev&&sizes.indexOf(prev)>-1)pickSize(prev);}
lbWaUpdate();}
$('lbGuideBtn').addEventListener('click',function(){
var g=$('lbGuide'),open=g.hidden;if(open)buildGuide(curFig);
g.hidden=!open;this.setAttribute('aria-expanded',open?'true':'false');});
$('lbAdd').addEventListener('click',function(){if(!curFig)return;
if(sizesFor(curFig)&&!lbSel){var gr=$('lbSizes');$('lbSizeErr').hidden=false;
gr.classList.remove('is-err');void gr.offsetWidth;gr.classList.add('is-err');
$('lbSizeBox').scrollIntoView({block:'center',behavior:reduceMotion?'auto':'smooth'});
if(gr.firstChild)gr.firstChild.focus({preventScroll:true});return;}
addToCart(curFig._name,null,lbSel);});

/* ---------- Carrito por WhatsApp ---------- */
var cart={};
try{cart=JSON.parse(localStorage.getItem('ulc-cart')||'{}')||{};}catch(e){cart={};}
function ckey(name,size){return name+'|'+(size||'');}
function cparse(k){var i=k.lastIndexOf('|');return i<0?{name:k,size:''}:{name:k.slice(0,i),size:k.slice(i+1)};}
Object.keys(cart).forEach(function(k){var p=cparse(k),n=cart[k];delete cart[k];
if(byName[p.name]&&n>0){var nk=ckey(p.name,p.size);cart[nk]=(cart[nk]||0)+n;}});
var cartDrawer=$('cartDrawer'),cartOverlay=$('cartOverlay'),cartItems=$('cartItems'),
cartCount=$('cartCount'),cartSend=$('cartSend'),cartWarn=$('cartWarn'),cartLive=$('cartLive');
function saveCart(){try{localStorage.setItem('ulc-cart',JSON.stringify(cart));}catch(e){}}
function setSize(k,s){var p=cparse(k),nk=ckey(p.name,s);if(nk===k)return;
var n=cart[k];delete cart[k];cart[nk]=(cart[nk]||0)+n;rememberSize(byName[p.name],s);
saveCart();renderCart(nk);
var row=rowFor(nk),sel=row&&row.querySelector('select');if(sel)sel.focus();}
function rowFor(k){var hit=null;[].some.call(cartItems.children,function(r){if(r.getAttribute('data-key')===k){hit=r;return true;}});return hit;}
function renderCart(newKey){
var keys=Object.keys(cart),total=0,missing=0;
keys.forEach(function(k){total+=cart[k];});
cartCount.textContent=total;cartCount.hidden=total===0;
$('cartOpen').setAttribute('aria-label','Abrir carrito'+(total?' ('+plural(total,'pieza','piezas')+')':''));
$('cartEmpty').hidden=keys.length>0;
cartItems.innerHTML='';
keys.forEach(function(k){
var p=cparse(k),name=p.name,f=byName[name],sizes=sizesFor(f);
var row=el('div','cart-item'+(k===newKey?' is-new':''));row.setAttribute('data-key',k);
var im=el('img');im.src=f.querySelector('img').getAttribute('src');im.alt='';im.loading='lazy';
im.addEventListener('click',function(){closeCart();openProduct(f);});row.appendChild(im);
row.appendChild(el('span','ci-brand',f._brand));
var nm=el('button','ci-name',name+(f._color?' · '+f._color:''));nm.type='button';
nm.addEventListener('click',function(){closeCart();openProduct(f);});row.appendChild(nm);
if(sizes){
var lab=el('label','ci-size');lab.appendChild(el('span','mono','Talla'));
var sel=el('select');
var o0=el('option',null,'Elige talla');o0.value='';sel.appendChild(o0);
sizes.forEach(function(s){var o=el('option',null,s);o.value=s;sel.appendChild(o);});
var ou=el('option',null,'No sé mi talla');ou.value=UNSURE;sel.appendChild(ou);
sel.value=p.size;
if(!p.size){missing++;row.classList.add('needs-size');}
sel.addEventListener('change',function(){setSize(k,sel.value);});
lab.appendChild(sel);row.appendChild(lab);}
var r=el('div','ci-row');
var q=el('span','qty');
var minus=el('button',null,'−');minus.type='button';minus.setAttribute('aria-label','Quitar uno');
minus.addEventListener('click',function(){if(cart[k]>1)cart[k]--;else delete cart[k];saveCart();renderCart();});
var num=el('strong',null,String(cart[k]));
var plus=el('button',null,'+');plus.type='button';plus.setAttribute('aria-label','Añadir uno');
plus.addEventListener('click',function(){cart[k]++;saveCart();renderCart();});
q.appendChild(minus);q.appendChild(num);q.appendChild(plus);r.appendChild(q);
var rm=el('button','ci-remove','Quitar');rm.type='button';
rm.addEventListener('click',function(){delete cart[k];saveCart();renderCart();});
r.appendChild(rm);row.appendChild(r);cartItems.appendChild(row);});
cartWarn.hidden=!missing;
cartWarn.textContent=missing===1?'Elige la talla de la pieza marcada para enviar el pedido.':'Elige la talla de las '+missing+' piezas marcadas para enviar el pedido.';
cartSend.setAttribute('data-missing',missing?'1':'');
if(keys.length){
var lines=keys.map(function(k){var p=cparse(k),f=byName[p.name];
return '- '+cart[k]+' x '+p.name+(sizesFor(f)?' · Talla: '+(p.size?sizeText(p.size):'por confirmar'):'')+(f._color?' · Color: '+f._color:'');});
cartSend.href=waLink('Hola, quiero pedir:\n'+lines.join('\n'));
cartSend.classList.remove('disabled');cartSend.removeAttribute('aria-disabled');
}else{cartSend.href='https://wa.me/'+WA;cartSend.classList.add('disabled');cartSend.setAttribute('aria-disabled','true');}}
cartSend.addEventListener('click',function(e){
if(cartSend.getAttribute('data-missing')!=='1')return;
e.preventDefault();var row=cartItems.querySelector('.needs-size');if(!row)return;
row.classList.remove('is-new');void row.offsetWidth;row.classList.add('is-new');
row.scrollIntoView({block:'nearest'});var s=row.querySelector('select');if(s)s.focus();});
function addToCart(name,btn,size){
var k=ckey(name,size);cart[k]=(cart[k]||0)+1;saveCart();renderCart(k);
cartLive.textContent='Añadido al carrito: '+name+(size?', talla '+sizeText(size):'');
if(btn){btn.classList.add('added');btn.innerHTML=icon('check');
setTimeout(function(){btn.classList.remove('added');btn.innerHTML=icon('bag')+'<span class="sr-only">Añadir al carrito</span>';},1300);}
openCart(k);}
function openCart(newKey){
var wasOpen=!cartDrawer.hidden;
cartDrawer.hidden=false;cartOverlay.hidden=false;document.body.style.overflow='hidden';
var row=typeof newKey==='string'?rowFor(newKey):null;
if(row){row.scrollIntoView({block:'nearest'});
var s=row.querySelector('select');if(s&&!s.value){s.focus({preventScroll:true});return;}}
if(!wasOpen)$('cartClose').focus();}
function closeCart(){if(cartDrawer.hidden)return;cartDrawer.hidden=true;cartOverlay.hidden=true;
document.body.style.overflow=lb.hidden?'':'hidden';}
$('cartContinue').addEventListener('click',closeCart);
$('cartOpen').addEventListener('click',openCart);
$('cartClose').addEventListener('click',closeCart);
cartOverlay.addEventListener('click',closeCart);

/* ---------- Teclado y botón atrás ---------- */
document.addEventListener('keydown',function(e){
if(e.key!=='Escape'){
if(!lb.hidden&&cartDrawer.hidden&&e.key==='ArrowLeft')stepProduct(-1);
if(!lb.hidden&&cartDrawer.hidden&&e.key==='ArrowRight')stepProduct(1);
return;}
if(!cartDrawer.hidden){closeCart();return;}
if(!lb.hidden){closeLb();return;}
if(filters.classList.contains('open')){closeFilters();return;}
if(!sheet.hidden){closeSheet();return;}
if(!menuDrawer.hidden){closeMenu();return;}
hideSuggest();});
window.addEventListener('popstate',function(){
if(!lb.hidden){hideLb();return;}
closeFilters();closeSheet();closeCart();closeMenu();hideSuggest();
var prev=S.view;readURL();
if(S.view==='home'){
if(S.g==='nino')S.g='hombre';
if(prev!=='home'){showView();renderAll();
var t=location.hash.length>1&&document.getElementById(location.hash.slice(1));
if(t)t.scrollIntoView();else window.scrollTo(0,0);}
return;}
limit=PAGE;showView();renderAll();if(prev!=='catalog')window.scrollTo(0,0);});

/* Altura de la cabecera para la barra de filtros fija */
function setH(){document.documentElement.style.setProperty('--hdr-h',hdr.offsetHeight+'px');}
setH();
if('ResizeObserver' in window)new ResizeObserver(setH).observe(hdr);else window.addEventListener('resize',setH);
document.querySelectorAll('img').forEach(function(i){i.addEventListener('error',function(){if(!i.dataset.retry){i.dataset.retry='1';i.src=i.src.split('?')[0]+'?r=1';}});});

/* Arranque */
readURL();
if(S.view==='home'&&location.hash.length>1){var t0=document.getElementById(location.hash.slice(1));if(t0)setTimeout(function(){t0.scrollIntoView();},0);}
showView();renderAll();renderCart();
})();
