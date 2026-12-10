// H&S on Command: the site's front page needs no service worker.
// The company app that used to live at the site root is now in its own folder with its own worker. This replaces the old
// root worker on phones and laptops that had it: it clears the old app copy, stops its notifications (the app
// subscribes again from its folder the next time it opens) and removes itself.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('hsoc-app-v')) await caches.delete(k);
  try { const s = await self.registration.pushManager.getSubscription(); if (s) await s.unsubscribe(); } catch {}
  await self.registration.unregister();
})()));
