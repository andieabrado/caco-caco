// Guarda o app no aparelho. Ao mudar qualquer arquivo, mude VERSAO para o celular baixar de novo.
const VERSAO = 'caco-17ebf63f59';
const ARQUIVOS = ["./","app.css","app.js","consulta.css","consulta.js","data.js","fontes/barlow-condensed-latin-600-normal.woff2","fontes/barlow-condensed-latin-700-normal.woff2","fontes/barlow-latin-400-normal.woff2","fontes/barlow-latin-500-normal.woff2","fontes/barlow-latin-600-normal.woff2","fontes/fontes.css","gorila.js","icones/icone-180.png","icones/icone-192.png","icones/icone-512.png","index.html","manifest.webmanifest"];
self.addEventListener('install', e => e.waitUntil(caches.open(VERSAO).then(c => c.addAll(ARQUIVOS.map(a => new Request(a, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('caco-') && k !== VERSAO).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(VERSAO).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
