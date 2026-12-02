// Service Worker แบบเรียบง่าย (ใช้เพื่อให้ Chrome อนุญาตติดตั้งเป็นแอป)
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  // ส่งต่อไปยังเครือข่ายตามปกติ ไม่แคชข้อมูล เพื่อให้ข้อมูลจาก Apps Script สดใหม่เสมอ
  e.respondWith(fetch(e.request));
});
