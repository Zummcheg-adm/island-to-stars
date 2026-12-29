'use strict';
const start=new URL('./voyage.html',self.location.href).href;
const logo=new URL('./voyage.png',self.location.href).href;
const cacheName='voyage-shell-p30';
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const store=await caches.open(cacheName);
 await store.addAll([new Request(start,{cache:'reload'}),new Request(logo,{cache:'reload'})]);
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
 const req=event.request,u=new URL(req.url);u.hash='';
 if(req.method!=='GET'||(u.href!==start&&u.href!==logo))return;
 event.respondWith((async()=>{
  const store=await caches.open(cacheName);
  try{
   const fresh=await fetch(u.href,{cache:'no-cache',referrerPolicy:'no-referrer'});
   if(fresh.ok){try{await store.put(u.href,fresh.clone())}catch{}return fresh}
  }catch{}
  return await store.match(u.href)||Response.error();
 })())
});
