const C="taller-13692195184c",L=["./","manifest.json","icono.svg","icono-192.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(L)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("taller-")&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin)return;const nav=e.request.mode==="navigate";e.respondWith(fetch(e.request).then(r=>{if(r.ok&&nav){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put("./",k)))}return r}).catch(()=>caches.match(nav?"./":e.request)))});
