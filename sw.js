// sw.js - Service Worker básico
const CACHE_NAME = 'citas-medicas-v1';
const urlsToCache = [
  '.',               // index.html (el mismo directorio)
  'index.html',
  'manifest.json',
  // Si tienes archivos CSS o JS externos (por ejemplo, de CDN) no se cachean porque pueden cambiar.
  // Pero si quieres cachear librerías, puedes añadirlas aquí (aunque no es recomendable por CDN).
];

// Instalación: guarda los archivos en caché
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Cache abierta');
        return cache.addAll(urlsToCache);
      })
  );
});

// Activación: limpia cachés antiguas
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cache => {
          if (cache !== CACHE_NAME) {
            console.log('Eliminando caché antigua:', cache);
            return caches.delete(cache);
          }
        })
      );
    })
  );
});

// Intercepción de peticiones: sirve desde caché o red
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // Si está en caché, devolverlo
        if (response) {
          return response;
        }
        // Si no, ir a la red
        return fetch(event.request).catch(() => {
          // Si falla la red, podrías devolver una página offline, pero no es necesario.
        });
      })
  );
});