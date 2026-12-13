const store='island-to-stars-v1', root=self.registration.scope, main=new URL('./',root).href, game=new URL('game.bin',root).href;
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(store);await cache.addAll([main,game]);await self.skipWaiting()})()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{const req=event.request,u=new URL(req.url);u.hash='';if(req.method!=='GET'||![game,main].includes(u.href))return;
event.respondWith((async()=>{const cache=await caches.open(store);let r;try{r=await fetch(req,{cache:'no-cache'});if(r.ok){let b=await r.clone().arrayBuffer();if(u.href!==game||b.byteLength>15000)await cache.put(u.href,r.clone());return r}}catch{}return await cache.match(u.href)||r||Response.error()})())})
