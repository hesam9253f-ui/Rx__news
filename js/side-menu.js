const SideMenu = {
  items: [
    { title: "خبرهای فوری", page: "breaking" },
    { title: "ویدئوها", page: "videos" },
    { title: "گزارش‌های تصویری", page: "gallery" },
    { title: "تحلیل و بررسی", page: "analysis" },
    { title: "منابع خبری", page: "sources" },
    { title: "آرشیو اخبار", page: "archive" },
    { title: "درباره RX News", page: "about" },
    { title: "ارتباط با ما", page: "contact" }
  ],

  init() {
    const menu = document.getElementById("side-menu");
    if (!menu) return;

    menu.innerHTML = `
      <div class="side-menu-header">
        <h2>RX News</h2>
        <button id="close-side-menu" aria-label="بستن منو">
          ✕
        </button>
      </div>
      <nav class="side-menu-items"></nav>
    `;

    const nav = menu.querySelector(".side-menu-items");

    this.items.forEach(item => {
      const button = document.createElement("button");
      button.textContent = item.title;

      button.addEventListener("click", () => {
        if (typeof Navigation !== "undefined") {
          Navigation.goTo(item.page);
        }
        this.close();
      });

      nav.appendChild(button);
    });

    document.getElementById("close-side-menu")
      .addEventListener("click", () => this.close());
  },

  open() {
    document.getElementById("side-menu")
      ?.classList.add("is-open");
  },

  close() {
    document.getElementById("side-menu")
      ?.classList.remove("is-open");
  }
};

window.SideMenu = SideMenu;
