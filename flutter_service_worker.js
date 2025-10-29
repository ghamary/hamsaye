'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"index.html": "c82c70bb6d6c4976666c8c9e34862e9f",
"/": "c82c70bb6d6c4976666c8c9e34862e9f",
"icons/Icon-192.png": "68e7448fb2dc3d73545f45e10c79e1d5",
"icons/Icon-512.png": "b770710d47d164f73f3f2a41d07cfec5",
"icons/Icon-maskable-192.png": "68e7448fb2dc3d73545f45e10c79e1d5",
"icons/Icon-maskable-512.png": "b770710d47d164f73f3f2a41d07cfec5",
"main.dart.js": "b78d6b8c8df8891fe514f53022b7a2a3",
"manifest.json": "dd76a9f6c93460890628b465a0be1e35",
"assets/NOTICES": "b471ed82640ba94a35a867c39a8bf4ce",
"assets/fonts/MaterialIcons-Regular.otf": "6dfaa1c1732310b9549a3ac53a91f910",
"assets/fonts/AppGlobalFont.ttf": "741c83916f2b7047b00b789c4677c2c5",
"assets/AssetManifest.bin": "179e1333f6a1912bdb16d05b1ecb1c49",
"assets/AssetManifest.json": "87b657e096698e4832feb04ae4f499fa",
"assets/packages/flutter_map/lib/assets/flutter_map_logo.png": "208d63cc917af9713fc9572bd5c09362",
"assets/packages/wakelock_web/assets/no_sleep.js": "7748a45cd593f33280669b29c2c8919a",
"assets/packages/wakelock_plus/assets/no_sleep.js": "7748a45cd593f33280669b29c2c8919a",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "391ff5f9f24097f4f6e4406690a06243",
"assets/packages/apt_icons/lib/fonts/font-awesome-4-7.ttf": "f535dd1ca3db862ce86fdd043f07029f",
"assets/assets/uploads/stocks/images/hjk.jpg": "1ce655d8f484053912e1eccdd9fdd3a4",
"assets/assets/uploads/stocks/images/walking.jpg": "26f46e69fd7ace783cfd72e39bf44200",
"assets/assets/uploads/stocks/images/pro3.jpg": "0ee2b9eb9f974035f1cd1aaa6c42a2d8",
"assets/assets/uploads/stocks/images/maps-and-flags.png": "1d740ad2a3dca0d7abd45e65739b3d0e",
"assets/assets/uploads/user/iqoyszvacw/t9-2.png": "31f01424540cec6bc6cf5103d865e210",
"assets/assets/uploads/user/iqoyszvacw/t8.png": "6360fb396b47128d6172418d008b1dc4",
"assets/assets/uploads/user/iqoyszvacw/zarinpal.png": "cefc07272a3c906b9d6365ded6874ce1",
"assets/assets/uploads/user/iqoyszvacw/p2s1-3.png": "e6de37b731bfa03c7d85e3fdc6f090db",
"assets/assets/uploads/user/iqoyszvacw/IMG_20250807_131823_949.jpg": "0ef6fe6532f290e68d2c2a4ec8c5754b",
"assets/assets/uploads/user/iqoyszvacw/placeholder.png": "f006939ddf4efd5039c9c5ed3f2911fa",
"assets/assets/uploads/user/iqoyszvacw/Ravi-Regular.ttf": "741c83916f2b7047b00b789c4677c2c5",
"assets/assets/uploads/user/iqoyszvacw/locator.png": "4474c69fafff92a88b0340d26a786722",
"assets/assets/uploads/user/iqoyszvacw/Shop/pay1.png": "18eb418d596dbcfa9e78f8a46c87dbc6",
"assets/assets/uploads/user/iqoyszvacw/splash/hamsaye_03444.png": "8481e4facff3dee353a79bc20caf55a8",
"assets/assets/uploads/user/iqoyszvacw/splash/InShot_20250903_184708163.png": "46872bc2aa2b79364ef4915e8bcac02c",
"assets/assets/uploads/user/iqoyszvacw/splash/hamsaye_03333.png": "276369935e66f5caa5ea8bfcec999c92",
"assets/assets/uploads/user/iqoyszvacw/splash/hamsaye_03222.png": "4ab4400bef6fcb89e0b2212994179ec5",
"assets/assets/uploads/user/iqoyszvacw/t5-1.png": "92a7a1fcbd68c7278b59af1e5b06b53d",
"assets/assets/uploads/user/iqoyszvacw/t3.png": "f18a9a1e16a70f2d06db6d0fbf5d949b",
"assets/assets/uploads/user/iqoyszvacw/t1.png": "ed134d566bdc6c0dab09862a9862717c",
"assets/assets/uploads/user/iqoyszvacw/Menu/Home/hamsaye_039.png": "dab8e5943472e6441c937dd2c6d7891f",
"assets/assets/uploads/user/iqoyszvacw/Menu/Home/hamsaye_038.png": "1f75faa607ed990d8eacb083481c578d",
"assets/assets/uploads/user/iqoyszvacw/Menu/Home/hamsaye_0400.png": "a7bcfc659314046ece216b7a64a280c2",
"assets/assets/uploads/user/iqoyszvacw/Menu/Home/hamsaye_0399.png": "51192a806ffb0b59c5e06027d6af678c",
"assets/assets/uploads/user/iqoyszvacw/Menu/Home/hamsaye_037.png": "243839a4c414a294a37be8c342ac7d2e",
"assets/assets/uploads/user/iqoyszvacw/Menu/Home/hamsaye_0388.png": "396a07938182ae804f551822b47557bc",
"assets/assets/uploads/user/iqoyszvacw/Menu/Home/hamsaye_036.png": "ac9e4c696f682d46cc2b6449ad7c31f9",
"assets/assets/uploads/user/iqoyszvacw/Menu/Home/hamsaye_0377.png": "df84ceeba0fe790b030696de620b8cad",
"assets/assets/uploads/user/iqoyszvacw/Menu/Home/hamsaye_035.png": "eb5c32c05e8ee6909badb9700d4accc0",
"assets/assets/uploads/user/iqoyszvacw/Menu/Account/Level/hamsaye_016.jpg": "a8992a49b1e27e9afe8f4f8b48de9bd4",
"assets/assets/uploads/user/iqoyszvacw/0012.png": "c00818e89ef2734f6daeb34044f66495",
"assets/assets/uploads/user/iqoyszvacw/Credit2.png": "045305dabf4dd291b107770eb0127488",
"assets/assets/uploads/user/iqoyszvacw/t8-1.png": "8ecde4ad8cc97a4221fbead22ec415cf",
"assets/assets/uploads/user/iqoyszvacw/icom.png": "7d7cb991fa540e80f639d6a9a1ee0b58",
"assets/assets/uploads/user/iqoyszvacw/t4.png": "369095e8c635b1780b9f3229ad3604a8",
"assets/assets/uploads/user/iqoyszvacw/t7.png": "4f288e20add185e6cb73c6fece110fff",
"assets/assets/uploads/user/iqoyszvacw/t10.png": "65f24991676f76828914ef87786f7d21",
"assets/assets/uploads/user/iqoyszvacw/0016.png": "052b22c078b84d4a27a066dbc5819bc3",
"assets/assets/uploads/user/iqoyszvacw/t9.png": "bf8d06a8555e3f83aa4601209e6c89ca",
"assets/assets/uploads/user/iqoyszvacw/pre-Help/2/hamsaye_004.png": "9cae3a2c0195b79e6f446532bdd3059a",
"assets/assets/uploads/user/iqoyszvacw/pre-Help/2/hamsaye_006.png": "00a60c1a8f0ee290207d9413b7a56ed0",
"assets/assets/uploads/user/iqoyszvacw/pre-Help/2/hamsaye_005.png": "30444a917a4e0aa84a9e25b695282b2c",
"assets/assets/uploads/user/iqoyszvacw/pre-Help/2/hamsaye_007.png": "6ba888b013a75ee16bdb8f0100fb1039",
"assets/assets/uploads/user/iqoyszvacw/pre-Help/2/hamsaye_002.png": "bbf1d09d725eba3690b4f1ca79312c19",
"assets/assets/uploads/user/iqoyszvacw/pre-Help/2/hamsaye_001.png": "8e847c0e5b6ed04eecfacb6d2d22d0d3",
"assets/assets/uploads/user/iqoyszvacw/t2.png": "faacad73a0dc8b1076f7da25a9f13a78",
"assets/assets/uploads/user/iqoyszvacw/t6.png": "b867b0dfd01748d2617fab87b11c9746",
"assets/assets/uploads/user/iqoyszvacw/baner/001111.png": "a8d360647b112e5eb82ee1aef1eaeb91",
"assets/assets/uploads/user/iqoyszvacw/baner/001114.png": "fd5fb31bf2e1e6fddcbbebfe3ae6d08b",
"assets/assets/uploads/user/iqoyszvacw/baner/001115.png": "9992cfc47b87dae481c7adb7c2f324e9",
"assets/assets/uploads/user/iqoyszvacw/baner/001113.png": "ff81b7a6a065e188eb88a8a7cfa54289",
"assets/assets/uploads/user/iqoyszvacw/baner/001110.png": "089ea6d94f2a47203f455e567f47d186",
"assets/shaders/ink_sparkle.frag": "f8b80e740d33eb157090be4e995febdf",
"assets/FontManifest.json": "7610658ae1940839a52904beb3f7ac61",
"canvaskit/skwasm.js": "95f16c6690f955a45b2317496983dbe9",
"canvaskit/canvaskit.wasm": "42df12e09ecc0d5a4a34a69d7ee44314",
"canvaskit/canvaskit.js": "bbf39143dfd758d8d847453b120c8ebb",
"canvaskit/skwasm.worker.js": "51253d3321b11ddb8d73fa8aa87d3b15",
"canvaskit/skwasm.wasm": "1a074e8452fe5e0d02b112e22cdcf455",
"canvaskit/chromium/canvaskit.wasm": "be0e3b33510f5b7b0cc76cc4d3e50048",
"canvaskit/chromium/canvaskit.js": "96ae916cd2d1b7320fff853ee22aebb0",
"favicon.png": "305abc606419a3723ec1102d92b917d9",
"flutter.js": "6fef97aeca90b426343ba6c5c9dc5d4a",
"version.json": "4dc651bf58c1f3fd8cce6093282583e8"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"assets/AssetManifest.json",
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
