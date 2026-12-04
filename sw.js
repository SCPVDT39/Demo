// =========================
// Service Worker
// =========================

const CACHE_NAME = "miki-festival-v2";

const CACHE_FILES = [
    // トップページ
    "./",
    "./index.html",
    "./manifest.json",

    // 共通CSS
    "./css/style.css",
    "./css/responsive.css",
    "./css/animation.css",

    // 共通JavaScript
    "./js/main.js",
    "./js/animation.js",
    "./js/pwa.js",

    // 下層ページ
    "./html/map.html",
    "./html/programs.html",
    "./html/stage.html",
    "./html/news.html",

    // ページ別CSS
    "./css/pages/map.css",
    "./css/pages/programs.css",
    "./css/pages/stage.css",
    "./css/pages/news.css",

    // ページ別JavaScript
    "./js/pages/map.js",
    "./js/pages/programs.js",
    "./js/pages/stage.js",
    "./js/pages/news.js"
];

// インストール時にキャッシュ
self.addEventListener("install", event => {
    event.waitUntil(
        caches.open(CACHE_NAME).then(cache => {
            return cache.addAll(CACHE_FILES);
        })
    );

    self.skipWaiting();
});

// 古いキャッシュを削除
self.addEventListener("activate", event => {
    event.waitUntil(
        caches.keys().then(cacheNames => {
            return Promise.all(
                cacheNames
                    .filter(name => name !== CACHE_NAME)
                    .map(name => caches.delete(name))
            );
        })
    );

    self.clients.claim();
});

// ネットワーク優先、失敗したらキャッシュ
self.addEventListener("fetch", event => {
    if (event.request.method !== "GET") return;

    event.respondWith(
        fetch(event.request)
            .then(response => {
                if (response && response.status === 200) {
                    const responseClone = response.clone();

                    caches.open(CACHE_NAME).then(cache => {
                        cache.put(event.request, responseClone);
                    });
                }

                return response;
            })
            .catch(() => caches.match(event.request))
    );
});