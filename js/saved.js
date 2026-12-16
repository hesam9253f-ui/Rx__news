const SavedNews = {
  getAll() {
    if (typeof Storage === "undefined") return [];
    return Storage.getSaved();
  },

  render() {
    const container = document.getElementById("main-content");
    if (!container) return;

    const articles = this.getAll();

    container.innerHTML = `
      <section class="saved-news">
        <h2>خبرهای ذخیره‌شده</h2>
        <div id="saved-news-list"></div>
      </section>
    `;

    const list = document.getElementById("saved-news-list");

    if (articles.length === 0) {
      list.innerHTML = `
        <div class="empty-state">
          <h3>هنوز خبری ذخیره نکرده‌اید</h3>
          <p>خبرهای موردعلاقه‌تان اینجا نمایش داده می‌شوند.</p>
        </div>
      `;
      return;
    }

    if (typeof NewsRenderer !== "undefined") {
      NewsRenderer.render(articles, list);
    }
  }
};

window.SavedNews = SavedNews;
