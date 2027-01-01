const C='booten-v1'
self.addEventListener('install',()=>self.skipWaiting())
self.addEventListener('activate',e=>e.waitUntil(clients.claim()))
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return
 e.respondWith(caches.open(C).then(async c=>{
  const page=e.request.mode==='navigate',hit=await c.match(e.request)
  if(hit&&!page)return hit
  try{const r=await fetch(e.request,page?{cache:'no-cache'}:{});if(r.ok)c.put(e.request,r.clone());return r}
  catch(err){if(hit)return hit;throw err}}))})
