/* 서비스워커: 인터넷이 약하거나 없어도 앱이 열리게 저장(캐시)
   - index.html: 인터넷 먼저(최신 버전 우선), 안 되면 저장본
   - 글꼴·획순 데이터(jsdelivr, Google Fonts): 저장본 먼저, 뒤에서 새로 받아 갱신
   앱 파일 구성을 바꾸면 VERSION 숫자를 올릴 것 */
const VERSION = 'hanja-v4.7-ko-strokes-erase';
const CORE = ['./', './index.html', './manifest.webmanifest',
  './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png', './icons/icon-maskable-512.png', './icons/haein-placeholder.svg', './strokes/base-ko-v1.json'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(k => k.startsWith('hanja-') && k !== VERSION).map(k => caches.delete(k))
  )).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (req.mode === 'navigate' || (url.origin === location.origin && url.pathname.endsWith('.html'))) {
    e.respondWith(fetch(req).then(res => {
      if (!res.ok) throw new Error('Navigation failed'); const copy = res.clone(); caches.open(VERSION).then(c => c.put('./index.html', copy)); return res;
    }).catch(() => caches.match('./index.html').then(r => r || caches.match('./'))));
    return;
  }
  const ext = /(^|\.)(jsdelivr\.net|googleapis\.com|gstatic\.com)$/.test(url.hostname);
  if (url.origin === location.origin || ext) {
    e.respondWith(caches.open(VERSION).then(c => c.match(req).then(hit => {
      const net = fetch(req).then(res => {
        if (res && (res.ok || res.type === 'opaque')) c.put(req, res.clone());
        return res;
      }).catch(() => hit);
      return hit || net;
    })));
  }
});
