/* RX News - News Renderer */

const RXNewsRenderer = {
  createCard(article) {
    const card = document.createElement("article");
    card.className = "news-card";

    const title = document.createElement("h2");
    title.textContent = article.title || "بدون عنوان";

    const description = document.createElement("p");
    description.textContent = article.description || "";

    const source = document.createElement("span");
    source.className = "news-source";
    source.textContent = article.source || "منبع نامشخص";

    card.append(title, description, source);

    return card;
  },

  render(articles, container) {
    if (!container) return;

    container.replaceChildren();

    if (!articles.length) {
      const empty = document.createElement("p");
      empty.className = "empty-state";
      empty.textContent = "خبری برای نمایش وجود ندارد.";
      container.appendChild(empty);
      return;
    }

    articles.forEach(article => {
      container.appendChild(this.createCard(article));
    });
  }
};
