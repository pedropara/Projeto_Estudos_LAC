// Portal LAC — Service Worker para uso Offline na Bancada e no Celular
const CACHE_NAME = "lac-portal-v4";

const APP_SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./assets/css/styles.css",
  "./assets/js/docs-bundle.js",
  "./assets/js/atlas-data.js",
  "./assets/js/study-content.js",
  "./assets/js/app.js",
  "./assets/icons/icon.svg",
  "./assets/icons/icon-192.png",
  "./assets/icons/icon-512.png",
  "./assets/pre_analitico/escala_hil_soro.svg",
  "./assets/pre_analitico/sequencia_tubos_vacuo.svg",
  "./assets/pre_analitico/urocultura_contagem.svg",
  "./assets/tecnicas/camara_neubauer_mapa.svg",
  "./assets/tecnicas/esfregaco_sanguineo_zonas.svg",
  "./assets/tecnicas/metodos_epf_bancada.svg",
  "./assets/tecnicas/vdrl_diluicao_prozona.svg",
  "./assets/tecnicas/vhs_westergren_passo_a_passo.svg"
];

const IMAGE_EXT_RE = /\.(jpe?g|png|svg|webp)$/i;

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Imagens (fotos do atlas, pré-analítico, técnicas e ícones): Cache-First
  if (IMAGE_EXT_RE.test(url.pathname)) {
    event.respondWith(
      caches.open(CACHE_NAME).then((cache) =>
        cache.match(req).then((cached) => {
          if (cached) return cached;
          return fetch(req).then((response) => {
            if (response && response.ok) {
              cache.put(req, response.clone());
            }
            return response;
          });
        })
      )
    );
    return;
  }

  // Documentos, scripts e estilos: Stale-While-Revalidate com fallback para index.html
  event.respondWith(
    caches.open(CACHE_NAME).then((cache) =>
      cache.match(req).then((cached) => {
        const networkPromise = fetch(req)
          .then((response) => {
            if (response && response.ok) {
              cache.put(req, response.clone());
            }
            return response;
          })
          .catch(() => {
            if (cached) return cached;
            if (req.mode === "navigate") {
              return cache.match("./index.html");
            }
            return Response.error();
          });

        return cached || networkPromise;
      })
    )
  );
});
