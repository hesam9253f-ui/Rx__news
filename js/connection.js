const ConnectionStatus = {
  init() {
    this.update();

    window.addEventListener("online", () => this.update());
    window.addEventListener("offline", () => this.update());
  },

  update() {
    const online = navigator.onLine;
    const status = document.getElementById("connection-status");

    if (!status) return;

    status.textContent = online
      ? "متصل به اینترنت"
      : "بدون اتصال اینترنت";

    status.classList.toggle("is-online", online);
    status.classList.toggle("is-offline", !online);
  }
};

window.ConnectionStatus = ConnectionStatus;
