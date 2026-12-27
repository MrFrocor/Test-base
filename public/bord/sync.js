/* Дані борда на iPhone: копія в телефоні й обмін із приватним сховищем. Формат і правила ті самі, що в додатку для Android. */
'use strict';
window.Sync = (() => {
  const API = 'https://api.github.com/repos/MrFrocor/bord-prodazhiv', DATA = '/contents/data/bord.json', KEEP = 90 * 864e5;
  const HOME = new URL('.', document.currentScript.src).href, inApp = 'app' in document.currentScript.dataset;
  const get = k => localStorage.getItem('bord.' + k), set = (k, v) => v == null || v === '' ? localStorage.removeItem('bord.' + k) : localStorage.setItem('bord.' + k, v);
  const TYPES = {html: 'text/html; charset=utf-8', css: 'text/css; charset=utf-8', js: 'text/javascript; charset=utf-8', json: 'application/json', webp: 'image/webp', woff2: 'font/woff2'};
  let docs = JSON.parse(get('docs') || '{}'), stamp = 0, busy = null, again = false;

  class Fail extends Error {}
  const bad = c => new Fail(c === 401 ? 'Ключ більше не діє. Створи новий і встав його тут.' : c === 403 || c === 404 ? 'Ключ не має доступу до сховища.' : `GitHub відповів помилкою ${c}. Спробую пізніше.`);
  async function call(key, method, path, body, raw) {
    try {
      return await fetch(API + path, {method, cache: 'no-store', signal: AbortSignal.timeout?.(25000), body: body && JSON.stringify(body),
        headers: {Authorization: 'Bearer ' + key, Accept: raw ? 'application/vnd.github.raw+json' : 'application/vnd.github+json', ...(body && {'Content-Type': 'application/json'})}});
    } catch { throw new Fail("Немає зв'язку. Дані збережено на телефоні, надішлю пізніше."); }
  }
  const dec = s => new TextDecoder().decode(Uint8Array.from(atob(s.replace(/\s/g, '')), c => c.charCodeAt(0)));
  const enc = s => btoa(Array.from(new TextEncoder().encode(s), b => String.fromCharCode(b)).join(''));
  const write = () => '{"v":1,"docs":{\n' + Object.keys(docs).sort().map(k => JSON.stringify(k) + ':' + JSON.stringify(docs[k])).join(',\n') + '\n}}\n';
  const save = () => { stamp++; set('docs', JSON.stringify(docs)); };
  const live = () => Object.fromEntries(Object.entries(docs).filter(([, d]) => d.b != null).map(([k, d]) => [k, d.b]));
  const linked = () => !!get('key');

  function put(path, b) {
    docs[path] = {u: Math.max(Date.now(), (docs[path]?.u || 0) + 1), b};
    set('dirty', 1); save();
  }
  /* Новіша зміна перемагає. true, якщо у сховищі чогось бракує */
  function merge(far) {
    let mine = false;
    for (const [k, d] of Object.entries(far)) if (d && d.u > (docs[k]?.u || 0)) { docs[k] = d; mine = true; }
    for (const [k, d] of Object.entries(docs)) if (d.b == null && Date.now() - d.u > KEEP) { delete docs[k]; mine = true; }
    if (mine) save();
    return Object.entries(docs).some(([k, d]) => (far[k]?.u || 0) < d.u);
  }
  async function exchange(key) {
    for (let n = 0; n < 4; n++) {
      const r = await call(key, 'GET', DATA);
      let sha, send = true;
      if (r.ok) {
        const o = await r.json(); let far;
        try { far = JSON.parse(dec(o.content)).docs || {}; } catch { throw new Fail('Дані у сховищі пошкоджено. Напиши про це Claude.'); }
        sha = o.sha; send = merge(far);
      } else if (r.status !== 404) throw bad(r.status);
      if (!send) { set('dirty', null); return; }
      const at = stamp, w = await call(key, 'PUT', DATA, {message: 'Зміни з iPhone', content: enc(write()), ...(sha && {sha})});
      if (w.ok) { if (at === stamp) { set('dirty', null); return; } }
      else if (w.status !== 409 && w.status !== 422) throw bad(w.status);
    }
    throw new Fail('Сховище зараз змінює хтось інший. Спробую ще раз пізніше.');
  }
  /* Сторінки борда лежать у сховищі, а не в інтернеті. Тут вони зберігаються в телефон */
  async function pages(key, force) {
    const m = docs['meta/ios']?.b;
    if (!m) throw new Fail('У сховищі ще немає сторінок для iPhone. Напиши про це Claude.');
    if (!force && String(m.ver) === get('ver')) return false;
    const all = await Promise.all(m.files.map(async f => {
      const r = await call(key, 'GET', '/contents/web/' + f, null, true);
      if (!r.ok) throw bad(r.status);
      return [f, new Response(await r.arrayBuffer(), {headers: {'Content-Type': TYPES[f.split('.').pop()] || 'application/octet-stream'}})];
    }));
    const c = await caches.open('bord-app');
    for (const [f, r] of all) await c.put(HOME + 'app/' + f, r);
    set('ver', m.ver); return true;
  }
  async function link(key) {
    const r = await call(key, 'GET', '').catch(() => { throw new Fail("Немає зв'язку з GitHub. Перевір інтернет."); });
    if (r.status === 401) throw new Fail('GitHub не прийняв ключ. Скопіюй його ще раз повністю.');
    if (r.status === 403 || r.status === 404) throw new Fail('Ключ не бачить сховище bord-prodazhiv. Створи ключ ще раз і вибери саме його.');
    if (!r.ok) throw bad(r.status);
    const o = await r.json();
    if (!o.private) throw new Fail('Сховище відкрите для всіх, тому дані туди не надсилаю.');
    if (!o.permissions?.push) throw new Fail('Ключ дозволяє лише читати. У доступах постав Contents: Read and write.');
    set('key', key); set('error', null);
  }
  function run() {
    if (!linked()) return Promise.resolve(true);
    if (busy) { again = true; return busy; }
    return busy = (async () => {
      const key = get('key');
      try { await exchange(key); const fresh = await pages(key); set('synced', Date.now()); set('error', null); if (fresh && inApp) renew(); return true; }
      catch (e) { if (!(e instanceof Fail)) console.error(e); set('error', e instanceof Fail ? e.message : 'Щось пішло не так. Спробую ще раз пізніше.'); return false; }
      finally { busy = null; window.bordChanged?.(); if (again) { again = false; setTimeout(run, 500); } }
    })();
  }

  /* Нові сторінки показуємо одразу, якщо людина нічого не пише */
  const renew = () => { if (!document.querySelector('dialog[open]') && ![...document.querySelectorAll('[data-keep]')].some(e => e.value)) location.reload(); };

  if (inApp) {
    let push;
    window.Bord = {
      load: () => JSON.stringify(live()),
      put(p, b) { put(p, b == null ? null : JSON.parse(b)); clearTimeout(push); push = setTimeout(run, 6000); },
      state: () => JSON.stringify({linked: linked(), synced: +get('synced') || 0, error: get('error') || '', dirty: !!get('dirty'), alarm: 0, web: +get('ver') || 0, notes: navigator.standalone !== false}),
      link: k => link(k).then(() => { window.bordLinked(''); run(); }, e => window.bordLinked(e.message)),
      unlink() { ['key', 'synced', 'error'].forEach(k => set(k, null)); },
      refresh: run, copyKey() { this.copy(get('key')); }, ready: () => set('tries', null), askNotes() {},
      copy: t => navigator.clipboard?.writeText(t).catch(() => {}),
      share(t) { const d = /^https:\/\/\S+$/.test(t) ? {url: t} : {text: t}; navigator.share ? navigator.share(d).catch(() => {}) : this.copy(t); }
    };
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') { window.bordShown?.(); run(); }
      else if (get('dirty')) { clearTimeout(push); run(); }
    });
    addEventListener('online', run);
    addEventListener('load', () => setTimeout(run, 300));
    setInterval(() => document.visibilityState === 'visible' && run(), 60000);
  }
  return {get, set, link, run, pages, linked, HOME};
})();
