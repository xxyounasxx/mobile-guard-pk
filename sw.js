'use strict';
const CACHE='mobile-guard-v7-release-2';
const ROOT=new URL('./',self.location.href).href;
const HOME=new URL('index.html',ROOT).href;
const ASSETS=['manifest.json','icon-192.png','icon-512.png','lab-v5.css','lab-core-v5.js','lab-v5.js','product-core-v6.js','product-v6.js','product-v6.css','buyer-core-v7.js','buyer-v7.js','buyer-v7.css','home-v7-r2.css','home-v7-r2.js'].map(p=>new URL(p,ROOT).href);
async function isApp(response){return !!(response&&response.ok&&response.headers.get('content-type')?.includes('text/html')&&(await response.clone().text()).includes('BY: XYOUNASX · V7.0'));}
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const response=await fetch(HOME,{cache:'reload'});
 if(!await isApp(response))throw Error('V7 application not available');
 const c=await caches.open(CACHE);await c.put(HOME,response);await c.addAll(ASSETS.map(u=>new Request(u,{cache:'reload'})));await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith('mobile-guard-')&&key!==CACHE)await caches.delete(key);await self.clients.claim();})()));
self.addEventListener('fetch',event=>{
 const req=event.request,url=new URL(req.url);if(req.method!=='GET'||url.origin!==self.location.origin)return;
 if(url.pathname.endsWith('/version.json')||url.pathname.endsWith('/speed-v5.bin'))return;
 if(req.mode==='navigate'&&(url.pathname===new URL(ROOT).pathname||url.pathname===new URL(HOME).pathname)){event.respondWith((async()=>{
  try{const response=await fetch(req,{cache:'no-store'});if(response.ok)return response;throw Error('HTTP');}
  catch{const saved=await caches.match(HOME,{cacheName:CACHE});return saved||new Response('Offline: connect once to install Mobile Guard Pakistan.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});}
 })());}else if(ASSETS.includes(req.url)){event.respondWith((async()=>{const c=await caches.open(CACHE);try{const r=await fetch(req,{cache:'no-store'});if(!r.ok)throw Error('HTTP');await c.put(req,r.clone());return r;}catch{return await c.match(req)||new Response('Offline asset unavailable',{status:503});}})());}
});
