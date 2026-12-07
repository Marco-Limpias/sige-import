const C='sige-hci-v12',A=['./','index.html','instalar.html','privacidad.html','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/logo-header.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||(u.origin!==location.origin&&u.hostname!=='cdnjs.cloudflare.com'))return;
const keep=n=>{if(n.ok||n.type==='opaque'){const k=n.clone();caches.open(C).then(c=>c.put(r,k))}return n};
if(r.mode==='navigate'){e.respondWith(fetch(r).then(keep).catch(()=>caches.match(r).then(x=>x||caches.match('index.html'))));return}
e.respondWith(caches.match(r).then(x=>x||fetch(r).then(keep)))});
