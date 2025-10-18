const CACHE_NAME = 'gapsi-exam-cache-v1';
const urlsToCache = [
  '/',
  '/index.html',
  '/logo.png',
  '/manifest.json',
  // agrégale rutas estáticas necesarias, CSS, JS
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Abriendo cache e insertando archivos');
        return cache.addAll(urlsToCache);
      })
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(resp => {
        if (resp) {
          return resp;
        }
        return fetch(event.request).then(response => {
          return caches.open(CACHE_NAME).then(cache => {
            // opcional: sólo cachear respuestas "GET"
            if (event.request.method === 'GET') {
              cache.put(event.request, response.clone());
            }
            return response;
          });
        });
      })
  );
});
