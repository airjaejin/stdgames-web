


const CACHE = 'stdg-1';

const GONE = ['/games/drop-blocks/'];
const CORE = ['./', 'index.html', 'games.js', 'journey.js', 'diary.js', 'friends.js', 'story.js', 'shared/tale.js', 'replay.html', 'shared/base.css', 'shared/stdg.js', 'shared/merge.js', 'shared/first.js', 'shared/pics.js', 'shared/icons.js', 'shared/art.js', 'shared/mood.css', 'shared/cozy.css', 'shared/mood.js', 'shared/flow.js', 'shared/feel.js', 'shared/pace.js', ...['ui-home', 'ui-toys', 'ui-mail', 'ui-gift', 'ui-paw', 'rule-dice'].map(n => 'shared/toy/' + n + '.webp'), 'manifest.webmanifest', 'icon-48.png', '404.html'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(CORE.map(u => c.add(new Request(u, { cache: 'reload' })).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('stdg-') && k !== CACHE).map(k => caches.delete(k)))).then(() => caches.open(CACHE)).then(c => c.keys().then(rs => Promise.all(rs.filter(r => GONE.some(g => r.url.includes(g))).map(r => c.delete(r))))).then(() => self.clients.claim()));
});


const keyOf = req => { const u = new URL(req.url), v = u.searchParams.get('v'); return u.origin + u.pathname + (v && /\.(js|css)$/.test(u.pathname) ? '?v=' + v : ''); };

async function keep(cache, key, res) { await cache.put(key, res); if (key.includes('?v=')) for (const r of await cache.keys(key, { ignoreSearch: true })) if (r.url !== key) await cache.delete(r); }

const OFFLINE = '<!DOCTYPE html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>인터넷이 없다</title>'
  + '<style>:root{color-scheme:light dark}body{margin:0;font:16px/1.6 system-ui,sans-serif;background:Canvas;color:CanvasText}main{max-width:420px;margin:0 auto;padding:48px 20px}a{display:flex;align-items:center;justify-content:center;min-height:48px;margin-top:20px;border-radius:12px;border:2px solid currentColor;color:inherit;font-weight:700;text-decoration:none}a+a{margin-top:8px;border-width:1px;font-weight:400}h2{margin:28px 0 0;font-size:16px}h2+a{margin-top:8px;border-width:1px;font-weight:400}</style>'
  + '<main><h1>인터넷이 없다</h1><p>이 기기에서 아직 연 적이 없는 게임이다. 한 번 연 게임과 오늘의 게임은 인터넷 없이도 열린다.</p><a href="%ROOT%">첫 화면으로</a>%LIST%</main></html>';
async function offPage(cache) {
  const L = [];
  for (const r of (await cache.keys()).reverse()) {
    if (L.length >= 6 || !/\/games\/[a-z0-9-]+\/index\.html$/.test(new URL(r.url).pathname)) continue;
    const m = (await (await cache.match(r)).text()).match(/<title>([^<·]+)/); if (m) L.push('<a href="' + r.url + '">' + m[1].trim() + '</a>');
  }
  return OFFLINE.replace('%ROOT%', self.registration.scope).replace('%LIST%', L.length ? '<h2>지금 열 수 있는 게임</h2>' + L.join('') : '');
}

self.addEventListener('message', e => {
  const L = (e.data && Array.isArray(e.data.keep) ? e.data.keep : []).filter(u => typeof u === 'string' && /^games\/[a-z0-9-]+\/(index\.html|thumb(-dark)?\.webp)$|^shared\/toy\/[a-z0-9-]+\.webp$/.test(u)).slice(0, 18); if (!L.length) return;
  e.waitUntil((async () => { const c = await caches.open(CACHE); for (const u of L) { try { const r = await fetch(new Request(u, { cache: 'no-cache' })); if (r.ok) await c.put(new URL(u, self.registration.scope).href, r); } catch (err) { return; } } })());
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  const key = keyOf(req), nav = req.mode === 'navigate';
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const net = fetch(req).then(res => { if (res.ok && res.type === 'basic') keep(cache, key, res.clone()).catch(() => {}); return res; });
    const late = new Promise(r => setTimeout(r, 4000, null));
    try {
      const res = await Promise.race([net, late]);
      if (res) return res;
      const hit = await cache.match(key);
      return hit || await net;
    } catch (err) {
      const hit = await cache.match(key) || (key.includes('?v=') ? await cache.match(key, { ignoreSearch: true }) : key.endsWith('/') ? await cache.match(key + 'index.html') : null);
      if (hit) return hit;
      if (nav) return new Response(await offPage(cache), { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
      throw err;
    }
  })());
});
