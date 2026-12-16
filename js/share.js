const NewsShare = {
  async share(article) {
    if (!article) return;

    const title = article.title || "خبر از RX News";
    const url = article.url || window.location.href;

    if (navigator.share) {
      try {
        await navigator.share({
          title,
          text: title,
          url
        });
        return;
      } catch (error) {
        if (error.name === "AbortError") return;
      }
    }

    try {
      await navigator.clipboard.writeText(
        ${title}\n${url}
      );
      alert("لینک خبر کپی شد.");
    } catch (error) {
      alert("امکان اشتراک‌گذاری در این مرورگر وجود ندارد.");
    }
  },

  async copyLink(article) {
    if (!article) return;

    const url = article.url || window.location.href;

    try {
      await navigator.clipboard.writeText(url);
      alert("لینک کپی شد.");
    } catch (error) {
      alert("کپی لینک انجام نشد.");
    }
  }
};

window.NewsShare = NewsShare;
