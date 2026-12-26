// 인터넷이 될 때는 늘 새 판을 받고, 끊겼을 때만 저장해 둔 판을 연다. 저장된 것도 암호로 잠긴 그대로다
const C='haha-door-v1'
self.addEventListener('install',()=>self.skipWaiting())
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||!u.href.startsWith(self.registration.scope))return
 e.respondWith((async()=>{const c=await caches.open(C),bin=u.pathname.endsWith('.bin');if(bin){const h=await c.match(e.request);if(h)return h}
  try{const r=await fetch(e.request);if(r.ok){if(bin)for(const k of await c.keys())if(new URL(k.url).pathname===u.pathname)await c.delete(k);await c.put(e.request,r.clone())}return r}catch{return (await c.match(e.request,{ignoreSearch:!bin}))||Response.error()}})())
})
