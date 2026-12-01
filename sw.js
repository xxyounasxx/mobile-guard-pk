'use strict';
const RELEASE='8.0-r2', CACHE='mobile-guard-'+RELEASE;
const ROOT=new URL('/',self.location.origin).href;
const HOME=ROOT, PRIVACY=new URL('/privacy/',ROOT).href;
const ASSETS=['manifest.json','icon-192.png','icon-512.png','icon-maskable-192.png','icon-maskable-512.png','lab-v5.css','lab-core-v5.js','lab-v5.js','product-core-v6.js','product-v6.js','product-v6.css','buyer-core-v7.js','buyer-v7.js','buyer-v7.css','home-v7-r2.css','home-v7-r2.js','premium-v8.css','theme-v8.js','finish-v8.css','finish-v8.js'].map(p=>new URL(p,ROOT).href);
const isHTML=r=>r&&r.ok&&/text\/html/i.test(r.headers.get('content-type')||'');
async function validHome(r){return isHTML(r)&&(await r.clone().text()).includes('<meta name="mgp-release" content="'+RELEASE+'">');}
async function validPrivacy(r){return isHTML(r)&&(await r.clone().text()).includes('id="english"')&&(await r.clone().text()).includes('id="urdu"');}
self.addEventListener('install',event=>event.waitUntil((async()=>{
 try{
 const [home,privacy]=await Promise.all([fetch(HOME,{cache:'reload'}),fetch(PRIVACY,{cache:'reload'})]);
 if(!await validHome(home)||!await validPrivacy(privacy))throw Error('Release pages unavailable');
 const c=await caches.open(CACHE);
 await c.addAll(ASSETS.map(url=>new Request(url,{cache:'reload'})));
 await Promise.all([c.put(HOME,home),c.put(PRIVACY,privacy)]);
 await self.skipWaiting();
 }catch(e){await caches.delete(CACHE);throw e;}
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith('mobile-guard-')&&key!==CACHE)await caches.delete(key);await self.clients.claim();})()));
function offlinePage(){return new Response('<!doctype html><html lang="ur" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Mobile Guard — Offline</title><body><h1>انٹرنیٹ دستیاب نہیں / Offline</h1><p>پہلے ایپ آن لائن کھولیں۔ Open the app online once.</p><p><a href="/">Mobile Guard Pakistan</a></p></body></html>',{status:503,headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}});}
self.addEventListener('fetch',event=>{
 const req=event.request,url=new URL(req.url);
 if(req.method!=='GET'||url.origin!==self.location.origin)return;
 if(url.pathname==='/version.json'||url.pathname==='/speed-v5.bin'||url.pathname.startsWith('/.well-known/'))return;
 if(req.mode==='navigate'){
  const key=['/','/index.html'].includes(url.pathname)?HOME:['/privacy','/privacy/','/privacy/index.html'].includes(url.pathname)?PRIVACY:null;
  if(!key){event.respondWith(fetch(req).catch(()=>offlinePage()));return;}
  event.respondWith((async()=>{
   const c=await caches.open(CACHE);
   // Serve a coherent installed shell; application registration checks for a new worker.
   const saved=await c.match(key);if(saved)return saved;
   try{const r=await fetch(req,{cache:'no-store'});if(key===HOME?await validHome(r):await validPrivacy(r)){await c.put(key,r.clone());return r;}return r;}catch{return offlinePage();}
  })());
 }else if(ASSETS.includes(url.href)){
  event.respondWith((async()=>{const c=await caches.open(CACHE),saved=await c.match(url.href);if(saved)return saved;const r=await fetch(req);if(r.ok)await c.put(url.href,r.clone());return r;})());
 }
});
