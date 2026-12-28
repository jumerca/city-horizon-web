/* City Horizon : jeu disponible hors ligne. La liste des fichiers est injectée à la compilation. */
const CACHE = 'city-horizon-85eb42a4a496';
const FILES = ["./","assets/index-BtEAfi58.css","assets/index-DwXhjbou.js","assets/outfit-latin-ext-wght-normal-DdQaqQDo.woff2","assets/outfit-latin-wght-normal-Bc-8i84L.woff2","assets/three-7w97mtEW.js","assets/worker-CYvBCt9o.js","assets/worker-rlR_Hqkx.js","azur.json","icons/capture-large.jpg","icons/capture-mobile.jpg","icons/icon-180.png","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-192.png","icons/icon-maskable-512.png","icons/icon.svg","icons/partage.jpg","index.html","manifest.webmanifest","thumbs.webp","valmont.json"];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('city-horizon-') && n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return;
  if (r.mode === 'navigate') { e.respondWith(fetch(r).catch(() => caches.match('./', { ignoreSearch: true, ignoreVary: true }))); return; }
  e.respondWith(caches.match(r, { ignoreSearch: true, ignoreVary: true }).then(m => m || fetch(r)));
});
