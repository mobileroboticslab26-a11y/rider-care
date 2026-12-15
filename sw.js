const CACHE = 'rider-care-shell-v4.0';
const SHELL = ['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable.png'];
self.addEventListener('install', event => {event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(SHELL)).then(()=>self.skipWaiting()));});
self.addEventListener('activate', event => {event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('rider-care-shell-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch', event => {
 const r=event.request, url=new URL(r.url), scope=new URL(self.registration.scope);
 if(r.method!=='GET'||url.origin!==scope.origin||!url.pathname.startsWith(scope.pathname))return;
 if(r.mode==='navigate'){event.respondWith(fetch(r).then(res=>{if(!res.ok)throw Error('navigation failed');return res;}).catch(()=>caches.open(CACHE).then(c=>c.match('./index.html'))));return;}
 if(!SHELL.some(p=>new URL(p,scope).href===url.href))return;
 event.respondWith(caches.open(CACHE).then(async c=>(await c.match(r))||fetch(r)));
});
