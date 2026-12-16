// MightBoard offline cache. tool/build_web.sh fills in the version and the
// file list; a new build changes this file, so the browser installs the new
// worker and drops the old cache.
const VERSION = 'v0.9.0-2-gbd6a9fa';
const PRECACHE = ["./", "assets/AssetManifest.bin", "assets/AssetManifest.bin.json", "assets/FontManifest.json", "assets/assets/battlefields.json", "assets/assets/battlefields/ogn-275.webp", "assets/assets/battlefields/ogn-276.webp", "assets/assets/battlefields/ogn-277.webp", "assets/assets/battlefields/ogn-278.webp", "assets/assets/battlefields/ogn-279.webp", "assets/assets/battlefields/ogn-280.webp", "assets/assets/battlefields/ogn-281.webp", "assets/assets/battlefields/ogn-282.webp", "assets/assets/battlefields/ogn-283.webp", "assets/assets/battlefields/ogn-284.webp", "assets/assets/battlefields/ogn-285.webp", "assets/assets/battlefields/ogn-286.webp", "assets/assets/battlefields/ogn-287.webp", "assets/assets/battlefields/ogn-288.webp", "assets/assets/battlefields/ogn-289.webp", "assets/assets/battlefields/ogn-290.webp", "assets/assets/battlefields/ogn-291.webp", "assets/assets/battlefields/ogn-292.webp", "assets/assets/battlefields/ogn-293.webp", "assets/assets/battlefields/ogn-294.webp", "assets/assets/battlefields/ogn-295.webp", "assets/assets/battlefields/ogn-296.webp", "assets/assets/battlefields/ogn-297.webp", "assets/assets/battlefields/ogn-298.webp", "assets/assets/battlefields/rad-157.webp", "assets/assets/battlefields/rad-158.webp", "assets/assets/battlefields/rad-159.webp", "assets/assets/battlefields/rad-160.webp", "assets/assets/battlefields/rad-161.webp", "assets/assets/battlefields/rad-162.webp", "assets/assets/battlefields/rad-163.webp", "assets/assets/battlefields/rad-164.webp", "assets/assets/battlefields/rad-165.webp", "assets/assets/battlefields/rad-166.webp", "assets/assets/battlefields/sfd-207.webp", "assets/assets/battlefields/sfd-208.webp", "assets/assets/battlefields/sfd-209.webp", "assets/assets/battlefields/sfd-210.webp", "assets/assets/battlefields/sfd-211.webp", "assets/assets/battlefields/sfd-212.webp", "assets/assets/battlefields/sfd-213.webp", "assets/assets/battlefields/sfd-214.webp", "assets/assets/battlefields/sfd-215.webp", "assets/assets/battlefields/sfd-216.webp", "assets/assets/battlefields/sfd-217.webp", "assets/assets/battlefields/sfd-218.webp", "assets/assets/battlefields/sfd-219.webp", "assets/assets/battlefields/sfd-220.webp", "assets/assets/battlefields/sfd-221.webp", "assets/assets/battlefields/unl-205.webp", "assets/assets/battlefields/unl-206.webp", "assets/assets/battlefields/unl-207.webp", "assets/assets/battlefields/unl-208.webp", "assets/assets/battlefields/unl-209.webp", "assets/assets/battlefields/unl-210.webp", "assets/assets/battlefields/unl-211.webp", "assets/assets/battlefields/unl-212.webp", "assets/assets/battlefields/unl-213.webp", "assets/assets/battlefields/unl-214.webp", "assets/assets/battlefields/unl-215.webp", "assets/assets/battlefields/unl-216.webp", "assets/assets/battlefields/unl-217.webp", "assets/assets/battlefields/unl-218.webp", "assets/assets/battlefields/unl-219.webp", "assets/assets/battlefields/unl-t01.webp", "assets/assets/battlefields/unl-t03.webp", "assets/assets/battlefields/ven-157.webp", "assets/assets/battlefields/ven-158.webp", "assets/assets/battlefields/ven-159.webp", "assets/assets/battlefields/ven-160.webp", "assets/assets/battlefields/ven-161.webp", "assets/assets/battlefields/ven-162.webp", "assets/assets/battlefields/ven-163.webp", "assets/assets/battlefields/ven-164.webp", "assets/assets/battlefields/ven-165.webp", "assets/assets/battlefields/ven-166.webp", "assets/fonts/MaterialIcons-Regular.otf", "assets/fonts/fallback/Roboto-Regular.ttf", "assets/packages/material_ui/shaders/ink_sparkle.frag", "assets/packages/wakelock_plus/assets/no_sleep.js", "assets/shaders/ink_sparkle.frag", "assets/shaders/stretch_effect.frag", "favicon.png", "flutter.js", "flutter_bootstrap.js", "icons/Icon-192.png", "icons/Icon-512.png", "icons/Icon-maskable-192.png", "icons/Icon-maskable-512.png", "icons/apple-touch-icon.png", "main.dart.js", "manifest.json", "version.json"];
const CACHE = `mightboard-${VERSION}`;

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    // Bypass the HTTP cache so a deploy never mixes old and new files.
    await cache.addAll(PRECACHE.map((url) => new Request(url, { cache: 'reload' })));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith('mightboard-') && key !== CACHE) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});

// Cache first: the app works the same offline. Files that are not
// precached (the rendering engine the browser picked) are kept on first use.
self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    // Every launch, with or without a query, is the same page.
    const key = request.mode === 'navigate' ? './' : request;
    const hit = await cache.match(key, { ignoreSearch: true });
    if (hit) return hit;
    const response = await fetch(request);
    if (response.ok && response.type === 'basic') cache.put(key, response.clone());
    return response;
  })());
});
