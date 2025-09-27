// Service Worker for PWA
const CACHE_NAME = 'drinking-games-v1';
// GitHub Pages 배포를 위한 경로 설정. '/저장소이름/' 형태로 설정합니다.
const REPO_NAME = '/Test_Cursor_2/';

const urlsToCache = [
  REPO_NAME,
  `${REPO_NAME}index.html`,
  `${REPO_NAME}style.css`,
  `${REPO_NAME}script.js`,
  `${REPO_NAME}manifest.json`,
  // 여기에 아이콘 파일들도 추가하면 좋습니다. 예: `${REPO_NAME}icon-192.png`
];

// 설치 이벤트
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('Opened cache');
        return cache.addAll(urlsToCache);
      })
  );
});

// 페치 이벤트 (오프라인 지원)
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        // 캐시에서 찾으면 반환
        if (response) {
          return response;
        }
        return fetch(event.request);
      }
    )
  );
});

// 활성화 이벤트
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            console.log('Deleting old cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});
