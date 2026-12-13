/* RX News - Settings */

const RXSettings = {
  theme: localStorage.getItem("rx-theme") || "light",

  setTheme(theme) {
    if (!["light", "dark"].includes(theme)) return;

    this.theme = theme;
    localStorage.setItem("rx-theme", theme);
    document.documentElement.dataset.theme = theme;
  },

  init() {
    this.setTheme(this.theme);
  }
};

RXSettings.init();
