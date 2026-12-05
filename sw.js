// Vide les anciens caches et se désinstalle : les pages se chargent toujours depuis le réseau.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  try{for(const k of await caches.keys())await caches.delete(k)}catch(_){}
  try{await self.registration.unregister()}catch(_){}
  try{for(const c of await self.clients.matchAll({type:'window'}))c.navigate(c.url)}catch(_){}
})()));
