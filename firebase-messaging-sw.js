importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyDmLZlx6M6AuMkvaF2UELSqZjDoDgXww7A",
  authDomain: "sternsingen-d4212.firebaseapp.com",
  databaseURL: "https://sternsingen-d4212-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "sternsingen-d4212",
  storageBucket: "sternsingen-d4212.firebasestorage.app",
  messagingSenderId: "22843011443",
  appId: "1:22843011443:web:e23afdbb818edb33101506"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const n = (payload && payload.notification) || {};
  const d = (payload && payload.data) || {};
  const title = n.title || d.title || "Sternsinger-Chat";
  const body = n.body || d.body || "Neue Nachricht";
  const tag = d.tag || "ga27-chat-push";

  return self.registration.showNotification(title, {
    body,
    tag,
    renotify: true,
    silent: false,
    vibrate: [140, 60, 160],
    data: { url: d.url || "./index.html" }
  });
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const targetUrl = (event.notification && event.notification.data && event.notification.data.url) || "./index.html";
  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then((windowClients) => {
      for (const client of windowClients) {
        if ("focus" in client) return client.focus();
      }
      if (clients.openWindow) return clients.openWindow(targetUrl);
    })
  );
});
