// ¿Se está poniendo viejo? — App de fans de Tarsicio Maya · Vibras Positivas HM
const RAW = 'https://raw.githubusercontent.com/haroldco45/tarsicio-maya/main/';
const SITE = 'https://tarsicio-maya.netlify.app/';

const T = {
  es: {
    brand:'Tarsicio al aire', nav_test:'El test', nav_eps:'Episodios', kicker:'Humor Blu Radio · @tarsiciomaya',
    h1a:'¿Se está', h1b:'poniendo', h1c:'viejo?',
    lead:'Haga el test inspirado en la sección más famosa de Tarsicio, escuche el último Voz Populi y compártale el resultado a la familia.',
    cta_test:'Hacer el test', cta_hoy:'Lo de hoy', hoy_t:'Hoy con Tarsicio', refresh:'Actualizar', ultimo:'Último programa de Voz Populi',
    escuchar:'Abrir el programa completo →', ult_t:'Lo último de Tarsicio', escena_k:'En escena 2026', horario:'Voz Populi, lunes a viernes de 4 a 7 p. m. en Blu Radio', conT:'Con Tarsicio', videos_t:'Videos de su canal', yt:'Ver el canal de YouTube', sinVideos:'Los videos de su canal de YouTube aparecen aquí apenas el robot los traiga.', t_clasicos:'Clásicos', test_t:'El test de Tarsicio', res_k:'Su resultado', share:'Compartir resultado',
    wa:'Mandar por WhatsApp', again:'Repetir', eps_t:'Sus síntomas en Voz Populi', buscar:'Buscar: parqueadero, buñuelos, pijama…',
    todos:'Todos', t_viejo:'Se está poniendo viejo', t_navidad:'Navidad', t_politica:'Política', t_otros:'Otros',
    reels_t:'Reels de @tarsiciomaya', ig:'Seguir a @tarsiciomaya en Instagram', news_t:'Tarsicio en las noticias',
    aviso:'App de fans, no oficial. Los audios, nombres y contenidos pertenecen a Tarsicio Maya y a Blu Radio; aquí solo los enlazamos para que más gente los disfrute.',
    hecha:'Hecha con cariño por', quiero:'¿Quiere una app así? 311 770 0431',
    act:'Actualizado', hora:'hora Colombia', sinRes:'No encontramos episodios con esa palabra.',
    sinReels:'Muy pronto, los reels más vistos de Tarsicio aquí.', sinNews:'Sin noticias nuevas por ahora.',
    pregunta:'Pregunta', de:'de',
    a2:'Sí, siempre', a1:'A veces', a0:'Nunca, qué va',
    waMsg:(p,t)=>`Hice el test de Tarsicio y me salió ${p}% viejo: "${t}". ¿Y usted? `,
    res:[
      ['Joven de espíritu','Todavía aguanta la fiesta del 24 hasta el amanecer. Disfrute mientras dure.'],
      ['Empezando a madurar','Ya hay señales: la siesta le cae de maravilla y mira el recibo de la luz con desconfianza.'],
      ['Se está poniendo viejo','Tarsicio lo confirma: ya le gusta más enero que diciembre. Bienvenido al club.'],
      ['¡Viejo certificado!','Foto al parqueadero, pijama nueva para el paseo y buñuelos en freidora de aire. Felicitaciones.']
    ],
    q:[
      'En el centro comercial, ¿le toma <em>foto al parqueadero</em> para acordarse dónde dejó el carro?',
      'Cuando hace las tareas con los hijos, ¿ya son <em>ellos los que le enseñan</em>?',
      'De un paseo, ¿lo que más lo emociona es <em>estrenar pijama</em>?',
      '¿Le compra zapatos a los hijos <em>dos tallas más grandes</em>?',
      'Cuando lo ven en una máquina del gimnasio, ¿<em>la gente se preocupa</em>?',
      '¿Los buñuelos ya los hace <em>en la freidora de aire</em>?',
      '¿Su plan de domingo en diciembre es <em>quitar la parafina con espátula</em>?',
      'Cuando le dan natilla, ¿come <em>solo un poquito</em> por el reflujo?',
      '¿Ya le gusta <em>más enero</em> que diciembre?',
      'Piensa en la fiesta del 24, pero ¿a medianoche <em>ya está dormido</em>?',
      '¿Pone luces en toda la casa pero <em>no las prende</em> pensando en el recibo?',
      'En carnavales, ¿le da pesar que <em>boten la maicena</em>?'
    ]
  },
  en: {
    brand:'Tarsicio on air', nav_test:'The quiz', nav_eps:'Episodes', kicker:'Blu Radio comedy · @tarsiciomaya',
    h1a:'Are you', h1b:'getting', h1c:'old?',
    lead:'Take the quiz inspired by Tarsicio\'s most famous segment, listen to the latest Voz Populi and share your result with the family.',
    cta_test:'Take the quiz', cta_hoy:'Today', hoy_t:'Today with Tarsicio', refresh:'Refresh', ultimo:'Latest Voz Populi show',
    escuchar:'Open the full show →', ult_t:'Latest from Tarsicio', escena_k:'On stage 2026', horario:'Voz Populi, Monday to Friday 4–7 p.m. on Blu Radio', conT:'With Tarsicio', videos_t:'Videos from his channel', yt:'Watch his YouTube channel', sinVideos:'Videos from his YouTube channel show up here as soon as the robot brings them.', t_clasicos:'Classics', test_t:'Tarsicio\'s quiz', res_k:'Your result', share:'Share result',
    wa:'Send on WhatsApp', again:'Try again', eps_t:'His symptoms on Voz Populi', buscar:'Search: parking, buñuelos, pajamas…',
    todos:'All', t_viejo:'Getting old', t_navidad:'Christmas', t_politica:'Politics', t_otros:'Other',
    reels_t:'@tarsiciomaya reels', ig:'Follow @tarsiciomaya on Instagram', news_t:'Tarsicio in the news',
    aviso:'Unofficial fan app. Audio, names and content belong to Tarsicio Maya and Blu Radio; we only link to them so more people can enjoy them.',
    hecha:'Made with love by', quiero:'Want an app like this? +57 311 770 0431',
    act:'Updated', hora:'Colombia time', sinRes:'No episodes match that word.',
    sinReels:'Tarsicio\'s most watched reels, coming soon.', sinNews:'No new stories right now.',
    pregunta:'Question', de:'of',
    a2:'Yes, always', a1:'Sometimes', a0:'Never!',
    waMsg:(p,t)=>`I took Tarsicio's quiz and I'm ${p}% old: "${t}". Your turn: `,
    res:[
      ['Young at heart','You can still party on Christmas Eve until sunrise. Enjoy it while it lasts.'],
      ['Starting to mature','The signs are there: naps feel amazing and you eye the power bill suspiciously.'],
      ['You\'re getting old','Tarsicio confirms it: you like January more than December. Welcome to the club.'],
      ['Certified old!','Parking-spot photos, new pajamas for the trip and air-fried buñuelos. Congratulations.']
    ],
    q:[
      'At the mall, do you <em>take a photo of your parking spot</em> to remember where you left the car?',
      'Doing homework with your kids, are <em>they the ones teaching you</em>?',
      'On a trip, is the most exciting part <em>wearing new pajamas</em>?',
      'Do you buy your kids shoes <em>two sizes too big</em>?',
      'When people see you on a gym machine, do they <em>get worried</em>?',
      'Do you make buñuelos <em>in the air fryer</em> now?',
      'Is your December Sunday plan <em>scraping candle wax with a spatula</em>?',
      'When they serve natilla, do you eat <em>just a little</em> because of reflux?',
      'Do you like <em>January more</em> than December?',
      'You plan for the Christmas Eve party, but are you <em>asleep by midnight</em>?',
      'Do you put up lights all over the house but <em>never turn them on</em> because of the bill?',
      'At carnival, does it hurt you to see them <em>waste the cornstarch</em>?'
    ]
  }
};

let lang = (()=>{ try{return localStorage.getItem('tm_lang')||'es'}catch{return 'es'} })();
const $ = (s)=>document.querySelector(s);
const t = (k)=>T[lang][k];
let EPS = [], CLAS = [], DATA = {}, VIDS = [], NEWS = [], REELS = [], filtro = 'todos';

function aplicarIdioma(){
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(el=>{ const v=t(el.dataset.i18n); if(typeof v==='string') el.textContent=v; });
  document.querySelectorAll('[data-i18n-ph]').forEach(el=>el.placeholder=t(el.dataset.i18nPh));
  $('#lang').textContent = lang==='es' ? 'EN' : 'ES';
  pintarTicker(); pintarHoy(); pintarLista(); pintarVideos(); pintarNoticias(); pintarReels(); pintarStamp();
  if(!enResultado) pintarPregunta(); else mostrarResultado();
}
$('#lang').onclick = ()=>{ lang = lang==='es'?'en':'es'; try{localStorage.setItem('tm_lang',lang)}catch{} aplicarIdioma(); };

// Datos: primero raw.githubusercontent (robot), respaldo copia local
async function cargar(archivo){
  const bust = '?t=' + Date.now();
  try{ const r = await fetch(RAW+archivo+bust,{cache:'no-store'}); if(r.ok) return await r.json(); }catch{}
  try{ const r = await fetch(archivo+bust,{cache:'no-store'}); if(r.ok) return await r.json(); }catch{}
  return null;
}
let actualizado = null;
async function cargarTodo(){
  const [e,n,r,v] = await Promise.all([cargar('data/episodios.json'),cargar('data/noticias.json'),cargar('data/reels.json'),cargar('data/videos.json')]);
  if(e){ DATA = e; EPS = (e.tarsicio||[]).slice().sort((a,b)=>String(b.fecha||'').localeCompare(String(a.fecha||''))); CLAS = e.clasicos||[]; actualizado = e.actualizado; }
  if(n){ NEWS = n.noticias||[]; }
  if(r){ REELS = r.reels||[]; }
  if(v){ VIDS = v.videos||[]; }
  pintarHoy(); pintarLista(); pintarVideos(); pintarNoticias(); pintarReels(); pintarTicker(); pintarStamp();
}
function pintarStamp(){
  const ahora = new Date().toLocaleString(lang==='es'?'es-CO':'en-US',{timeZone:'America/Bogota',dateStyle:'medium',timeStyle:'short'});
  $('#stamp').textContent = `${t('act')}: ${ahora} (${t('hora')})`;
}
function fechaBonita(f){
  if(!f) return '';
  if(/^\d{4}$/.test(f)) return f;
  const d = new Date(f.length===10 ? f+'T12:00:00-05:00' : f);
  return isNaN(d) ? f : d.toLocaleDateString(lang==='es'?'es-CO':'en-US',{timeZone:'America/Bogota',day:'numeric',month:'short',year:'numeric'});
}
function pintarHoy(){
  const h = DATA.hoy;
  if(h){
    $('#hoyTitle').textContent = h.titulo;
    $('#hoySub').innerHTML = (h.conTarsicio?`<b>${t('conT')}</b>`:'') + esc(t('horario'));
    const a = $('#hoyAudio'); if(h.audio && a.dataset.src!==h.audio){ a.src=h.audio; a.dataset.src=h.audio; }
    $('#hoyLink').href = h.url;
  }
  $('#hoyNews').innerHTML = EPS.slice(0,3).map(x=>`<a class="mini" href="${x.url}" target="_blank" rel="noopener"><span class="fecha">${fechaBonita(x.fecha)}</span><br>${esc(x.titulo)}</a>`).join('');
  const es = DATA.escena;
  if(es){ $('#escena').href=es.url; $('#escenaT').textContent=es.titulo; $('#escenaX').textContent = lang==='es'?es.texto_es:es.texto_en; }
}
function pintarVideos(){
  $('#videoGrid').innerHTML = VIDS.length
    ? VIDS.slice(0,6).map(v=>`<div class="v"><iframe loading="lazy" src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(v.id)}" title="${esc(v.titulo)}" allow="encrypted-media; picture-in-picture" allowfullscreen></iframe><p>${esc(v.titulo)}<small>${fechaBonita(v.fecha)}</small></p></div>`).join('')
    : `<div class="yt-empty">${t('sinVideos')}</div>`;
}
$('#refresh').onclick = async ()=>{ const b=$('#refresh'); b.disabled=true; b.style.opacity=.5; await cargarTodo(); b.disabled=false; b.style.opacity=1; };

function esc(s){ return String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])); }

function pintarTicker(){
  const frases = EPS.filter(e=>/viej/i.test(e.titulo)).slice(0,10).map(e=>e.titulo.replace(/\s*[.…]+\s*['¡]*Se está poniendo viej[oa]!?.*$/i,''));
  const base = (frases.length?frases:T.es.q.map(q=>q.replace(/<[^>]+>/g,''))).map(f=>`<span>${esc(f)}… <b>${lang==='es'?'¡se está poniendo viejo!':'you\'re getting old!'}</b></span>`).join('');
  $('#ticker').innerHTML = base + base;
}

function pintarLista(){
  const norm = (x)=>x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  const q = norm($('#q').value||'');
  const base = filtro==='clasicos' ? CLAS : EPS.filter(e=>filtro==='todos'||e.tema===filtro);
  const items = base.filter(e=>norm(e.titulo).includes(q));
  $('#list').innerHTML = items.length ? items.map(e=>`<li><a href="${e.url}" target="_blank" rel="noopener"><span><span class="t">${esc(e.titulo)}</span><span class="tag">${e.fecha?`<b>${fechaBonita(e.fecha)}</b> · `:''}${t('t_'+(filtro==='clasicos'?'clasicos':(e.tema||'otros')))||''}</span></span></a></li>`).join('') : `<p class="empty">${t('sinRes')}</p>`;
}
$('#q').addEventListener('input', pintarLista);
$('#chips').addEventListener('click', ev=>{
  const b = ev.target.closest('.chip'); if(!b) return;
  document.querySelectorAll('.chip').forEach(c=>c.classList.toggle('on',c===b)); filtro=b.dataset.t; pintarLista();
});

function pintarReels(){
  $('#reelGrid').innerHTML = REELS.length
    ? REELS.map(u=>{ const m=u.match(/instagram\.com\/(reel|p)\/([^/?#]+)/); return m?`<iframe loading="lazy" src="https://www.instagram.com/${m[1]}/${m[2]}/embed" allowtransparency="true" allow="encrypted-media"></iframe>`:''; }).join('')
    : `<div class="reel-empty">${t('sinReels')}</div>`;
}
function pintarNoticias(){
  $('#newsList').innerHTML = NEWS.length
    ? NEWS.slice(0,8).map(n=>`<a href="${n.url}" target="_blank" rel="noopener">${esc(n.titulo)}<br><small>${esc(n.medio||'')} ${n.fecha?'· '+new Date(n.fecha).toLocaleDateString(lang==='es'?'es-CO':'en-US',{timeZone:'America/Bogota'}):''}</small></a>`).join('')
    : `<p class="empty">${t('sinNews')}</p>`;
}

// TEST
let paso = 0, puntos = [], enResultado = false;
function pintarPregunta(){
  const qs = t('q');
  $('#qCount').textContent = `${t('pregunta')} ${paso+1} ${t('de')} ${qs.length}`;
  $('#bar').style.width = (paso/qs.length*100)+'%';
  $('#quiz').innerHTML = `<div class="q"><h3>${qs[paso]}</h3><div class="opts">
    <button class="opt" data-v="2">${t('a2')}</button><button class="opt" data-v="1">${t('a1')}</button><button class="opt" data-v="0">${t('a0')}</button></div></div>`;
}
$('#quiz').addEventListener('click', ev=>{
  const b = ev.target.closest('.opt'); if(!b) return;
  b.classList.add('pick'); puntos[paso] = +b.dataset.v;
  setTimeout(()=>{ paso++; if(paso<t('q').length) pintarPregunta(); else { enResultado=true; mostrarResultado(true); } }, 260);
});
function nivel(){ const p = Math.round(puntos.reduce((a,b)=>a+b,0)/(t('q').length*2)*100); return {p, i: p<25?0:p<50?1:p<75?2:3}; }
function mostrarResultado(animar){
  const {p,i} = nivel(); const [titulo,texto] = t('res')[i];
  $('#quiz').classList.add('hidden'); $('#result').classList.remove('hidden');
  $('#bar').style.width='100%'; $('#qCount').textContent='';
  $('#resTitle').textContent = titulo; $('#resText').textContent = texto;
  if(animar){ let n=0; const tick=()=>{ n=Math.min(p,n+2); $('#pct').textContent=n; if(n<p) requestAnimationFrame(tick); }; tick(); } else $('#pct').textContent=p;
  $('#wa').href = 'https://wa.me/?text=' + encodeURIComponent(t('waMsg')(p,titulo) + SITE);
  try{ localStorage.setItem('tm_res', JSON.stringify(puntos)); }catch{}
}
$('#again').onclick = ()=>{ paso=0; puntos=[]; enResultado=false; $('#result').classList.add('hidden'); $('#quiz').classList.remove('hidden'); pintarPregunta(); $('#test').scrollIntoView({behavior:'smooth'}); };

function dibujarTarjeta(){
  const {p,i} = nivel(); const [titulo] = t('res')[i];
  const c = $('#card'), x = c.getContext('2d');
  const g = x.createLinearGradient(0,0,1080,1080); g.addColorStop(0,'#1f6bff'); g.addColorStop(1,'#3a1a8c');
  x.fillStyle=g; x.fillRect(0,0,1080,1080);
  x.fillStyle='rgba(255,197,49,.25)'; x.beginPath(); x.arc(900,900,420,0,Math.PI*2); x.fill();
  for(let k=0;k<14;k++){ const h=40+Math.abs(Math.sin(k*1.7))*160; x.fillStyle=k%2?'#ffc531':'#ff5d4a'; x.fillRect(90+k*34,250-h/2,18,h); }
  x.fillStyle='#ffc531'; x.font='600 34px Inter, sans-serif'; x.fillText(lang==='es'?'EL TEST DE TARSICIO':'TARSICIO\'S QUIZ',90,120);
  x.fillStyle='#fff'; x.font='800 300px "Bricolage Grotesque", sans-serif'; x.fillText(p+'%',80,620);
  x.font='800 76px "Bricolage Grotesque", sans-serif'; wrap(x,titulo,90,760,900,84);
  x.font='500 34px Inter, sans-serif'; x.fillStyle='#d6defa'; x.fillText(lang==='es'?'¿Y usted? Haga el test en':'Your turn, take it at',90,960);
  x.fillStyle='#ffc531'; x.font='600 38px Inter, sans-serif'; x.fillText(SITE.replace('https://','').replace(/\/$/,''),90,1010);
  return new Promise(res=>c.toBlob(res,'image/png'));
}
function wrap(x,txt,X,Y,w,lh){ let line=''; for(const word of txt.split(' ')){ const tt=line+word+' '; if(x.measureText(tt).width>w&&line){ x.fillText(line,X,Y); line=word+' '; Y+=lh; } else line=tt; } x.fillText(line,X,Y); }
$('#share').onclick = async ()=>{
  const {p,i} = nivel(); const txt = t('waMsg')(p,t('res')[i][0]) + SITE;
  try{
    const blob = await dibujarTarjeta(); const file = new File([blob],'mi-resultado-tarsicio.png',{type:'image/png'});
    if(navigator.canShare && navigator.canShare({files:[file]})) return await navigator.share({files:[file],text:txt});
    if(navigator.share) return await navigator.share({text:txt,url:SITE});
    const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download=file.name; a.click();
  }catch(e){ if(e.name!=='AbortError') window.open($('#wa').href,'_blank'); }
};

// Animación al hacer scroll
const io = new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} }),{threshold:.12});
document.querySelectorAll('main section:not(.hero)').forEach(s=>{ s.classList.add('reveal'); io.observe(s); });

aplicarIdioma();
cargarTodo();
document.addEventListener('visibilitychange',()=>{ if(document.visibilityState==='visible') cargarTodo(); });
if('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');
