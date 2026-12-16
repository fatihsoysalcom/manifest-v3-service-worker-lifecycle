# Manifest V3 Service Worker Lifecycle

This example demonstrates the event-driven nature and potential state loss of Manifest V3 service workers. It logs lifecycle events and shows how a message counter is not reliably preserved across worker terminations.

## Language

`javascript`

## How to Run

1. Save the code as `service-worker.js`. 2. Create an `index.html` file with JavaScript to register this service worker and send messages. 3. Serve these files from a local web server.

## Original Article

This example accompanies the Turkish article: [Manifest V3 Worker'lar Neden Her Şeyi Unutuyor? Hafızasız Tasarımın Sırları](https://fatihsoysal.com/blog/manifest-v3-workerlar-neden-her-seyi-unutuyor-hafizasiz-tasarimin-sirlari/).

## License

MIT — see [LICENSE](LICENSE).
