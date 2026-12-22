// Rete prima, copia salvata se sei offline
const CACHE='ferro-v11';
const FILES=['./','index.html','stile.css','app.js','movimenti.js','atleta2.bin','manifest.webmanifest','manubrio-180.png','manubrio-192.png','manubrio-512.png','badge-96.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)));self.skipWaiting()});
// Cancella le cache delle versioni precedenti
self.addEventListener('activate',e=>e.waitUntil(
  caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('ferro-')&&k!==CACHE).map(k=>caches.delete(k))))
    .then(()=>self.clients.claim())
));
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith(fetch(r,{cache:'no-cache'}).then(res=>{if(res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put(r,copy))}return res})
    .catch(()=>caches.match(r,{ignoreSearch:true})));
});

// Notifica di fine recupero (arriva dal server anche a schermo bloccato)
self.addEventListener('push',e=>e.waitUntil(self.registration.showNotification('Recupero finito',{body:'Tocca per la prossima serie',icon:'manubrio-192.png',badge:'badge-96.png',tag:'rest',renotify:true,requireInteraction:true,silent:false,timestamp:Date.now(),vibrate:[250,100,250]})));
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>l[0]?l[0].focus():clients.openWindow('./')))});
