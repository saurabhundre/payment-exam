'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"flutter_bootstrap.js": "33d6aad2488db2bb96d275655daea218",
"version.json": "70373430f94f784213d807efc087fb8c",
"index.html": "cb28b4446a124365fff0cc891d7f5f0c",
"/": "cb28b4446a124365fff0cc891d7f5f0c",
"main.dart.js": "e7928b34a62b3225aca2a24ad4a95be7",
"flutter.js": "83d881c1dbb6d6bcd6b42e274605b69c",
"favicon.png": "ee6b1008ac72c2fecbddc3e0c0f72839",
"icons/Icon-192.png": "c69ec9733787f7cd4af1e2dbce139237",
"icons/Icon-maskable-192.png": "c69ec9733787f7cd4af1e2dbce139237",
"icons/Icon-maskable-512.png": "62798e46bea2752ef9360858a24c9195",
"icons/Icon-512.png": "62798e46bea2752ef9360858a24c9195",
"manifest.json": "36c7d65c54c94828deca16110b50f881",
"assets/AssetManifest.json": "fe1b0c6e72dc51d4dfc9881c6f762a74",
"assets/NOTICES": "dd50604ecdcfb50bf406198c545ae1b9",
"assets/FontManifest.json": "dc3d03800ccca4601324923c0b1d6d57",
"assets/AssetManifest.bin.json": "d0aff13b4b3617871a660550f38c7e33",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"assets/AssetManifest.bin": "2258b45890b4c5cb8a3496a7c1980c87",
"assets/fonts/MaterialIcons-Regular.otf": "539e75d5b3e0681330467bdd0e040396",
"assets/assets/RRB.png": "575075f0b0337500e49e464ebb365024",
"assets/assets/payment-scroll-testimonials.png": "46c1914ddbbf6a55386f8ad65f196296",
"assets/assets/app-logo.png": "263e63cd1e41b4e8dce59330ccea606c",
"assets/assets/one-to-one.png": "511c59723ccf19e5194808206d31fafe",
"assets/assets/aaims.png": "832319e93e66a0171a068430aab84de3",
"assets/assets/rapid_revision_lectures.png": "3a053793bc1a3bd15ae11fc0c2fbad60",
"assets/assets/clinically_integrated_videos.png": "f4b4c0ab501d698f7652cceb8bf04591",
"assets/assets/pyqs.png": "b2b2039fdfe079305c9a5eecc1e79426",
"assets/assets/GOLD_edition_lectures.png": "b0d3da40af64507d17017668da281b11",
"assets/assets/ruhs.png": "8c94cde792c7644793226e1224306512",
"assets/assets/video.png": "1ecc32c2dc0516c9015a174c2641e78c",
"assets/assets/yellow_border.svg": "2a1595997019be6b897f83ffc8361d8f",
"assets/assets/subject_tests.png": "0f541febca70b44c14326c55a5bfb5e1",
"assets/assets/norcet12.png": "3ff15bf496634126a133bfcb92e5d326",
"assets/assets/qbank.png": "a6ae4cea94a535049c9434f35b41357c",
"assets/assets/norcet11.png": "3ff15bf496634126a133bfcb92e5d326",
"assets/assets/video_lectures.png": "f7791baea0076623e43393aa963fa15c",
"assets/assets/chat.png": "e61d4f803b33b4231210c9df19eea7a6",
"assets/assets/rating.png": "0a43170481c433325528ddaa8286510c",
"canvaskit/skwasm.js": "ea559890a088fe28b4ddf70e17e60052",
"canvaskit/skwasm.js.symbols": "e72c79950c8a8483d826a7f0560573a1",
"canvaskit/canvaskit.js.symbols": "bdcd3835edf8586b6d6edfce8749fb77",
"canvaskit/skwasm.wasm": "39dd80367a4e71582d234948adc521c0",
"canvaskit/chromium/canvaskit.js.symbols": "b61b5f4673c9698029fa0a746a9ad581",
"canvaskit/chromium/canvaskit.js": "8191e843020c832c9cf8852a4b909d4c",
"canvaskit/chromium/canvaskit.wasm": "f504de372e31c8031018a9ec0a9ef5f0",
"canvaskit/canvaskit.js": "728b2d477d9b8c14593d4f9b82b484f3",
"canvaskit/canvaskit.wasm": "7a3f4ae7d65fc1de6a6e7ddd3224bc93"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
