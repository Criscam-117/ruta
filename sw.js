/* Service worker: deja la app funcionando sin internet.
   Guarda los archivos propios al instalar, y lo que se descarga de los CDN
   (el lector de texto y sus datos de idioma) la primera vez que se usan. */
var CACHE = "ruta-equipo-v1";
var SHELL = ["./", "./index.html", "./manifest.webmanifest", "./icon.svg"];

self.addEventListener("install", function(e){
  e.waitUntil(
    caches.open(CACHE).then(function(c){ return c.addAll(SHELL); })
      .then(function(){ return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function(e){
  e.waitUntil(
    caches.keys().then(function(keys){
      return Promise.all(keys.map(function(k){ return k === CACHE ? null : caches.delete(k); }));
    }).then(function(){ return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function(e){
  var req = e.request;
  if (req.method !== "GET") return;

  var url;
  try { url = new URL(req.url); } catch(err){ return; }

  /* La geocodificación nunca se guarda: son direcciones de clientes. */
  if (url.hostname === "nominatim.openstreetmap.org") return;

  e.respondWith((async function(){
    var cached = await caches.match(req);
    if (cached) return cached;
    try {
      var res = await fetch(req);
      if (res && (res.ok || res.type === "opaque")){
        var copy = res.clone();
        var c = await caches.open(CACHE);
        c.put(req, copy).catch(function(){});
      }
      return res;
    } catch(err){
      var fallback = await caches.match("./index.html");
      if (req.mode === "navigate" && fallback) return fallback;
      throw err;
    }
  })());
});
