// service worker ขั้นต่ำ: ทำให้ติดตั้งเป็นแอปได้ + เปิดหน้าล่าสุดได้เมื่อเน็ตหลุด
// เครือข่ายก่อนเสมอ (อัปเดตเว็บแล้วเห็นของใหม่ทันที) ใช้แคชเฉพาะตอนออฟไลน์ ไม่แคชไฟล์ดาวน์โหลด/API
const PREFIX = 'misa-studio-subthai:'+self.registration.scope;
const V = PREFIX+':25-playroom3';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith(PREFIX+':') && k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin || !u.href.startsWith(self.registration.scope) || u.pathname.includes('/downloads/')) return;
  e.respondWith(fetch(r).then(res => { if (res.ok) { const c = res.clone(); caches.open(V).then(ch => ch.put(r, c)); } return res; })
    .catch(() => caches.match(r).then(m => m || Response.error())));
});
