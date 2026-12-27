'use strict';
(async () => {
  const S = window.Sync, $ = s => document.querySelector(s), say = t => { $('#bad').textContent = t; $('#bad').hidden = !t; };
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const home = navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;
  const show = v => { document.body.dataset.view = v; };
  if (!('serviceWorker' in navigator)) { show('safari'); return; }
  const reg = navigator.serviceWorker.register('sw.js').then(() => navigator.serviceWorker.ready);
  const go = async () => { await reg; S.set('tries', (+S.get('tries') || 0) + 1); location.replace('app/'); };
  /* Борд уже в телефоні: відкриваємо одразу. Якщо він двічі не запустився, забираємо сторінки ще раз. */
  const c = S.get('ver') && await caches.open('bord-app'), have = c && await c.match(S.HOME + 'app/ios.html');
  if (have && +(S.get('tries') || 0) < 2) return go();
  show('key'); $('.icon').hidden = !ios || home;
  const load = async force => {
    $('#go').disabled = true; $('#go').textContent = 'Завантажую борд…'; say('');
    if (force) S.set('ver', null);
    if (await S.run() && S.get('ver')) { S.set('tries', null); return go(); }
    say(S.get('error') || 'Не вдалося завантажити борд. Спробуй ще раз.'); $('#go').disabled = false; $('#go').textContent = 'Спробувати ще раз';
  };
  if (S.linked()) { $('#key-field').hidden = true; load(true); }
  $('#paste').addEventListener('click', async () => {
    try { $('#k').value = (await navigator.clipboard.readText()).trim(); say(''); } catch { $('#k').focus(); say('Затисни палець на полі й вибери «Вставити».'); }
  });
  $('#f').addEventListener('submit', async e => {
    e.preventDefault();
    if (S.linked()) return load(true);
    const k = $('#k').value.trim(); if (!k) return say('Встав ключ, який скопійовано на GitHub.');
    $('#go').disabled = true; $('#go').textContent = 'Перевіряю ключ…'; say('');
    try { await S.link(k); } catch (x) { say(x.message); $('#go').disabled = false; $('#go').textContent = 'Відкрити борд'; return; }
    navigator.storage?.persist?.(); $('#key-field').hidden = true; load(true);
  });
})();
