// Recibe el aviso de venta aunque la app esté cerrada. No guarda pedidos ni datos de clientas en el celular.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => {
  let a = {}; try { a = e.data.json(); } catch (x) {}
  e.waitUntil(self.registration.showNotification(a.titulo || '🛍️ Nueva venta en tu página', { body: a.texto || 'Abre la app para verla.', icon: 'icono-192.png', tag: a.id ? 'WEB-' + a.id : 'prueba', data: { id: a.id || '' } }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const u = '/pedidos/' + (e.notification.data.id ? '#' + e.notification.data.id : '');
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => { const c = cs.find(c => c.url.includes('/pedidos/')); return c ? c.focus().then(() => c.postMessage({ abrir: e.notification.data.id })) : self.clients.openWindow(u); }));
});
