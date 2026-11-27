// Guarda todos os arquivos no aparelho na primeira visita; depois tudo vem do cache.
const C = 'calc-v4';
const FILES = ['./','./index.html','./style.css','./app.js','./sample.js','./manifest.webmanifest','./icon-180.png','./icon-512.png'];

self.addEventListener('install', e=>{
  e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate', e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch', e=>{
  if(e.request.method !== 'GET') return;
  const req = e.request.mode === 'navigate' ? './index.html' : e.request;
  e.respondWith(caches.match(req, {ignoreSearch:true}).then(r=>r || fetch(e.request)));
});
