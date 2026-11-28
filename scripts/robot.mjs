// Robot de Tarsicio Maya — Vibras Positivas HM
// Trae los episodios nuevos de la sección de Tarsicio en Blu Radio y noticias de Google News.
// Corre en GitHub Actions cada 30 minutos. Node 20+, sin dependencias.
import { readFile, writeFile } from 'node:fs/promises';

const BLU = 'https://www.bluradio.com/podcast/humor/tarsicio-maya';
const NEWS = 'https://news.google.com/rss/search?q=%22Tarsicio%20Maya%22&hl=es-419&gl=CO&ceid=CO:es-419';
const UA = { 'User-Agent': 'Mozilla/5.0 (compatible; VibrasPositivasHM-robot/1.0)' };

const ahoraBogota = () => {
  const d = new Date(Date.now() - 5 * 3600 * 1000);
  return d.toISOString().slice(0, 19) + '-05:00';
};

const limpiar = (s) => s
  .replace(/<[^>]+>/g, '')
  .replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'")
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ')
  .replace(/\s+/g, ' ').trim();

const tema = (t) => /viejo/i.test(t) ? 'viejo'
  : /petro|maduro|uribe|congreso|presidente|ministr|senad|elecci/i.test(t) ? 'politica'
  : /navidad|diciembre|natilla|buñuelo|novena|24 de/i.test(t) ? 'navidad' : 'otros';

async function leer(ruta, def) {
  try { return JSON.parse(await readFile(ruta, 'utf8')); } catch { return def; }
}

async function episodios() {
  const ruta = 'data/episodios.json';
  const actual = await leer(ruta, { episodios: [] });
  let html;
  try {
    const r = await fetch(BLU, { headers: UA });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    html = await r.text();
  } catch (e) { console.log('Blu no respondió:', e.message); return false; }

  const re = /<a[^>]+href="((?:https:\/\/www\.bluradio\.com)?\/podcast\/humor\/tarsicio-maya\/[a-z0-9-]+)"[^>]*>([\s\S]*?)<\/a>/gi;
  const vistos = new Map();
  let m;
  while ((m = re.exec(html))) {
    const url = m[1].startsWith('http') ? m[1] : 'https://www.bluradio.com' + m[1];
    const titulo = limpiar(m[2]);
    if (titulo.length < 12) continue;
    if (!vistos.has(url) || vistos.get(url).length < titulo.length) vistos.set(url, titulo);
  }
  const nuevos = [];
  const conocidos = new Set(actual.episodios.map((e) => e.url));
  for (const [url, titulo] of vistos) {
    if (!conocidos.has(url)) nuevos.push({ titulo: titulo.replace(/:\s*'Tarsicio'$/i, ''), url, tema: tema(titulo), visto: ahoraBogota() });
  }
  if (!nuevos.length) { console.log('Sin episodios nuevos'); return false; }
  actual.episodios = [...nuevos, ...actual.episodios].slice(0, 200);
  actual.actualizado = ahoraBogota();
  await writeFile(ruta, JSON.stringify(actual, null, 2) + '\n');
  console.log('Episodios nuevos:', nuevos.length);
  return true;
}

async function noticias() {
  const ruta = 'data/noticias.json';
  const actual = await leer(ruta, { noticias: [] });
  let xml;
  try {
    const r = await fetch(NEWS, { headers: UA });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    xml = await r.text();
  } catch (e) { console.log('Google News no respondió:', e.message); return false; }
  const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].slice(0, 20).map(([, it]) => {
    const g = (tag) => { const x = it.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`)); return x ? limpiar(x[1].replace(/<!\[CDATA\[|\]\]>/g, '')) : ''; };
    return { titulo: g('title'), url: g('link'), fecha: g('pubDate'), medio: g('source') };
  }).filter((n) => n.titulo && n.url);
  const antes = JSON.stringify(actual.noticias.map((n) => n.url));
  if (antes === JSON.stringify(items.map((n) => n.url))) { console.log('Sin noticias nuevas'); return false; }
  await writeFile(ruta, JSON.stringify({ actualizado: ahoraBogota(), noticias: items }, null, 2) + '\n');
  console.log('Noticias:', items.length);
  return true;
}

const a = await episodios();
const b = await noticias();
console.log(a || b ? 'Hay cambios' : 'Nada que guardar');
