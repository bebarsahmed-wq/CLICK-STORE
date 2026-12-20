// The header profile keeps the name, the email and the photo.
function rememberProfile(name, email) {
  const profile = readProfile();
  profile.name = name;
  profile.email = email;
  saveProfile(profile);
}

const authForm = document.getElementById("authForm");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmInput = document.getElementById("confirm");
const fullNameInput = document.getElementById("fullName");
const ageInput = document.getElementById("age");
const genderInput = document.getElementById("gender");
const phoneInput = document.getElementById("phone");
const authMessage = document.getElementById("authMessage");
const switchBtn = document.getElementById("switchBtn");
const authTitle = document.getElementById("authTitle");
const authSub = document.getElementById("authSub");
const authBtn = document.getElementById("authBtn");
const switchText = document.getElementById("switchText");
const signupFields = document.getElementById("signupFields");
const confirmField = document.getElementById("confirmField");

let isSignup = false;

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

// Show or hide the extra fields of the sign up form.
function setMode(signup) {
  isSignup = signup;
  signupFields.hidden = !signup;
  confirmField.hidden = !signup;
  passwordInput.autocomplete = signup ? "new-password" : "current-password";
  authForm.querySelectorAll(".field").forEach(field => field.classList.remove("invalid"));
  drawAuthText();
  showMessage("", "");
}

// Log in / sign up submit.
authForm.addEventListener("submit", event => {
  event.preventDefault();

  const email = emailInput.value.trim();

  if (!isSignup) {
    const emailOk = markField("emailField", validEmail(email));
    const passwordOk = markField("passwordField", passwordInput.value.length >= 4);

    if (!emailOk || !passwordOk) {
      showMessage(t("auth.errFields"), "error");
      return;
    }

    // If the email belongs to a saved account, greet with its name.
    const account = findAccount(email);
    rememberProfile(account ? account.name : "", email);

    showToast(t("toast.login"));
    setTimeout(() => {
      window.location.href = "store.html";
    }, 1100);
    return;
  }

  // Sign up: check every field.
  const nameOk = markField("nameField", fullNameInput.value.trim().length >= 3);
  const ageOk = markField("ageField", validAge(ageInput.value));
  const genderOk = markField("genderField", genderInput.value !== "");
  const phoneOk = markField("phoneField", isEgyptianMobile(phoneInput.value));
  const emailOk = markField("emailField", validEmail(email));
  const passwordOk = markField("passwordField", passwordInput.value.length >= 4);
  const confirmOk = markField("confirmField", confirmInput.value === passwordInput.value && confirmInput.value !== "");

  if (!nameOk || !ageOk || !genderOk || !phoneOk || !emailOk || !passwordOk || !confirmOk) {
    showMessage(t("auth.errFields"), "error");
    return;
  }

  if (emailIsTaken(email)) {
    markField("emailField", false);
    showMessage(t("auth.errTaken"), "error");
    return;
  }

  const accounts = readAccounts();
  accounts.push({
    name: fullNameInput.value.trim(),
    email: email,
    age: Number(ageInput.value),
    gender: genderInput.value,
    phone: phoneInput.value.trim(),
    createdAt: new Date().toISOString()
  });

  if (!saveAccounts(accounts)) {
    showMessage(t("auth.errFields"), "error");
    return;
  }

  rememberProfile(fullNameInput.value.trim(), email);
  showToast(t("toast.signup"));

  setTimeout(() => {
    window.location.href = "store.html";
  }, 1100);
});

// Typing clears the red mark on a field.
authForm.querySelectorAll("input, select").forEach(input => {
  input.addEventListener("input", () => {
    const field = input.closest(".field");
    if (field) field.classList.remove("invalid");
    showMessage("", "");
  });
});

// Swap between log in and sign up.
switchBtn.addEventListener("click", () => {
  setMode(!isSignup);
});

document.addEventListener("languagechange", drawAuthText);
drawAuthText();
