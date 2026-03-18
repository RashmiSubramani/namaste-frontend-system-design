const CACHE_NAME = "demo/v7";

const CACHE_FILES = [
  "./index.html",
  "./style.css",
  "./photo.png",
  "./script.js",
];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      // open a cache and add all files to it
      cache.addAll(CACHE_FILES); // cache all files that need to be cached so that they are available offline. can be seen in cache storage in devtools
      //Whenever we load the page for the first time, service worker is installed and files are cached. the next time we go offline, these files will be served from cache
    })
  );
});

self.addEventListener("activate", (e) => {
  // we can have multiple caches if we update our CACHE_NAME to a new version in cache storage
  // Clean up useless cache
  e.waitUntil(
    caches.keys().then((keyList) => {
      //suppose we want to delete only 2 keys, cache.delete will return a promise. But here we have multiple keys to delete. So, we need to use Promise.all to wait for all promises to be resolved
      return Promise.all(
        keyList.map((key) => {
          if (key != CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    })
  );
});

self.addEventListener("fetch", (e) => {
  // Offline exprience
  // Whenever a file is requested,
  // 1. check if it is in cache. If yes, serve it from cache. Else, fetch it from network --> BAD approach. WHY ? If we update the html/css/js files and deploy it, still the old cached files will be served. So, user will not see the updated content. the updated version will not be there in cache. Cache will never be updated in this approach.
  // 1. fetch from network, update my cache 2. cache as a fallback if network fails --> GOOD approach
  // if network is not available and cache is also not available, then it will fail and show dinosaur game

  //whenever a fetch request is made, respond with the following logic
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        // update my cache
        const cloneData = res.clone(); //server response can be used only once. So, we need to clone it to use it in cache and also return it to browser
        caches.open(CACHE_NAME).then((cache) => {
          //e.request --> request for index.html/style.css/script.js/photo.png
          cache.put(e.request, cloneData); //update cache files with the latest response from server
        });
        console.log("returning from network");
        return res;
      })
      .catch(() => {
        console.log("returning from cache");
        return caches.match(e.request).then((file) => file); // if fetch fails (ie. network is not available), then serve files from cache by checking if the requested file is present in cache
      })
  );
});
