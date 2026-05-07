self.addEventListener('install', event => {
    event.waitUntil(
        caches.open('flex-pwa-cache').then(cache => {
            // ...
        })
    );
});

self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys().then(cacheNames => {
            // ...
        })
    );
});

// 添加以下代码以指定作用域
self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request).then(response => {
            // ...
        })
    );
    event.waitUntil(
        caches.open('flex-pwa-cache').then(cache => {
            // ...
        })
    );
    // 指定作用域
    event.scope = '/';
});