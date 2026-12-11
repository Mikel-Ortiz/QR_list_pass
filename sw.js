// Guarda la app en el dispositivo para que abra aunque no haya internet.
// Al publicar una versión nueva de index.html, cambia el número de VERSION.
const VERSION = 'asistencia-v4';
const BASE = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './gafete-fondo.jpg'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(BASE)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))));
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET') return;
  if (/(^|\.)google(usercontent)?\.com$/.test(url.hostname) && !url.hostname.startsWith('fonts.')) return; // el servicio de datos nunca se guarda
  if (req.mode === 'navigate') {
    // la página: primero internet (para recibir actualizaciones), si no hay, la copia guardada
    e.respondWith(fetch(req).then(r => { const cp = r.clone(); caches.open(VERSION).then(c => c.put('./index.html', cp)); return r; })
      .catch(() => caches.match('./index.html')));
    return;
  }
  // librerías, fuentes e íconos: la copia guardada y, en segundo plano, se actualiza
  e.respondWith(caches.match(req).then(hit => {
    const net = fetch(req).then(r => { if (r.ok || r.type === 'opaque') { const cp = r.clone(); caches.open(VERSION).then(c => c.put(req, cp)); } return r; })
      .catch(() => hit);
    return hit || net;
  }));
});
