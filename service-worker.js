let messageCount = 0;

// Service worker lifecycle: installation
self.addEventListener('install', (event) => {
  console.log('Service Worker: Installed');
  // The 'install' event is fired when the worker is first registered or updated.
  // It's a good place to pre-cache assets, but not for long-term state.
  event.waitUntil(Promise.resolve()); // Prevent immediate termination
});

// Service worker lifecycle: activation
self.addEventListener('activate', (event) => {
  console.log('Service Worker: Activated');
  // The 'activate' event is fired when the worker becomes active.
  // It's often used to clean up old caches or manage clients.
  event.waitUntil(Promise.resolve()); // Prevent immediate termination
});

// Service worker lifecycle: message handling (demonstrates state loss)
self.addEventListener('message', (event) => {
  // This event listener is triggered when a message is sent from a client (e.g., a web page).
  // The service worker's state is NOT guaranteed to persist between these events.
  messageCount++;
  console.log(`Service Worker: Received message #${messageCount}`);
  console.log('Service Worker: Current message count (may be reset):', messageCount);

  // Send a response back to the client.
  event.ports[0].postMessage({ receivedCount: messageCount });
});

// Service worker lifecycle: fetch handling (demonstrates event-driven nature)
self.addEventListener('fetch', (event) => {
  console.log('Service Worker: Fetching', event.request.url);
  // The 'fetch' event is fired whenever the service worker intercepts a network request.
  // This is the primary way to handle network requests in Manifest V3.
  // The worker might be terminated and restarted between fetch events.
  event.respondWith(fetch(event.request));
});

// Example of how a client page would communicate:
/*
// In your main script (e.g., background.js or content script):
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/service-worker.js')
    .then(function(registration) {
      console.log('Service Worker Registered!', registration);

      // Send a message to the service worker
      const messageChannel = new MessageChannel();
      messageChannel.port1.onmessage = (event) => {
        console.log('Message from Service Worker:', event.data);
      };
      navigator.serviceWorker.controller.postMessage('Hello from client!', [messageChannel.port2]);
    })
    .catch(function(err) {
      console.log('Service Worker Registration Failed:', err);
    });
}
*/
