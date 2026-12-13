/* =================================
   RX NEWS - SETTINGS MANAGER
================================= */

const RXSettings = {
  defaults: {
    theme: "light",
    fontSize: "normal",
    notifications: true
  },

  get(key) {
    try {
      const saved = JSON.parse(
        localStorage.getItem("rx-settings") || "{}"
      );

      return saved[key] ?? this.defaults[key];
    } catch {
      return this.defaults[key];
    }
  },

  set(key, value) {
    if (!(key in this.defaults)) return;

    try {
      const saved = JSON.parse(
        localStorage.getItem("rx-settings") || "{}"
      );

      saved[key] = value;

      localStorage.setItem(
        "rx-settings",
        JSON.stringify(saved)
      );

      this.apply();
    } catch {
      console.warn("RX Settings could not be saved.");
    }
  },

  apply() {
    const theme = this.get("theme");

    document.documentElement.dataset.theme = theme;

    document.documentElement.dataset.fontSize =
      this.get("fontSize");
  },

  init() {
    this.apply();
  }
};

RXSettings.init();
