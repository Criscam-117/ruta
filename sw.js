/* Service worker: deja la app funcionando sin cobertura.

   Importante: para los archivos propios va PRIMERO A LA RED y solo tira de la
   copia guardada si no hay conexión. Si fuese al revés, una versión nueva no
   llegaría nunca al móvil que ya la tiene instalada. */
var CACHE = "ruta-equipo-v4";
var SHELL = ["./", "./index.html", "./manifest.webmanifest",
             "./icon.svg", "./icon-192.png", "./icon-512.png", "./icon-maskable.png"];

self.addEventListener("install", function(e){
  e.waitUntil(
    caches.open(CACHE).then(function(c){ return c.addAll(SHELL); })
      .catch(function(){})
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

  if (url.origin === self.location.origin){
    /* Archivos de la app: red primero, copia guardada de reserva.
       Con "no-store" saltamos la caché del navegador: GitHub Pages pide
       guardar la página 10 minutos, y sin esto una versión nueva tardaría
       en llegar o no llegaría. */
    e.respondWith((async function(){
      try {
        var res = await fetch(req.url, { cache: "no-store", credentials: "same-origin" });
        if (res && res.ok){
          var copy = res.clone();
          caches.open(CACHE).then(function(c){ c.put(req, copy); }).catch(function(){});
        }
        return res;
      } catch(err){
        var hit = await caches.match(req);
        if (hit) return hit;
        if (req.mode === "navigate"){
          var idx = await caches.match("./index.html");
          if (idx) return idx;
        }
        throw err;
      }
    })());
    return;
  }

  /* Lo de fuera (las tipografías): copia guardada primero, que no cambia. */
  e.respondWith((async function(){
    var hit = await caches.match(req);
    if (hit) return hit;
    var res = await fetch(req);
    if (res && (res.ok || res.type === "opaque")){
      var copy = res.clone();
      caches.open(CACHE).then(function(c){ c.put(req, copy); }).catch(function(){});
    }
    return res;
  })());
});
