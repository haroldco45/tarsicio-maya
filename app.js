// ¿Se está poniendo viejo? — App de fans de Tarsicio Maya · Vibras Positivas HM
const RAW = 'https://raw.githubusercontent.com/haroldco45/tarsicio-maya/main/';
const SITE = 'https://tarsicio-maya.netlify.app/';

const T = {
  es: {
    brand:'Tarsicio al aire', nav_test:'El test', nav_eps:'Episodios', kicker:'Humor Blu Radio · @tarsiciomaya',
    h1a:'¿Se está', h1b:'poniendo', h1c:'viejo?',
    lead:'Haga el test inspirado en la sección más famosa de Tarsicio, escuche los episodios de Blu y compártale el resultado a la familia.',
    cta_test:'Hacer el test', cta_hoy:'Lo de hoy', hoy_t:'Hoy con Tarsicio', refresh:'Actualizar', ultimo:'Último episodio',
    escuchar:'Escuchar en Blu Radio →', test_t:'El test de Tarsicio', res_k:'Su resultado', share:'Compartir resultado',
    wa:'Mandar por WhatsApp', again:'Repetir', eps_t:'Episodios en Blu Radio', buscar:'Buscar: natilla, enero, Maduro…',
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
      ['¡Viejo certificado!','Gafas oscuras en el velorio, chanclas en la ducha y la droguería como plan de fin de semana. Felicitaciones.']
    ],
    q:[
      'Cuando le dan natilla, ¿come <em>solo un poquito</em> por el reflujo?',
      '¿Ya le gusta <em>más enero</em> que diciembre?',
      '¿Ya no se le arruga la cara cuando <em>come limón</em>?',
      'Piensa en la fiesta del 24, pero ¿a medianoche <em>ya está dormido</em>?',
      '¿Se queda dormido viendo televisión y se enoja si <em>le cambian el canal</em>?',
      '¿Pone luces en toda la casa pero <em>no las prende</em> pensando en el recibo?',
      '¿En los velorios usa <em>gafas oscuras</em> para que no lo vean dormido?',
      'Cuando se baña, ¿aprovecha para <em>lavar el baño</em>?',
      'Llega a la droguería y ¿le provoca <em>comprar de todo</em>?',
      '¿Usa <em>delantal</em> para lavar los platos?',
      '¿Se baña <em>con chanclas</em>?',
      '¿Lo primero que pregunta en una fiesta es <em>a qué horas termina</em>?'
    ]
  },
  en: {
    brand:'Tarsicio on air', nav_test:'The quiz', nav_eps:'Episodes', kicker:'Blu Radio comedy · @tarsiciomaya',
    h1a:'Are you', h1b:'getting', h1c:'old?',
    lead:'Take the quiz inspired by Tarsicio\'s most famous segment, listen to his Blu Radio episodes and share your result with the family.',
    cta_test:'Take the quiz', cta_hoy:'Today', hoy_t:'Today with Tarsicio', refresh:'Refresh', ultimo:'Latest episode',
    escuchar:'Listen on Blu Radio →', test_t:'Tarsicio\'s quiz', res_k:'Your result', share:'Share result',
    wa:'Send on WhatsApp', again:'Try again', eps_t:'Episodes on Blu Radio', buscar:'Search: natilla, January, Maduro…',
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
      ['Certified old!','Sunglasses at wakes, flip-flops in the shower and the pharmacy as a weekend plan. Congratulations.']
    ],
    q:[
      'When they serve natilla, do you eat <em>just a little</em> because of reflux?',
      'Do you like <em>January more</em> than December?',
      'Does your face no longer scrunch up when you <em>eat a lemon</em>?',
      'You plan for the Christmas Eve party, but are you <em>asleep by midnight</em>?',
      'Do you fall asleep watching TV and get mad if someone <em>changes the channel</em>?',
      'Do you put up lights all over the house but <em>never turn them on</em> because of the bill?',
      'Do you wear <em>sunglasses at wakes</em> so nobody sees you dozing?',
      'When you shower, do you also <em>clean the bathroom</em>?',
      'At the pharmacy, do you feel like <em>buying everything</em>?',
      'Do you wear an <em>apron</em> to wash the dishes?',
      'Do you shower <em>in flip-flops</em>?',
      'At a party, is your first question <em>what time it ends</em>?'
    ]
  }
};

let lang = (()=>{ try{return localStorage.getItem('tm_lang')||'es'}catch{return 'es'} })();
const $ = (s)=>document.querySelector(s);
const t = (k)=>T[lang][k];
let EPS = [], NEWS = [], REELS = [], filtro = 'todos';

function aplicarIdioma(){
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(el=>{ const v=t(el.dataset.i18n); if(typeof v==='string') el.textContent=v; });
  document.querySelectorAll('[data-i18n-ph]').forEach(el=>el.placeholder=t(el.dataset.i18nPh));
  $('#lang').textContent = lang==='es' ? 'EN' : 'ES';
  pintarTicker(); pintarLista(); pintarNoticias(); pintarReels(); pintarStamp();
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
  const [e,n,r] = await Promise.all([cargar('data/episodios.json'),cargar('data/noticias.json'),cargar('data/reels.json')]);
  if(e){ EPS = e.episodios||[]; actualizado = e.actualizado; }
  if(n){ NEWS = n.noticias||[]; if(n.actualizado && (!actualizado || n.actualizado>actualizado)) actualizado = n.actualizado; }
  if(r){ REELS = r.reels||[]; }
  pintarHoy(); pintarLista(); pintarNoticias(); pintarReels(); pintarTicker(); pintarStamp();
}
function pintarStamp(){
  const ahora = new Date().toLocaleString(lang==='es'?'es-CO':'en-US',{timeZone:'America/Bogota',dateStyle:'medium',timeStyle:'short'});
  $('#stamp').textContent = `${t('act')}: ${ahora} (${t('hora')})`;
}
function pintarHoy(){
  const e = EPS[0]; if(!e) return;
  $('#hoyTitle').textContent = e.titulo; $('#hoyCard').href = e.url;
  $('#hoyNews').innerHTML = EPS.slice(1,4).map(x=>`<a class="mini" href="${x.url}" target="_blank" rel="noopener">${esc(x.titulo)}<small>Blu Radio</small></a>`).join('');
}
$('#refresh').onclick = async ()=>{ const b=$('#refresh'); b.disabled=true; b.style.opacity=.5; await cargarTodo(); b.disabled=false; b.style.opacity=1; };

function esc(s){ return String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])); }

function pintarTicker(){
  const frases = EPS.filter(e=>/viejo/i.test(e.titulo)).slice(0,8).map(e=>e.titulo.replace(/\s*[.…]+\s*¡Se está poniendo viejo!.*$/i,''));
  const base = (frases.length?frases:T.es.q.map(q=>q.replace(/<[^>]+>/g,''))).map(f=>`<span>${esc(f)}… <b>${lang==='es'?'¡se está poniendo viejo!':'you\'re getting old!'}</b></span>`).join('');
  $('#ticker').innerHTML = base + base;
}

function pintarLista(){
  const q = ($('#q').value||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
  const items = EPS.filter(e=>(filtro==='todos'||e.tema===filtro) && e.titulo.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').includes(q));
  $('#list').innerHTML = items.length ? items.map(e=>`<li><a href="${e.url}" target="_blank" rel="noopener"><span><span class="t">${esc(e.titulo)}</span><span class="tag">${t('t_'+(e.tema||'otros'))||''}</span></span></a></li>`).join('') : `<p class="empty">${t('sinRes')}</p>`;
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
