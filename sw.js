const CACHE_NAME = "rechen-abenteuer-v4";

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
            .then(cache => cache.addAll(APP_FILES))
            .then(() => self.skipWaiting())
    );

});

// Aktivierung
self.addEventListener("activate", event => {

    event.waitUntil(
        caches.keys()
            .then(names => Promise.all(
                names
                    .filter(name => name !== CACHE_NAME)
                    .map(name => caches.delete(name))
            ))
            .then(() => self.clients.claim())
    );

});

// Network First
self.addEventListener("fetch", event => {

    if (event.request.method !== "GET") {
        return;
    }

    const url = new URL(event.request.url);

    if (url.origin !== self.location.origin) {
        return;
    }

    event.respondWith(
        fetch(event.request, { cache: "no-store" })
            .then(response => {

                if (response.ok) {

                    const copy = response.clone();

                    event.waitUntil(
                        caches.open(CACHE_NAME)
                            .then(cache =>
                                cache.put(event.request, copy)
                            )
                    );

                }

                return response;

            })
            .catch(async () => {

                const cached =
                    await caches.match(event.request);

                return cached || Response.error();

            })
    );

});