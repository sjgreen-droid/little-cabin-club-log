/* Little Cabin Club Log 2027: works offline. Records stay in this browser's storage, never here. */
const V='lccl-31ecb8140c',CORE=['./','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png','./icon-32.png','./icon.svg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('lccl-')&&k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(r.mode==='navigate'){e.respondWith((async()=>{const c=await caches.open(V),hit=await c.match('./');
  const net=fetch(r).then(res=>{if(res.ok)c.put('./',res.clone());return res});
  if(!hit)return net;return Promise.race([net.catch(()=>hit),new Promise(ok=>setTimeout(()=>ok(hit),2500))])})());return}
 if(u.origin===location.origin){e.respondWith(caches.match(r).then(m=>m||fetch(r)));return}
 if(u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com'){e.respondWith(caches.open('fonts-v1').then(async c=>{const m=await c.match(r);
  const f=fetch(r).then(res=>{if(res.ok||res.type==='opaque')c.put(r,res.clone());return res}).catch(()=>m);return m||f}))}
});
