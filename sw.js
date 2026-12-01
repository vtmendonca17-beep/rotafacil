// Service worker: guarda o app no celular para abrir mesmo com sinal fraco.
const CACHE = 'rotafacil-v6';
const SHELL = [
  './',
  './index.html',
  './sc-numeros.js',
  './sc-ruas.js',
  './manifest.webmanifest',
  './icon.svg',
  'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css',
  'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  // APIs (geocodificação, rotas) e mapas sempre pela rede
  if (/nominatim|photon|osrm|viacep|tile\.openstreetmap/.test(url.host)) return;
  // App: tenta a rede, cai no cache se estiver sem sinal
  e.respondWith(
    fetch(e.request).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match(e.request).then(r => r || caches.match('./index.html')))
  );
});
