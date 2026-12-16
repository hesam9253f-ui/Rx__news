const RXApp = {
  init() {
    this.initModules();
    this.initNavigation();
    this.initMenuButton();
    this.showPage("home");

    console.log("RX News started successfully.");
  },

  initModules() {
    if (window.ConnectionStatus) ConnectionStatus.init();
    if (window.PersianDateTime) PersianDateTime.init();
    if (window.NewsRefresh) NewsRefresh.init();
    if (window.SideMenu) SideMenu.init();
  },

  initNavigation() {
    document.querySelectorAll("[data-page]").forEach(button => {
      button.addEventListener("click", () => {
        const page = button.dataset.page;

        if (window.Navigation) {
          Navigation.goTo(page);
        } else {
          this.showPage(page);
        }
      });
    });

    window.addEventListener("rx:navigate", event => {
      const page = event.detail?.page;
      if (page) this.showPage(page);
    });
  },

  initMenuButton() {
    const button = document.getElementById("menu-button");

    button?.addEventListener("click", () => {
      SideMenu?.open();
    });
  },

  showPage(page) {
    const container = document.getElementById("main-content");
    if (!container) return;

    document.querySelectorAll("[data-page]").forEach(button => {
      button.classList.toggle(
        "active",
        button.dataset.page === page
      );
    });

    switch (page) {
      case "home":
        this.showHome();
        break;

      case "categories":
        NewsCategories?.render();
        break;

      case "search":
        this.showSearch();
        break;

      case "saved":
        SavedNews?.render();
        break;

      case "settings":
        this.showSettings();
        break;

      default:
        this.showPlaceholder(page);
    }
  },

  showHome() {
    const container = document.getElementById("main-content");

    const articles = window.NewsData
      ? NewsData.getAll()
      : [];

    container.innerHTML = `
      <section class="home-page">
        <h2>آخرین اخبار</h2>
        <div id="home-news-list"></div>
      </section>
    `;

    const list = document.getElementById("home-news-list");

    if (!articles.length) {
      list.innerHTML = `
        <div class="empty-state">
          <h3>هنوز خبری منتشر نشده است</h3>
          <p>پس از اتصال منبع خبری، اخبار اینجا نمایش داده می‌شوند.</p>
        </div>
      `;
      return;
    }

    if (window.NewsRenderer) {
      NewsRenderer.render(articles, list);
    }
  },

  showSearch() {
    const container = document.getElementById("main-content");

    container.innerHTML = `
      <section class="search-page">
        <h2>جست‌وجوی اخبار</h2>

        <input
          id="news-search-input"
          type="search"
          placeholder="عنوان یا موضوع خبر..."
          aria-label="جست‌وجوی اخبار"
        >

        <div id="search-results"></div>
      </section>
    `;

    const input = document.getElementById("news-search-input");
    const results = document.getElementById("search-results");

    input.addEventListener("input", () => {
      const articles = NewsSearch
        ? NewsSearch.search(input.value)
        : [];

      results.innerHTML = "";

      if (!input.value.trim()) return;

      if (!articles.length) {
        results.innerHTML = "<p>خبری پیدا نشد.</p>";
        return;
      }

      if (window.NewsRenderer) {
        NewsRenderer.render(articles, results);
      }
    });
  },

  showSettings() {
    const container = document.getElementById("main-content");

    container.innerHTML = `
      <section class="settings-page">
        <h2>تنظیمات</h2>

        <button id="theme-toggle">
          تغییر حالت روشن و تاریک
        </button>
      </section>
    `;

    document.getElementById("theme-toggle")
      ?.addEventListener("click", () => {
        if (window.Settings && Settings.toggleTheme) {
          Settings.toggleTheme();
        }
      });
  },

  showPlaceholder(page) {
    const container = document.getElementById("main-content");

    const titles = {
      breaking: "خبرهای فوری",
      videos: "ویدئوها",
      gallery: "گزارش‌های تصویری",
      analysis: "تحلیل و بررسی",
      sources: "منابع خبری",
      archive: "آرشیو اخبار",
      about: "درباره RX News",
      contact: "ارتباط با ما"
    };

    container.innerHTML = `
      <section class="empty-state">
        <h2>${titles[page] || "این بخش"}</h2>
        <p>این بخش هنوز آماده نشده است.</p>
      </section>
    `;
  }
};

document.addEventListener("DOMContentLoaded", () => {
  RXApp.init();
});

window.RXApp = RXApp;
