/* RX News - News Data */

const RXNewsData = {
  articles: [],

  categories: [
    { id: "politics", title: "سیاست" },
    { id: "economy", title: "اقتصاد" },
    { id: "technology", title: "فناوری" },
    { id: "sports", title: "ورزش" },
    { id: "science", title: "علم و دانش" },
    { id: "culture", title: "فرهنگ و هنر" }
  ],

  getAll() {
    return this.articles;
  },

  getByCategory(category) {
    return this.articles.filter(
      article => article.category === category
    );
  },

  search(query) {
    const term = query.trim().toLowerCase();

    if (!term) return [];

    return this.articles.filter(article =>
      article.title.toLowerCase().includes(term)
    );
  }
};
