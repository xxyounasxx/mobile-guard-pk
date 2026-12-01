'use strict';
const CACHE='mobile-guard-v4-release-2';
const ROOT=new URL('./',self.location.href).href;
const HOME=new URL('index.html',ROOT).href;
const ASSETS=['manifest.json','icon-192.png','icon-512.png'].map(p=>new URL(p,ROOT).href);
async function isApp(response){
 if(!response||!response.ok||!response.headers.get('content-type')?.includes('text/html'))return false;
 const html=await response.clone().text();
 return html.includes('BY: XYOUNASX · V4.0')&&html.includes('id="diagnostics"');
}
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const response=await fetch(HOME,{cache:'reload'});
 if(!await isApp(response))throw Error('V4 application not available');
 const cache=await caches.open(CACHE);
 await cache.put(HOME,response);
 await cache.addAll(ASSETS.map(url=>new Request(url,{cache:'reload'})));
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith('mobile-guard-')&&key!==CACHE)await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const request=event.request;
 if(request.method!=='GET'||new URL(request.url).origin!==self.location.origin)return;
 const url=new URL(request.url);
 if(request.mode==='navigate'&&(url.pathname===new URL(ROOT).pathname||url.pathname===new URL(HOME).pathname)){
  event.respondWith((async()=>{
   try{
    const response=await fetch(request,{cache:'no-store'});
    if(await isApp(response)){const cache=await caches.open(CACHE);await cache.put(HOME,response.clone());}
    return response;
   }catch{
    const saved=await caches.match(HOME,{cacheName:CACHE});
    return saved||new Response('Offline. Open Mobile Guard Pakistan while connected first.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});
   }
  })());
 }else if(ASSETS.includes(request.url)){
  event.respondWith((async()=>await caches.match(request,{cacheName:CACHE})||await fetch(request))());
 }
});
