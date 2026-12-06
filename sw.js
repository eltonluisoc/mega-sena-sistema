// O site mudou para https://boloesselecionados.github.io. Este service
// worker substitui o antigo nos aparelhos que já tinham o site salvo:
// apaga os caches velhos e se desliga, para o redirecionamento funcionar.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    for (const nome of await caches.keys()) await caches.delete(nome);
    await self.registration.unregister();
    for (const cliente of await self.clients.matchAll({ type: 'window' })) cliente.navigate(cliente.url);
  })());
});
