// Check if service worker is supported by our browser
if (navigator.serviceWorker) {
  // Register the service worker
  navigator.serviceWorker
    .register("./sw.js", {
      scope: "./", //service worker will control all the files in the root directory
    })
    .then((res) => {
      console.log("Service worker registered successfully");
    })
    .catch((err) => {
      console.log("Error registering service worker", err);
    });
}
