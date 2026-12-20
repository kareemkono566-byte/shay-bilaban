// Service worker: يحوّل طلبات Gemini للـ Worker (المفتاح السري عند الـ Worker)
var WORKER = "https://long-sound-f3e9.kareemkono566.workers.dev";

self.addEventListener("install", function () { self.skipWaiting(); });
self.addEventListener("activate", function (e) { e.waitUntil(self.clients.claim()); });

self.addEventListener("fetch", function (e) {
  var req = e.request;
  var u;
  try { u = new URL(req.url); } catch (err) { return; }
  if (
    u.hostname === "generativelanguage.googleapis.com" &&
    req.method === "POST" &&
    u.pathname.indexOf(":streamGenerateContent") !== -1
  ) {
    e.respondWith(
      req.clone().arrayBuffer().then(function (body) {
        return fetch(WORKER + u.pathname, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: body,
          mode: "cors"
        });
      })
    );
  }
});
