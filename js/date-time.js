const PersianDateTime = {
  getDate() {
    return new Intl.DateTimeFormat("fa-IR", {
      year: "numeric",
      month: "long",
      day: "numeric"
    }).format(new Date());
  },

  getTime() {
    return new Intl.DateTimeFormat("fa-IR", {
      hour: "2-digit",
      minute: "2-digit"
    }).format(new Date());
  },

  render() {
    const element = document.getElementById("current-date");
    if (!element) return;

    element.textContent =
      ${this.getDate()} | ${this.getTime()};
  },

  init() {
    this.render();
    setInterval(() => this.render(), 60000);
  }
};

window.PersianDateTime = PersianDateTime;
