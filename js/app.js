/* RX News - Main Application */

document.addEventListener("DOMContentLoaded", () => {
  const app = document.getElementById("app");

  if (!app) return;

  const header = document.getElementById("app-header");
  const content = document.getElementById("main-content");
  const navigation = document.getElementById("bottom-navigation");

  header.textContent = "RX News";

  const renderNavigation = () => {
    navigation.innerHTML = "";

    RXNavigation.pages.forEach(page => {
      const button = document.createElement("button");

      button.type = "button";
      button.textContent = page.title;
      button.dataset.page = page.id;
      button.addEventListener("click", () => {
        RXNavigation.goTo(page.id);
      });

      navigation.appendChild(button);
    });
  };

  document.addEventListener("rx:navigate", event => {
    const page = event.detail.page;

    content.dataset.page = page;
    content.setAttribute("aria-label", page);
  });

  renderNavigation();
});
