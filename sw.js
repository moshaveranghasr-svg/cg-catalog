const C='cg-v11',F=['./','index.html','manifest.json','icon-192.png','icon-512.png'],X=['home','services','appt','intl','edu','logo','poster-building','resume','card-fa','card-en','invite','m1','m2','m3','m4'].map(n=>''+n+'.webp');
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F).then(()=>Promise.allSettled(X.map(u=>c.add(u))))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method==='GET')e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
