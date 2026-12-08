// 伝票アプリを PWA としてインストールできるようにするための最小限の service worker (2026-12-08)。
// キャッシュはしない（いつも最新の版をネットから読む）。保存ファイルの関連付けは manifest.json の file_handlers。
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));
