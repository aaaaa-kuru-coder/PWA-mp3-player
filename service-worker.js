'use strict';

const CACHE =
  'local-mp3-player-shell-v12';

const APP_SHELL = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png'
];

self.addEventListener(
  'install',
  event => {
    event.waitUntil(
      caches
        .open(CACHE)
        .then(cache =>
          cache.addAll(APP_SHELL)
        )
    );

    self.skipWaiting();
  }
);

self.addEventListener(
  'activate',
  event => {
    event.waitUntil(
      caches
        .keys()
        .then(keys =>
          Promise.all(
            keys
              .filter(
                key =>
                  key !== CACHE
              )
              .map(
                key =>
                  caches.delete(key)
              )
          )
        )
    );

    self.clients.claim();
  }
);

self.addEventListener(
  'fetch',
  event => {
    if (
      event.request.url.startsWith(
        'blob:'
      ) ||
      event.request.method !== 'GET'
    ) {
      return;
    }

    event.respondWith(
      fetch(event.request)
        .then(response => {
          // エラーレスポンスは
          // キャッシュしない
          if (
            !response ||
            response.status !== 200
          ) {
            return response;
          }

          const copy =
            response.clone();

          caches
            .open(CACHE)
            .then(cache =>
              cache.put(
                event.request,
                copy
              )
            );

          return response;
        })
        .catch(async () => {
          const cached =
            await caches.match(
              event.request
            );

          if (cached) {
            return cached;
          }

          throw new Error(
            'Network and cache both unavailable'
          );
        })
    );
  }
);
