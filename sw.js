const CACHE_NAME = "einmaleins-cache-v1";

const APP_FILES = [
    "./",
    "./index.html",
    "./manifest.webmanifest",
    "./icon.svg"
];

// Installation
self.addEventListener("install", event => {

    event.waitUntil(

        caches.open(CACHE_NAME)
            .then(cache => {

                return cache.addAll(APP_FILES);

            })
            .then(() => self.skipWaiting())

    );

});

// Aktivierung
self.addEventListener("activate", event => {

    event.waitUntil(

        caches.keys().then(cacheNames => {

            return Promise.all(

                cacheNames
                    .filter(name => {

                        return (
                            name.startsWith("einmaleins-cache-") &&
                            name !== CACHE_NAME
                        );

                    })
                    .map(name => caches.delete(name))

            );

        }).then(() => self.clients.claim())

    );

});

// Offline-Nutzung
self.addEventListener("fetch", event => {

    if (event.request.method !== "GET") {
        return;
    }

    const requestUrl =
        new URL(event.request.url);

    if (
        requestUrl.origin !==
        self.location.origin
    ) {
        return;
    }

    event.respondWith(

        caches.match(event.request)
            .then(cachedResponse => {

                if (cachedResponse) {
                    return cachedResponse;
                }

                return fetch(event.request);

            })

    );

});