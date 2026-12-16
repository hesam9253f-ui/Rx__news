/* RX News - Local Storage */

const RXStorage = {
  get(key, fallback = null) {
    try {
      const value = localStorage.getItem("rx-" + key);
      return value ? JSON.parse(value) : fallback;
    } catch {
      return fallback;
    }
  },

  set(key, value) {
    try {
      localStorage.setItem(
        "rx-" + key,
        JSON.stringify(value)
      );
      return true;
    } catch {
      return false;
    }
  },

  remove(key) {
    localStorage.removeItem("rx-" + key);
  },

  getSavedNews() {
    return this.get("saved-news", []);
  },

  saveNews(article) {
    const saved = this.getSavedNews();

    if (saved.some(item => item.id === article.id)) {
      return false;
    }

    saved.push(article);
    return this.set("saved-news", saved);
  },

  removeSavedNews(id) {
    const saved = this.getSavedNews()
      .filter(item => item.id !== id);

    return this.set("saved-news", saved);
  }
};
