// Robot de Tarsicio Maya — Vibras Positivas HM
// Cada 30 min trae: el programa más reciente de Voz Populi (Blu Radio), los clips de Tarsicio,
// los videos nuevos de su canal de YouTube y noticias de Google News. Node 20+, sin dependencias.
import { readFile, writeFile } from 'node:fs/promises';

const FEED = 'https://omny.fm/shows/voz-populi/playlists/podcast.rss';
const BLU_VP = 'https://www.bluradio.com/podcast/humor/voz-populi';
const YT = 'https://www.youtube.com/@TarsicioMaya';
const NEWS = 'https://news.google.com/rss/search?q=%22Tarsicio%20Maya%22%20when:1y&hl=es-419&gl=CO&ceid=CO:es-419';
const UA = { 'User-Agent': 'Mozilla/5.0 (compatible; VibrasPositivasHM-robot/1.0)', 'Accept-Language': 'es-CO,es;q=0.9' };
const TARSI = /tarsi|se est[aá] poniendo viej/i;

const ahoraBogota = () => new Date(Date.now() - 5 * 3600e3).toISOString().slice(0, 19) + '-05:00';
const limpiar = (s = '') => s.replace(/<!\[CDATA\[|\]\]>/g, '').replace(/<[^>]+>/g, ' ')
  .replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ')
  .replace(/\s+/g, ' ').trim();
const tag = (xml, t) => { const m = xml.match(new RegExp(`<${t}[^>]*>([\\s\\S]*?)</${t}>`)); return m ? limpiar(m[1]) : ''; };
const tema = (t) => /navidad|diciembre|natilla|buñuelo|novena|24 de|parafina|aguinaldo/i.test(t) ? 'navidad' : /viej/i.test(t) ? 'viejo' : 'otros';
const leer = async (r, d) => { try { return JSON.parse(await readFile(r, 'utf8')); } catch { return d; } };
async function get(url) {
  const r = await fetch(url, { headers: UA, redirect: 'follow' });
  if (!r.ok) throw new Error(url + ' → HTTP ' + r.status);
  return r.text();
}
const fechaCorta = (d) => new Date(d).toLocaleDateString('es-CO', { timeZone: 'America/Bogota', day: 'numeric', month: 'short', year: 'numeric' });

async function vozPopuli(data) {
  let xml; try { xml = await get(FEED); } catch (e) { console.log('Omny:', e.message); return false; }
  const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map(([, it]) => ({
    titulo: tag(it, 'title'), url: tag(it, 'link'), fecha: new Date(tag(it, 'pubDate')).toISOString(),
    audio: (it.match(/<enclosure[^>]+url="([^"]+)"/) || [])[1]?.replace(/&amp;/g, '&').split('?')[0] || '',
    texto: tag(it, 'description') + ' ' + [...it.matchAll(/<psc:chapter[^>]+title="([^"]+)"/g)].map((m) => m[1]).join(' ')
  }));
  const diarios = items.filter((i) => /Voz Populi de BLU Radio Podcast/i.test(i.titulo)).slice(0, 6)
    .map((i) => ({ titulo: 'Voz Populi · ' + fechaCorta(i.fecha.slice(0, 10) + 'T12:00:00-05:00'), fecha: i.fecha, url: i.url, audio: i.audio, conTarsicio: TARSI.test(i.texto) }));
  let cambio = false;
  if (diarios.length && diarios[0].url !== data.hoy?.url) {
    data.hoy = { ...diarios[0], titulo: diarios[0].titulo.replace('Voz Populi · ', 'Voz Populi de BLU Radio · ') };
    data.programas = diarios; cambio = true;
  }
  const conocidos = new Set(data.tarsicio.map((e) => e.url));
  const clips = items.filter((i) => TARSI.test(i.titulo) && !conocidos.has(i.url))
    .map((i) => ({ titulo: i.titulo.replace(/:\s*'Tarsicio( Maya)?'$/i, ''), fecha: i.fecha.slice(0, 10), url: i.url, audio: i.audio, tema: tema(i.titulo) }));
  if (clips.length) { data.tarsicio = [...clips, ...data.tarsicio]; cambio = true; console.log('Clips Omny nuevos:', clips.length); }
  return cambio;
}

async function bluVozPopuli(data) {
  let html; try { html = await get(BLU_VP); } catch (e) { console.log('Blu:', e.message); return false; }
  const conocidos = new Set(data.tarsicio.map((e) => e.url));
  const nuevos = new Map();
  for (const m of html.matchAll(/<a[^>]+href="((?:https:\/\/www\.bluradio\.com)?\/podcast\/humor\/voz-populi\/[a-z0-9-]*(?:tarsicio|poniendo-viej)[a-z0-9-]*)"[^>]*>([\s\S]*?)<\/a>/gi)) {
    const url = m[1].startsWith('http') ? m[1] : 'https://www.bluradio.com' + m[1];
    const titulo = limpiar(m[2]).replace(/:\s*'Tarsicio'$/i, '');
    if (titulo.length > 12 && !conocidos.has(url)) nuevos.set(url, titulo);
  }
  if (!nuevos.size) return false;
  const hoy = ahoraBogota().slice(0, 10);
  data.tarsicio = [...[...nuevos].map(([url, titulo]) => ({ titulo, fecha: hoy, url, tema: tema(titulo) })), ...data.tarsicio];
  console.log('Clips Blu nuevos:', nuevos.size);
  return true;
}

async function youtube() {
  const ruta = 'data/videos.json';
  const actual = await leer(ruta, { videos: [] });
  try {
    let id = actual.canalId;
    if (!id) { const h = await get(YT); id = (h.match(/"(?:channelId|externalId)":"(UC[\w-]{22})"/) || [])[1]; }
    if (!id) throw new Error('sin channelId');
    const xml = await get('https://www.youtube.com/feeds/videos.xml?channel_id=' + id);
    const videos = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].slice(0, 12).map(([, e]) => ({
      id: tag(e, 'yt:videoId'), titulo: tag(e, 'title'), fecha: tag(e, 'published').slice(0, 10)
    })).filter((v) => v.id);
    if (JSON.stringify(videos) === JSON.stringify(actual.videos)) return false;
    await writeFile(ruta, JSON.stringify({ actualizado: ahoraBogota(), canal: YT, canalId: id, videos }, null, 2) + '\n');
    console.log('Videos:', videos.length); return true;
  } catch (e) { console.log('YouTube:', e.message); return false; }
}

async function noticias() {
  const ruta = 'data/noticias.json';
  const actual = await leer(ruta, { noticias: [] });
  let xml; try { xml = await get(NEWS); } catch (e) { console.log('News:', e.message); return false; }
  const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].slice(0, 15).map(([, it]) => ({
    titulo: tag(it, 'title'), url: tag(it, 'link'), fecha: tag(it, 'pubDate'), medio: tag(it, 'source')
  })).filter((n) => n.titulo && n.url);
  if (JSON.stringify(items.map((n) => n.url)) === JSON.stringify(actual.noticias.map((n) => n.url))) return false;
  await writeFile(ruta, JSON.stringify({ actualizado: ahoraBogota(), noticias: items }, null, 2) + '\n');
  console.log('Noticias:', items.length); return true;
}

const data = await leer('data/episodios.json', { tarsicio: [], programas: [] });
const a = await vozPopuli(data);
const b = await bluVozPopuli(data);
if (a || b) {
  data.tarsicio = data.tarsicio.slice(0, 150);
  data.actualizado = ahoraBogota();
  await writeFile('data/episodios.json', JSON.stringify(data, null, 2) + '\n');
}
const c = await youtube();
const d = await noticias();
console.log(a || b || c || d ? 'Hay cambios' : 'Nada nuevo');
