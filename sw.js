const CACHE='firma-pdf-v1';
const FILES=['./','index.html','manifest.webmanifest','vendor/pdf-lib.min.js','vendor/pdf.min.js','vendor/pdf.worker.min.js',
'fonts/instrument-sans-latin-400-normal.woff2','fonts/instrument-sans-latin-600-normal.woff2','fonts/instrument-sans-latin-700-normal.woff2',
'fonts/great-vibes-latin-400-normal.woff2','fonts/dancing-script-latin-500-normal.woff2','fonts/homemade-apple-latin-400-normal.woff2','fonts/caveat-latin-500-normal.woff2',
'icons/icon.svg','icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);if(u.origin!==location.origin)return;
  if(e.request.mode==='navigate'){
    // pagina: prova la rete (aggiornamenti), altrimenti la copia offline
    e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put('index.html',c));return r}).catch(()=>caches.match('index.html')));
    return;
  }
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
});
