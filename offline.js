
const CACHE_NAME = 'israa-app-v3';
const ASSETS = [
    './',
    './index.html',
    './style.css',
    './data.js',
    './main.js',
    './games.js',
    './manifest.json',
    './girl.png',
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            return cache.addAll(ASSETS);
        })
    );
});

self.addEventListener('fetch', (event) => {
    event.respondWith(
        caches.match(event.request).then((response) => {
            return response || fetch(event.request);
        })
    );
});
