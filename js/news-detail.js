const NewsDetail = {
  show(article) {
    const container = document.getElementById("main-content");

    if (!container) return;

    if (!article) {
      container.innerHTML = `
        <div class="empty-state">
          <h2>خبر پیدا نشد</h2>
          <p>این خبر در دسترس نیست.</p>
        </div>
      `;
      return;
    }

    const date = article.date || "تاریخ نامشخص";
    const source = article.source || "منبع نامشخص";
    const title = article.title || "بدون عنوان";
    const content = article.content || "متن این خبر ثبت نشده است.";

    container.innerHTML = `
      <article class="news-detail">
        <button class="back-button" id="news-back">
          بازگشت
        </button>

        <h1>${this.escape(title)}</h1>

        <div class="news-meta">
          <span>${this.escape(source)}</span>
          <span>${this.escape(date)}</span>
        </div>

        <div class="news-content">
          ${this.escape(content).replace(/\n/g, "<br>")}
        </div>

        <button class="save-news-button" id="save-detail-news">
          ذخیره خبر
        </button>
      </article>
    `;

    document.getElementById("news-back")
      ?.addEventListener("click", () => {
        if (typeof Navigation !== "undefined") {
          Navigation.goTo("home");
        }
      });

    document.getElementById("save-detail-news")
      ?.addEventListener("click", () => {
        if (typeof Storage !== "undefined") {
          Storage.save(article);
          document.getElementById("save-detail-news").textContent =
            "خبر ذخیره شد";
        }
      });
  },

  escape(value) {
    return String(value).replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    })[char]);
  }
};

window.NewsDetail = NewsDetail;
