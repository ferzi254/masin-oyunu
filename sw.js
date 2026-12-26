// Oyun internetsiz də açılsın: əvvəl şəbəkədən təzə versiya, alınmasa yaddaşdan.
const AD = 'masin-340e5ce811';
const FAYLLAR = ['./', 'index.html', 'manifest.webmanifest', 'ikon-180.png', 'ikon-192.png', 'ikon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(AD).then(c => c.addAll(FAYLLAR.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('masin-') && x !== AD).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const yaddas = () => caches.match(e.request, { ignoreSearch: true });
    const sebeke = fetch(e.request.url, { cache: 'no-cache' }).then(r => { if (r.ok) { const k = r.clone(); caches.open(AD).then(c => c.put(e.request, k)); } return r; });
    sebeke.catch(() => {});
    try { return await Promise.race([sebeke, new Promise((_, x) => setTimeout(() => x(new Error('gec')), 4000))]); }   // zəif internetdə 4 saniyədən çox gözləmə
    catch (err) { return (await yaddas()) || sebeke; }
  })());
});
