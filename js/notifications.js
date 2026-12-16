const NewsNotifications = {
  async requestPermission() {
    if (!("Notification" in window)) {
      return "unsupported";
    }

    const permission = await Notification.requestPermission();
    return permission;
  },

  send(title, message) {
    if (!("Notification" in window)) return false;

    if (Notification.permission !== "granted") {
      return false;
    }

    new Notification(title, {
      body: message,
      icon: "assets/icons/icon-192.png"
    });

    return true;
  }
};

window.NewsNotifications = NewsNotifications;
