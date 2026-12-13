export default function registerServiceWorker() {
  if (process.env.NODE_ENV !== 'production' || !('serviceWorker' in navigator)) {
    return;
  }

  window.addEventListener('load', () => {
    const serviceWorkerUrl = `${process.env.PUBLIC_URL}/service-worker.js`;

    navigator.serviceWorker.register(serviceWorkerUrl, { updateViaCache: 'none' })
      .then((registration) => {
        let hasControlledClient = Boolean(navigator.serviceWorker.controller);
        let isRefreshing = false;

        navigator.serviceWorker.addEventListener('controllerchange', () => {
          if (hasControlledClient && !isRefreshing) {
            isRefreshing = true;
            window.location.reload();
          }
          hasControlledClient = true;
        });

        const refreshApp = () => {
          registration.update().catch((error) => {
            console.warn('Unable to check for a service worker update:', error);
          });

          const worker = navigator.serviceWorker.controller || registration.active;
          if (worker) {
            worker.postMessage({ type: 'REFRESH_APP_SHELL' });
          }
        };

        window.addEventListener('online', refreshApp);
        if (navigator.onLine) {
          refreshApp();
        }
      })
      .catch((error) => {
        console.error('Service worker registration failed:', error);
      });
  });
}
