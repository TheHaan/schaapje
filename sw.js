// Verhoog dit nummer bij elke wijziging, anders houden toestellen de oude versie.
const VERSIE='schaapje-15';
const BESTANDEN=['./','stijl.css','app.js','meldingen.js','manifest.webmanifest','icons/icon-180.png','icons/icon-192.png','icons/icon-512.png'];
addEventListener('install',e=>e.waitUntil(caches.open(VERSIE).then(c=>c.addAll(BESTANDEN.map(b=>new Request(b,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('schaapje-')&&x!==VERSIE).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(caches.open(VERSIE).then(async c=>(await c.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true}))||fetch(e.request)));
});
// de herinnering: de melding zelf is leeg, de tekst staat hier
addEventListener('push',e=>e.waitUntil(registration.showNotification('Schaapje',{body:'Je schaapje heeft vandaag nog niet gegeten.',icon:'icons/icon-192.png',tag:'herinnering',lang:'nl'})));
addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window'}).then(l=>l.length?l[0].focus():clients.openWindow('./')))});
