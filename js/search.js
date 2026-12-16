const NewsSearch = {
  search(query) {
    if (typeof NewsData === "undefined") return [];

    const text = String(query || "").trim();

    if (!text) return [];

    return NewsData.search(text);
  },

  render(query) {
    const container = document.getElementById("main-content");
    if (!container) return;

    const results = this.search(query);

    if (!query.trim()) {
      container.innerHTML = `
        <div class="empty-state">
          <h2>جست‌وجوی اخبار</h2>
          <p>عبارت موردنظر را جست‌وجو کنید.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = `
      <section class="search-results">
        <h2>نتایج جست‌وجو</h2>
        <p>تعداد نتایج: ${results.length}</p>
        <div id="search-result-list"></div>
      </section>
    `;

    const list = document.getElementById("search-result-list");

    if (results.length === 0) {
      list.innerHTML = `
        <div class="empty-state">
          <p>خبری پیدا نشد.</p>
        </div>
      `;
      return;
    }

    if (typeof NewsRenderer !== "undefined") {
      NewsRenderer.render(results, list);
    }
  }
};

window.NewsSearch = NewsSearch;
