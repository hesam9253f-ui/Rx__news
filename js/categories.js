const NewsCategories = {
  render() {
    const container = document.getElementById("main-content");
    if (!container) return;

    const categories =
      typeof NewsData !== "undefined"
        ? NewsData.categories
        : [];

    container.innerHTML = `
      <section class="categories-page">
        <h2>دسته‌بندی اخبار</h2>
        <div class="categories-list" id="categories-list"></div>
      </section>
    `;

    const list = document.getElementById("categories-list");

    if (!categories.length) {
      list.innerHTML = `
        <div class="empty-state">
          <p>هنوز دسته‌بندی‌ای ثبت نشده است.</p>
        </div>
      `;
      return;
    }

    categories.forEach(category => {
      const button = document.createElement("button");
      button.className = "category-item";
      button.textContent = category.name || category;
      button.addEventListener("click", () => {
        const name = category.name || category;
        const articles = NewsData.getByCategory(name);

        container.innerHTML = `
          <section>
            <h2>${name}</h2>
            <div id="category-news-list"></div>
          </section>
        `;

        const newsList =
          document.getElementById("category-news-list");

        if (typeof NewsRenderer !== "undefined") {
          NewsRenderer.render(articles, newsList);
        }
      });

      list.appendChild(button);
    });
  }
};

window.NewsCategories = NewsCategories;
