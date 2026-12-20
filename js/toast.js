// One small popout message, used by every page.
// showToast(t("toast.added"), { name: "Nike Air" }) fills {name} into the text.

const TOAST_MS = 3000;

// The box the messages live in, created once per page.
function toastHost() {
  let host = document.getElementById("toastHost");
  if (!host) {
    host = document.createElement("div");
    host.id = "toastHost";
    host.className = "toast-host";
    host.setAttribute("aria-live", "polite");
    document.body.appendChild(host);
  }
  return host;
}

function showToast(text, values, kind) {
  if (!text) return;

  // Fill {name}, {qty} and so on.
  let message = text;
  if (values) {
    Object.keys(values).forEach(key => {
      message = message.split("{" + key + "}").join(values[key]);
    });
  }

  const host = toastHost();
  const toast = document.createElement("div");
  toast.className = "toast " + (kind || "success");
  toast.innerHTML = '<span class="toast-dot"></span><span class="toast-text"></span>';
  toast.querySelector(".toast-text").textContent = message;
  host.appendChild(toast);

  // Slide in on the next frame so the transition runs.
  requestAnimationFrame(() => toast.classList.add("show"));

  // Remove it after a few seconds, and tidy up after the fade.
  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 300);
  }, TOAST_MS);
}
