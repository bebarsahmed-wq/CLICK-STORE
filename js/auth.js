const authForm = document.getElementById("authForm");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const authMessage = document.getElementById("authMessage");
const switchBtn = document.getElementById("switchBtn");
const authTitle = document.getElementById("authTitle");
const authSub = document.getElementById("authSub");
const authBtn = document.getElementById("authBtn");
const switchText = document.getElementById("switchText");

let isSignup = false;

function validEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function markField(fieldId, isValid) {
  const field = document.getElementById(fieldId);
  if (!isValid) {
    field.classList.remove("invalid");
    void field.offsetWidth;
  }
  field.classList.toggle("invalid", !isValid);
  return isValid;
}

function showMessage(text, type) {
  authMessage.textContent = text;
  authMessage.className = "auth-message " + (type || "");
}

// Write the heading, the button and the switch line for the current mode
// and the current language.
function drawAuthText() {
  authTitle.textContent = isSignup ? t("auth.titleSignup") : t("auth.welcome");
  authSub.textContent = isSignup ? t("auth.subSignup") : t("auth.sub");
  authBtn.textContent = isSignup ? t("auth.signup") : t("auth.login");
  switchText.textContent = isSignup ? t("auth.hasAccount") : t("auth.noAccount");
  switchBtn.textContent = isSignup ? t("auth.login") : t("auth.signup");
}

// Log in / sign up submit.
authForm.addEventListener("submit", event => {
  event.preventDefault();

  const emailOk = markField("emailField", validEmail(emailInput.value.trim()));
  const passwordOk = markField("passwordField", passwordInput.value.length >= 4);

  if (!emailOk || !passwordOk) {
    showMessage(t("auth.errFields"), "error");
    return;
  }

  showMessage(isSignup ? t("auth.okSignup") : t("auth.okLogin"), "success");
  showToast(t("toast.login"));

  // Go to the shop page.
  setTimeout(() => {
    window.location.href = "store.html";
  }, 1100);
});

// Typing clears the red mark on a field.
authForm.querySelectorAll("input").forEach(input => {
  input.addEventListener("input", () => {
    input.closest(".field").classList.remove("invalid");
    showMessage("", "");
  });
});

// Swap between log in and sign up.
switchBtn.addEventListener("click", () => {
  isSignup = !isSignup;
  passwordInput.autocomplete = isSignup ? "new-password" : "current-password";
  drawAuthText();
  showMessage("", "");
});

document.addEventListener("languagechange", drawAuthText);
drawAuthText();
