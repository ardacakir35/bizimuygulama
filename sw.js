self.addEventListener('push',e=>{
  const d=e.data.json();
  e.waitUntil(self.registration.showNotification(d.baslik,{body:d.metin}));
});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  e.waitUntil(clients.openWindow('./'));
});
