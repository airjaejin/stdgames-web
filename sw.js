// 오프라인으로 하기: 한 번 연 쪽은 인터넷이 없어도 다시 열린다.
// 갱신 규칙: 언제나 먼저 네트워크에서 받아 새 판을 쓰고 넣어 둔다 (고친 판이 늦게 닿지 않게).
// 네트워크가 없거나 4초 안에 답이 없으면 넣어 둔 것을 쓴다. 같은 곳(이 사이트) 파일만 다룬다.
const CACHE = 'stdg-1';
// 목록에서 뺀 게임: 예전에 열어 넣어 둔 것이 기기에 남아 있으면 지운다
const GONE = ['/games/drop-blocks/'];
const CORE = ['./', 'index.html', 'games.js', 'journey.js', 'diary.js', 'replay.html', 'shared/base.css', 'shared/stdg.js', 'shared/art.js', 'manifest.webmanifest', 'icon-192.png', '404.html'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(CORE.map(u => c.add(new Request(u, { cache: 'reload' })).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('stdg-') && k !== CACHE).map(k => caches.delete(k)))).then(() => caches.open(CACHE)).then(c => c.keys().then(rs => Promise.all(rs.filter(r => GONE.some(g => r.url.includes(g))).map(r => c.delete(r))))).then(() => self.clients.claim()));
});

// 주소 뒤 ?r=방코드 같은 것은 떼고 넣는다 (같은 게임 쪽이다)
const keyOf = req => { const u = new URL(req.url); return u.origin + u.pathname; };
const OFFLINE = '<!DOCTYPE html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>인터넷이 없다</title>'
  + '<style>:root{color-scheme:light dark}body{margin:0;font:16px/1.6 system-ui,sans-serif;background:Canvas;color:CanvasText}main{max-width:420px;margin:0 auto;padding:48px 20px}a{display:flex;align-items:center;justify-content:center;min-height:48px;margin-top:20px;border-radius:12px;border:2px solid currentColor;color:inherit;font-weight:700;text-decoration:none}</style>'
  + '<main><h1>인터넷이 없다</h1><p>이 게임은 아직 이 기기에서 연 적이 없어 넣어 둔 것이 없다. 한 번 연 게임은 인터넷 없이도 열린다.</p><a href="./">첫 화면으로 간다</a></main></html>';

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  const key = keyOf(req), nav = req.mode === 'navigate';
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const net = fetch(req).then(res => { if (res.ok && res.type === 'basic') cache.put(key, res.clone()); return res; });
    const late = new Promise(r => setTimeout(r, 4000, null));
    try {
      const res = await Promise.race([net, late]);
      if (res) return res;
      const hit = await cache.match(key);
      return hit || await net; // 넣어 둔 것이 없으면 늦어도 네트워크를 기다린다
    } catch (err) {
      const hit = await cache.match(key) || (key.endsWith('/') ? await cache.match(key + 'index.html') : null);
      if (hit) return hit;
      if (nav) return new Response(OFFLINE, { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
      throw err;
    }
  })());
});
