const NewsRefresh = {
  startY: 0,
  refreshing: false,

  init() {
    const container = document.getElementById("main-content");
    if (!container) return;

    container.addEventListener("touchstart", event => {
      if (container.scrollTop === 0) {
        this.startY = event.touches[0].clientY;
      }
    }, { passive: true });

    container.addEventListener("touchend", event => {
      const endY = event.changedTouches[0].clientY;
      const distance = endY - this.startY;

      if (distance > 90 && container.scrollTop === 0) {
        this.refresh();
      }

      this.startY = 0;
    }, { passive: true });
  },

  async refresh() {
    if (this.refreshing) return;

    this.refreshing = true;

    try {
      window.dispatchEvent(
        new CustomEvent("rx:refresh")
      );
    } finally {
      this.refreshing = false;
    }
  }
};

window.NewsRefresh = NewsRefresh;
