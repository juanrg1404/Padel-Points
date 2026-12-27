const VERSION='padel-club-shell-v3-1';
const SHELL=['./index.html','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(VERSION).then(cache=>cache.addAll(SHELL.map(path=>new Request(path,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('padel-club-shell-')&&k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{const req=event.request;if(req.method!=='GET'||new URL(req.url).origin!==self.location.origin)return;
 if(req.mode==='navigate'){event.respondWith(fetch(req,{cache:'no-store'}).then(async response=>{if(!response.ok)throw Error('network');try{const cache=await caches.open(VERSION);await cache.put('./index.html',response.clone());}catch(e){}return response;}).catch(async()=>{const cache=await caches.open(VERSION);return (await cache.match('./index.html'))||Response.error();}));return;}
 if(SHELL.some(path=>new URL(path,self.registration.scope).href===req.url)){event.respondWith(caches.open(VERSION).then(cache=>cache.match(req)).then(cached=>cached||fetch(req)));}
});
