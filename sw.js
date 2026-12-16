// Telar: funcionamiento sin conexión.
// Al publicar una versión nueva, cambiar VERSION (y APP_VERSION en index.html): la app avisa que hay una actualización.
const VERSION = '1.1.0';
// Prefijo de los nombres guardados en el navegador: 'testeo' en la versión de prueba, 'telar' en la oficial
const NS = 'telar';
// La guía de uso se guarda aparte (no se vuelve a descargar con cada versión de la app, solo cuando cambia GUIA_VERSION)
const GUIA_VERSION = '1.1.0.1';
const GUIA_CACHE = NS + '-guia';
const GUIA_URL = './guia-de-uso.pdf?v=' + GUIA_VERSION;
const CACHE = NS + '-' + VERSION;
const ASSETS = [
  './', './index.html', './manifest.webmanifest', './sample-project.js', './novedades.json',
  './vendor/xlsx.full.min.js', './vendor/chart.umd.min.js', './lector-worker.js',
  './vendor/leaflet/leaflet.js',
  './vendor/leaflet/leaflet.css',
  './vendor/mapa/base.js', './vendor/mammoth.browser.min.js',
  './vendor/pdfjs/pdf.min.js', './vendor/pdfjs/pdf.worker.min.js',
  './fonts/ibm-plex-sans-latin-400-normal.woff2', './fonts/ibm-plex-sans-latin-500-normal.woff2', './fonts/ibm-plex-sans-latin-600-normal.woff2',
  './fonts/source-serif-4-latin-400-normal.woff2', './fonts/source-serif-4-latin-600-normal.woff2',
  './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png', './icons/apple-touch-icon.png', './icons/favicon.svg'
];
self.addEventListener('install', e=>{
  // cache:'reload' pide cada archivo al servidor, sin usar la copia temporal del navegador
  // (GitHub Pages permite guardarla 10 minutos y, si no, se guardaría la versión anterior)
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(u=>new Request(u, {cache:'reload'})))).then(()=>
    // la guía: si falla (sin conexión), no impide instalar la app; se guarda la primera vez que se abra
    caches.open(GUIA_CACHE).then(c=>c.match(GUIA_URL).then(hit=>hit || c.add(new Request(GUIA_URL, {cache:'reload'})))).catch(()=>{})));
});
self.addEventListener('activate', e=>{
  e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(NS + '-') && k!==CACHE && k!==GUIA_CACHE).map(k=>caches.delete(k))))
    // de la guía queda solo la versión actual (la anterior ocupa varios MB)
    .then(()=>caches.open(GUIA_CACHE)).then(c=>c.keys().then(rs=>Promise.all(rs.filter(r=>!r.url.endsWith(GUIA_URL.slice(1))).map(r=>c.delete(r))))).catch(()=>{})
    .then(()=>self.clients.claim()));
});
// la app pide pasar a la versión nueva cuando la persona toca "Actualizar"
self.addEventListener('message', e=>{ if(e.data && e.data.type==='SKIP_WAITING') self.skipWaiting(); });
self.addEventListener('fetch', e=>{
  const url = new URL(e.request.url);
  if(e.request.method!=='GET' || url.origin!==self.location.origin) return; // lo externo (CrossRef) va directo a la red
  // la guía de uso: la copia guardada; si no está, de internet (y se guarda, borrando las de guías anteriores)
  if(/\/guia-de-uso\.pdf$/.test(url.pathname)){
    e.respondWith(caches.open(GUIA_CACHE).then(c=>c.match(e.request).then(hit=>hit || fetch(e.request).then(res=>{
      if(res.ok){ const copy = res.clone(); c.keys().then(ks=>Promise.all(ks.filter(k=>k.url!==e.request.url).map(k=>c.delete(k)))).then(()=>c.put(e.request, copy)); }
      return res;
    }))).catch(()=>new Response('<!doctype html><meta charset="utf-8"><title>Guía de uso</title><body style="font-family:system-ui,sans-serif;max-width:520px;margin:60px auto;padding:0 16px;line-height:1.5"><h1 style="font-size:1.2rem">La guía todavía no está disponible sin conexión</h1><p>Se guarda en esta computadora la primera vez que la abrís con internet. Conectate y volvé a abrirla desde «Cómo usarla».</p></body>', {headers:{'Content-Type':'text/html; charset=utf-8'}})));
    return;
  }
  // la página principal y la lista de novedades: primero internet; sin conexión, la copia guardada
  const isPage = e.request.mode==='navigate' || /\/(index\.html)?$/.test(url.pathname);
  if(/\/novedades\.json$/.test(url.pathname)){ e.respondWith(fetch(e.request, {cache:'no-store'}).catch(()=>caches.match('./novedades.json', {ignoreSearch:true}))); return; }
  if(isPage){
    e.respondWith(fetch(e.request, {cache:'no-cache'}).then(res=>{
      if(res.ok){ const copy = res.clone(); caches.open(CACHE).then(c=>c.put('./index.html', copy)); }
      return res;
    }).catch(()=>caches.match('./index.html').then(r=>r || caches.match('./'))));
    return;
  }
  // librerías, tipografías e íconos: la copia guardada (cambian solo con cada versión)
  e.respondWith(
    caches.match(e.request, {ignoreSearch: true}).then(hit=>hit || fetch(e.request).then(res=>{
      if(res.ok && res.type==='basic'){ const copy = res.clone(); caches.open(CACHE).then(c=>c.put(e.request, copy)); }
      return res;
    }).catch(()=>caches.match('./index.html')))
  );
});
