const cacheName='freya-1',files=['./','index.html','app.js','guide.js','freya.svg','icon.png','small.png','app.webmanifest']
self.oninstall=e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(files)))
self.onfetch=e=>{if(files.some(f=>new URL(f,self.location).href===e.request.url))e.respondWith(caches.open(cacheName).then(c=>c.match(e.request).then(r=>r||fetch(e.request))))}
