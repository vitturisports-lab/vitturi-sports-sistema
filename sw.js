self.addEventListener('install', e => e.waitUntil(self.skipWaiting()));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
 const r=e.request;
 if(r.method==='GET' && r.mode==='navigate' && new URL(r.url).origin===self.location.origin) e.respondWith(fetch(r,{cache:'no-store'}));
});
