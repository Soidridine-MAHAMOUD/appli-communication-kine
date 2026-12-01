var C = "shilouha-v1";
self.addEventListener("install", function (e) {
  self.skipWaiting();
  e.waitUntil(caches.open(C).then(function (c) { return c.addAll(["./", "index.html"]); }).catch(function () {}));
});
self.addEventListener("activate", function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request).then(function (r) {
      if (r.status === 200 && new URL(e.request.url).origin === location.origin) {
        var cp = r.clone();
        caches.open(C).then(function (c) { return c.put(e.request, cp); }).catch(function () {});
      }
      return r;
    }).catch(function () { return caches.match(e.request); })
  );
});
