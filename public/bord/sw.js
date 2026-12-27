/* Борд без інтернету. bord-start: екран входу з цього сайту. bord-app: сторінки борда, які телефон забрав із приватного сховища. */
const V = 'bord-start-2', FILES = ['./', 'start.css', 'start.js', 'sync.js', 'manifest.webmanifest', 'ikonka-180.png', 'f/d-cyrillic-600.woff2', 'f/d-latin-600.woff2', 'f/t-cyrillic-400.woff2', 'f/t-latin-400.woff2', 'f/t-cyrillic-600.woff2', 'f/t-latin-600.woff2'];
const HOME = new URL('./', self.location).href;
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'reload'})))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil((async () => {
  const old = (await caches.keys()).filter(n => n.startsWith('bord-start') && n !== V);
  await Promise.all(old.map(n => caches.delete(n)));
  await self.clients.claim();
  /* Після оновлення відкритий екран входу одразу стає новим */
  if (old.length) for (const c of await self.clients.matchAll({type: 'window'})) if (c.url.split(/[?#]/)[0] === HOME) c.navigate(HOME).catch(() => {});
})()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url), p = u.origin + u.pathname;
  if (e.request.method !== 'GET' || !p.startsWith(HOME)) return;
  if (p.startsWith(HOME + 'app/')) {
    const f = p === HOME + 'app/' ? p + 'ios.html' : p;
    return e.respondWith(caches.open('bord-app').then(c => c.match(f)).then(r => r || (e.request.mode === 'navigate' ? Response.redirect(HOME, 302) : new Response('', {status: 404}))));
  }
  e.respondWith(caches.open(V).then(async c => {
    const old = await c.match(p);
    const fresh = fetch(e.request).then(r => { if (r.ok && r.type === 'basic') c.put(p, r.clone()); return r; });
    /* Сам екран входу беремо свіжий, а якщо інтернету немає чи він повільний, збережений */
    if (old && e.request.mode === 'navigate') { const r = await Promise.race([fresh.catch(() => null), new Promise(r => setTimeout(r, 2500))]); return r && r.ok ? r : old; }
    if (old) { e.waitUntil(fresh.catch(() => {})); return old; }
    return fresh;
  }));
});
