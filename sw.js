'use strict';
// Keep only public app files available offline; never cache workspace data.
const CACHE='gipswerk-app-v1.3';
const PREFIX='gipswerk-app-';
const staticPaths=['./','./index.html','./styles.css?v=1.3','./app.js?v=1.3','./manifest.json','./icon-192.png','./icon-512.png','./apple-touch-icon.png'];
const assets=new Set(staticPaths.map(path=>new URL(path,self.registration.scope).href));
const root=new URL('./',self.registration.scope).href;
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(staticPaths);await self.skipWaiting();})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith(PREFIX)&&key!==CACHE)await caches.delete(key);await self.clients.claim();})()));
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET')return;
  const url=event.request.url;
  if(!assets.has(url))return;
  event.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    if(event.request.mode==='navigate'){
      try{const response=await fetch(event.request);if(response.ok)try{await cache.put(event.request,response.clone());}catch{}return response;}catch{const saved=await cache.match(event.request)||await cache.match(root);return saved||Response.error();}
    }
    const saved=await cache.match(event.request);if(saved)return saved;
    const response=await fetch(event.request);if(response.ok)try{await cache.put(event.request,response.clone());}catch{}return response;
  })());
});
