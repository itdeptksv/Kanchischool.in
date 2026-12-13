const CACHE_PREFIX = 'kanchi-digital-hub-';
const CACHE_VERSION = 'v4';
const SHELL_CACHE = `${CACHE_PREFIX}shell-${CACHE_VERSION}`;
const STATIC_CACHE = `${CACHE_PREFIX}static-${CACHE_VERSION}`;
const SCOPE_URL = new URL(self.registration.scope);
const APP_URL = (path) => new URL(path, SCOPE_URL).href;
const INDEX_URL = APP_URL('index.html');
const ASSET_MANIFEST_URL = APP_URL('asset-manifest.json');
const STATIC_PATH = new URL('static/', SCOPE_URL).pathname;

const APP_SHELL_FILES = [
  '',
  'index.html',
  'manifest.json',
  'favicon-v2.ico',
  'favicon-v2.png',
  'Kanchi_Sankara_Logo_Intro.mp4',
  'kanchi-sankara-schools-logo-v2.png',
  'icons/icon-192-v2.png',
  'icons/icon-512-v2.png',
  'icons/icon-512-maskable-v2.png',
  'icons/apple-touch-icon-v2.png',
];
const APP_SHELL_URLS = APP_SHELL_FILES.map(APP_URL);
const OPTIONAL_PUBLIC_ASSET_URLS = [
  'background1.jpeg',
].map(APP_URL);
const PUBLIC_ASSET_URLS = new Set([
  ...APP_SHELL_FILES.filter((path) => (
    path.startsWith('icons/') ||
    path === 'favicon-v2.ico' ||
    path === 'favicon-v2.png' ||
    path === 'Kanchi_Sankara_Logo_Intro.mp4' ||
    path === 'kanchi-sankara-schools-logo-v2.png'
  )).map(APP_URL),
  ...OPTIONAL_PUBLIC_ASSET_URLS,
]);

async function cacheOptionalPublicAssets(cache) {
  await Promise.all(OPTIONAL_PUBLIC_ASSET_URLS.map(async (url) => {
    try {
      const response = await fetch(url, { cache: 'no-store' });
      if (response.ok && response.type === 'basic') {
        await cache.put(url, response);
      }
    } catch (error) {
      console.warn('Unable to precache an optional app image:', url, error);
    }
  }));
}

function isCacheableStaticAsset(url) {
  if (PUBLIC_ASSET_URLS.has(url.href)) {
    return true;
  }

  return url.pathname.startsWith(STATIC_PATH) && /\.(css|js)$/.test(url.pathname);
}

async function cacheBuildAssets(cache) {
  try {
    const response = await fetch(ASSET_MANIFEST_URL, { cache: 'no-store' });
    if (!response.ok) {
      throw new Error(`Asset manifest request failed with status ${response.status}`);
    }

    const manifest = await response.json();
    const assetUrls = Object.values(manifest.files || {})
      .filter((path) => /\.(css|js)$/.test(path))
      .map((path) => new URL(path, SCOPE_URL))
      .filter((url) => url.origin === SCOPE_URL.origin && url.pathname.startsWith(STATIC_PATH));

    await Promise.all(assetUrls.map(async (url) => {
      try {
        const assetResponse = await fetch(url.href, { cache: 'no-store' });
        if (assetResponse.ok && assetResponse.type === 'basic') {
          await cache.put(url.href, assetResponse);
        }
      } catch (error) {
        console.warn('Unable to refresh a cached app asset:', url.href, error);
      }
    }));
  } catch (error) {
    console.warn('Unable to read the app asset manifest:', error);
  }
}

async function refreshAppShell() {
  const cache = await caches.open(SHELL_CACHE);

  await Promise.all([...APP_SHELL_URLS, ...OPTIONAL_PUBLIC_ASSET_URLS].map(async (url) => {
    try {
      const response = await fetch(url, { cache: 'no-store' });
      if (response.ok && response.type === 'basic') {
        await cache.put(url, response);
      }
    } catch (error) {
      console.warn('Unable to refresh a cached app shell file:', url, error);
    }
  }));

  await cacheBuildAssets(cache);
}

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(SHELL_CACHE);
    await cache.addAll(APP_SHELL_URLS);
    await cacheOptionalPublicAssets(cache);
    await cacheBuildAssets(cache);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const cacheNames = await caches.keys();
    await Promise.all(cacheNames
      .filter((name) => name.startsWith(CACHE_PREFIX) && name !== SHELL_CACHE && name !== STATIC_CACHE)
      .map((name) => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'REFRESH_APP_SHELL') {
    event.waitUntil(refreshAppShell());
  }
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') {
    return;
  }

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) {
    return;
  }

  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).catch(async () => {
      const cache = await caches.open(SHELL_CACHE);
      return (await cache.match(INDEX_URL)) || Response.error();
    }));
    return;
  }

  if (!isCacheableStaticAsset(url)) {
    return;
  }

  event.respondWith((async () => {
    try {
      const response = await fetch(request);
      if (response.ok && response.type === 'basic') {
        const cache = await caches.open(STATIC_CACHE);
        await cache.put(request, response.clone());
      }
      return response;
    } catch (error) {
      const cachedResponse = await caches.match(request);
      if (cachedResponse) {
        return cachedResponse;
      }
      console.warn('App asset is unavailable while offline:', request.url, error);
      return Response.error();
    }
  })());
});
