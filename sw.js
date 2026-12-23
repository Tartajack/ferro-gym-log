// Rete prima, copia salvata se sei offline
const CACHE='ferro-v17';
const FILES=['./','index.html','stile.css','app.js','movimenti.js','atleta3.bin','manifest.webmanifest','manubrio-180.png','manubrio-192.png','manubrio-512.png','badge-96.png'];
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

// Notifiche: quelle della giornata portano titolo e testo, le altre sono la fine del recupero (arrivano dal server anche a schermo bloccato)
self.addEventListener('push',e=>{
  let m=null;try{m=e.data?.json()}catch(x){}
  const ic={icon:'manubrio-192.png',badge:'badge-96.png',renotify:true,timestamp:Date.now()};
  e.waitUntil(m?.t==='day'&&m.h?self.registration.showNotification(m.h,{...ic,body:m.b||'',tag:m.g||'day',data:{u:m.u||'h'},vibrate:[120,60,120]})
    :self.registration.showNotification('Recupero finito',{...ic,body:'Tocca per la prossima serie',tag:'rest',requireInteraction:true,silent:false,vibrate:[250,100,250]}))});
self.addEventListener('notificationclick',e=>{
  const u=e.notification.data?.u||'';e.notification.close();
  e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{if(!l[0])return clients.openWindow('./'+(u?'?n='+u:''));if(u)l[0].postMessage({nd:u});return l[0].focus()}))});
