const files=['./','index.html','app.js','guide.js','freya.svg','icon.png','small.png','app.webmanifest']
const version='freya-2'
self.oninstall=e=>e.waitUntil(caches.open(version).then(c=>c.addAll(files.map(f=>new Request(new URL(f,self.location),{cache:'reload'})))).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(caches.delete('freya-1').then(()=>self.clients.claim()))
self.onfetch=e=>{
 if(files.some(f=>new URL(f,self.location).href===e.request.url))
 e.respondWith(caches.open(version).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)))
}
