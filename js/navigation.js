/* RX News - Navigation */

const RXNavigation = {
  currentPage: "home",

  pages: [
    { id: "home", title: "خانه" },
    { id: "categories", title: "دسته‌بندی" },
    { id: "search", title: "جست‌وجو" },
    { id: "saved", title: "ذخیره‌شده‌ها" },
    { id: "settings", title: "تنظیمات" }
  ],

  goTo(page) {
    const exists = this.pages.some(item => item.id === page);

    if (!exists) return;

    this.currentPage = page;

    document.dispatchEvent(
      new CustomEvent("rx:navigate", {
        detail: { page }
      })
    );
  }
};
