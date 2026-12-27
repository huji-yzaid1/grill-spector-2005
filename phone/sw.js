// works without internet after the first open. A page only counts once it has fully arrived.
const C='gsk-1',F=['./','manifest.json','icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
  const k=e.request.mode==='navigate'?'./':e.request;
  const net=fetch(e.request).then(async r=>{if(!r.ok)throw 0;const b=await r.blob(),mk=()=>new Response(b,{headers:{'Content-Type':r.headers.get('Content-Type')||''}});await(await caches.open(C)).put(k,mk());return mk();});
  e.waitUntil(net.catch(()=>{}));
  e.respondWith((async()=>{const old=await(await caches.open(C)).match(k);if(!old)return net;return Promise.race([net.catch(()=>old),new Promise(r=>setTimeout(()=>r(old),2500))]);})());});
