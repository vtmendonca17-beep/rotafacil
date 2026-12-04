// Service worker: guarda o app no celular para abrir mesmo com sinal fraco ou sem sinal.
const CACHE = 'rotafacil-v18';
const SHELL = [
  './',
  './index.html',
  './sc-numeros.js',
  './sc-ruas.js',
  './vendor/leaflet.js',
  './vendor/leaflet.css',
  './vendor/pdf.min.mjs',
  './vendor/pdf.worker.min.mjs',
  './manifest.webmanifest',
  './icon.svg'
];

self.addEventListener('install', e => {
  // cada arquivo separado: se um falhar, os outros continuam guardados
  e.waitUntil(caches.open(CACHE).then(c => Promise.allSettled(SHELL.map(u => c.add(u)))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return; // mapas, rotas e buscas: direto pela rede
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(req, {ignoreSearch: true});
    const net = fetch(req).then(res => {
      if (res.ok && res.type === 'basic') cache.put(req, res.clone()); // só guarda resposta boa (erro nunca substitui o app)
      return res;
    });
    if (!cached) {
      try { return await net; }
      catch (err) { return req.mode === 'navigate' ? (await cache.match('./index.html')) || Response.error() : Response.error(); }
    }
    // tem cópia guardada: espera a rede no máximo 3,5 s (sinal fraco não deixa a tela branca)
    const timeout = new Promise(r => setTimeout(() => r(cached), 3500));
    return Promise.race([net.catch(() => cached), timeout]);
  })());
});
