const NewsFilter = {
  filter(articles, options = {}) {
    if (!Array.isArray(articles)) return [];

    let result = [...articles];

    if (options.category) {
      result = result.filter(article =>
        article.category === options.category
      );
    }

    if (options.source) {
      result = result.filter(article =>
        article.source === options.source
      );
    }

    if (options.featured === true) {
      result = result.filter(article =>
        article.featured === true
      );
    }

    if (options.breaking === true) {
      result = result.filter(article =>
        article.breaking === true
      );
    }

    return result;
  },

  latest(articles) {
    if (!Array.isArray(articles)) return [];

    return [...articles].sort((a, b) =>
      new Date(b.date  0) - new Date(a.date  0)
    );
  }
};

window.NewsFilter = NewsFilter;
