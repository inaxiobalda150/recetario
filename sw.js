// Recetario — caché offline. Sube la versión al publicar cambios.
// Estrategia: red primero para navegación y archivos propios (así las
// actualizaciones llegan al recargar); iconos desde caché. Sin red, caché.
const CACHE = 'recetario-v4';
const ARCHIVOS = [
  './',
  'index.html',
  'style.css?v=4',
  'app.js?v=4',
  'manifest.webmanifest',
  'portada.jpg',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-512.png',
  'icons/apple-touch-icon.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ARCHIVOS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((claves) => Promise.all(claves.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function esIcono(url) {
  // Iconos y portada: caché primero.
  return /\/icons\/[^/]+\.png$/.test(url.pathname) || /\/portada\.jpg$/.test(url.pathname);
}

function guardarEnCache(peticion, resp) {
  if (resp.ok && new URL(peticion.url).origin === self.location.origin) {
    const copia = resp.clone();
    caches.open(CACHE).then((c) => c.put(peticion, copia));
  }
}

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  const propio = url.origin === self.location.origin;

  // Iconos: caché primero (no cambian casi nunca y ahorran datos).
  if (propio && esIcono(url)) {
    e.respondWith(
      caches.match(e.request, { ignoreSearch: true }).then((guardado) => {
        if (guardado) return guardado;
        return fetch(e.request).then((resp) => { guardarEnCache(e.request, resp); return resp; });
      })
    );
    return;
  }

  // Navegación y archivos propios: red primero, caché como respaldo offline.
  // Lo ajeno (fotos enlazadas) va directo a la red sin guardar.
  e.respondWith(
    fetch(e.request).then((resp) => {
      if (propio) guardarEnCache(e.request, resp);
      return resp;
    }).catch(() =>
      caches.match(e.request, { ignoreSearch: true })
        .then((guardado) => guardado || caches.match('index.html'))
    )
  );
});
