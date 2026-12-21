// みどりの入口：入口のページと絵を手元に写す（アプリ本体＝script.google.com は写さない）
// 2026-12-22 写しを先に出して、裏で新しくする（前は毎回ネットを先に見ていた＝電波が弱い所で待たされた）。新しい版は次に開いた時から
const CACHE = "senmu-v05";
const FILES = ["./", "./index.html", "./manifest.webmanifest", "../icons/midori-senmu-192.png", "../icons/midori-senmu-512.png"];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  // 同じサイトのほかのアプリ（人工計算・KY絵本・人類創世）の写しは消さない＝senmu- で始まる古い物だけ
  e.waitUntil(caches.keys().then((ks) => Promise.all(
    ks.filter((k) => k.startsWith("senmu-") && k !== CACHE).map((k) => caches.delete(k))
  )).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== self.location.origin) return;
  const shin = caches.open(CACHE).then((c) => fetch(e.request, { cache: "no-cache" }).then((r) => { if (r.ok) return c.put(e.request, r.clone()).then(() => r); return r; }));
  e.waitUntil(shin.catch(() => {}));
  e.respondWith(caches.open(CACHE).then((c) => c.match(e.request, { ignoreSearch: e.request.mode === "navigate" })).then((m) => m || shin));
});
