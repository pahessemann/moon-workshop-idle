// Service worker de l'Atelier de la Lune : jeu jouable sans réseau une fois ouvert.
// Changer VERSION à chaque publication pour que les joueurs reçoivent la mise à jour.
const VERSION='2026-12-08';
const CACHE='atelier-lune-'+VERSION;
const WORLDS=['mars','europa','io','titan','belt','venus','mercury','rings','dyson'];
// Décors des dix mondes préchargés (vignettes de la barre des mondes). Les planches de machines d'un monde entrent au cache à sa première visite.
const CORE=['./','index.html','manifest.webmanifest','icons/favicon-64.png','icons/icon-192.png','icons/icon-512.png','lunar-workshop.webp','lunar-machines.webp','lunar-machines-2.webp',...WORLDS.map(w=>'worlds/'+w+'.webp')];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('atelier-lune-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const req=e.request;if(req.method!=='GET')return;
  const url=new URL(req.url);if(url.origin!==location.origin)return;
  // La page : réseau d'abord pour recevoir les mises à jour, cache si hors ligne.
  if(req.mode==='navigate'||url.pathname.endsWith('/index.html')){
    e.respondWith(fetch(req).then(res=>{const copy=res.clone();caches.open(CACHE).then(c=>c.put('index.html',copy));return res}).catch(()=>caches.match('index.html')));
    return;
  }
  // Images et icônes : cache d'abord, ajoutées au cache à la première visite de chaque monde.
  e.respondWith(caches.match(req).then(hit=>hit||fetch(req).then(res=>{if(res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put(req,copy))}return res})));
});
