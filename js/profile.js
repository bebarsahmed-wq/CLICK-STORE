// The profile: a name, an email, a photo and the account details.

// A drawn person, used before there is a name or a photo.
const PERSON_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.6"/><path d="M4.5 20.5c0-4.1 3.4-7.4 7.5-7.4s7.5 3.3 7.5 7.4"/></svg>';
const MAX_PHOTO_BYTES = 500 * 1024;

// The letter shown in the circle before a photo is added.
function profileInitial(name) {
  const clean = name.trim();
  return clean ? clean.charAt(0).toUpperCase() : "";
}

// The gender as words, in the language that is on now.
function genderLabel(value) {
  if (value === "male") return t("auth.male");
  if (value === "female") return t("auth.female");
  if (value === "other") return t("auth.other");
  return t("profile.none");
}

// The age as words: worked out from the saved birth month, or the number
// saved by an older version of the site.
function ageText(profile, account) {
  const birth = (account && account.birthDate) || profile.birthDate || "";
  const age = ageFromBirth(birth);
  if (age >= 0) return String(age);

  const saved = account && account.age ? account.age : profile.age;
  return saved ? String(saved) : t("profile.none");
}

// Draw the small round picture in the header.
function drawAvatar() {
  const profile = readProfile();
  const image = document.getElementById("avatarImg");
  const letter = document.getElementById("avatarInitial");
  if (!image || !letter) return;

  if (profile.photo) {
    image.src = profile.photo;
    image.hidden = false;
    letter.hidden = true;
  } else {
    image.hidden = true;
    image.removeAttribute("src");
    letter.hidden = false;
    letter.innerHTML = profileInitial(profile.name) || PERSON_ICON;
  }
}

// The panel: one view to read it, one to edit it.
function drawPanel() {
  const panel = document.getElementById("profilePanel");
  if (!panel) return;

  const profile = readProfile();
  const email = profile.email || savedEmail();
  const account = findAccount(email);
  const editing = panel.dataset.mode === "edit";
  const gender = (account && account.gender) || profile.gender || "";
  const phone = (account && account.phone) || profile.phone || "";

  if (!editing) {
    panel.innerHTML = `
      <div class="profile-head">
        <div class="avatar avatar-lg">${profile.photo
          ? '<img src="' + profile.photo + '" alt="">'
          : '<span>' + (profileInitial(profile.name) || PERSON_ICON) + '</span>'}</div>
        <div>
          <strong>${profile.name || t("profile.guest")}</strong>
          <small>${email || t("profile.noEmail")}</small>
        </div>
      </div>
      <dl class="profile-details">
        <div><dt>${t("profile.age")}</dt><dd>${ageText(profile, account)}</dd></div>
        <div><dt>${t("profile.gender")}</dt><dd>${genderLabel(account && account.gender)}</dd></div>
        <div><dt>${t("profile.phone")}</dt><dd>${account && account.phone ? account.phone : t("profile.none")}</dd></div>
      </dl>
      <div class="profile-actions">
        <button type="button" class="btn btn-ghost" data-action="edit">${t("profile.edit")}</button>
        <button type="button" class="btn btn-ghost" data-action="logout">${t("profile.logout")}</button>
      </div>`;
    return;
  }

  panel.innerHTML = `
    <div class="field">
      <label for="profileName">${t("profile.name")}</label>
      <input type="text" id="profileName" value="${(profile.name || (account && account.name) || "").replace(/"/g, "&quot;")}">
    </div>
    <div class="field">
      <label for="profileEmail">${t("profile.email")}</label>
      <input type="email" id="profileEmail" value="${email.replace(/"/g, "&quot;")}">
    </div>
    <div class="two-col">
      <div class="field">
        <label for="profileBirth">${t("profile.birth")}</label>
        <input type="date" id="profileBirth" value="${(account && account.birthDate) || profile.birthDate || ""}">
        <p class="field-hint" id="profileAgeHint"></p>
      </div>
      <div class="field">
        <label for="profileGender">${t("profile.gender")}</label>
        <select id="profileGender">
          <option value=""${gender === "" ? " selected" : ""}>${t("auth.choose")}</option>
          <option value="male"${gender === "male" ? " selected" : ""}>${t("auth.male")}</option>
          <option value="female"${gender === "female" ? " selected" : ""}>${t("auth.female")}</option>
          <option value="other"${gender === "other" ? " selected" : ""}>${t("auth.other")}</option>
        </select>
      </div>
    </div>
    <div class="field">
      <label for="profilePhone">${t("profile.phone")}</label>
      <input type="tel" id="profilePhone" value="${phone}">
    </div>
    <div class="field">
      <label>${t("profile.photo")}</label>
      <div class="photo-row">
        <div class="avatar avatar-lg" id="photoPreview">${profile.photo
          ? '<img src="' + profile.photo + '" alt="">'
          : '<span>' + (profileInitial(profile.name) || PERSON_ICON) + '</span>'}</div>
        <label class="btn btn-ghost photo-pick">
          ${t("profile.choose")}
          <input type="file" id="photoInput" accept="image/*" hidden>
        </label>
      </div>
      ${profile.photo ? '<button type="button" class="link-btn" data-action="remove">' + t("profile.remove") + '</button>' : ""}
    </div>
    <p class="profile-message" id="profileMessage"></p>
    <div class="profile-actions">
      <button type="button" class="btn btn-primary" data-action="save">${t("profile.save")}</button>
      <button type="button" class="btn btn-ghost" data-action="cancel">${t("profile.cancel")}</button>
    </div>`;

  wirePhotoInput();
  drawProfileAgeHint();
}

// The age line under the birth field in the edit form.
function drawProfileAgeHint() {
  const input = document.getElementById("profileBirth");
  const hint = document.getElementById("profileAgeHint");
  if (!input || !hint) return;

  const age = ageFromBirth(input.value);
  if (input.value !== "") {
    hint.textContent = age >= 0 ? t("auth.ageIs").replace("{n}", age) : "";
  } else {
    // An account saved before the full date existed still shows its age.
    const saved = ageText(readProfile(), findAccount(readProfile().email || savedEmail()));
    hint.textContent = saved === t("profile.none") ? t("auth.pickBirth") : t("auth.ageIs").replace("{n}", saved);
  }
  input.addEventListener("input", drawProfileAgeHint);
}

function showProfileMessage(text) {
  const message = document.getElementById("profileMessage");
  if (message) message.textContent = text;
}

// Read the chosen file and show it straight away.
function wirePhotoInput() {
  const input = document.getElementById("photoInput");
  if (!input) return;

  input.addEventListener("change", () => {
    const file = input.files[0];
    if (!file) return;

    if (file.size > MAX_PHOTO_BYTES) {
      showProfileMessage(t("profile.photoBig"));
      input.value = "";
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const preview = document.getElementById("photoPreview");
      if (preview) preview.innerHTML = '<img src="' + reader.result + '" alt="">';
      preview.dataset.photo = reader.result;
      showProfileMessage(t("profile.ready"));
      showToast(t("toast.photoAdded"));
    };
    reader.readAsDataURL(file);
  });
}

function openPanel(open) {
  const panel = document.getElementById("profilePanel");
  if (!panel) return;
  panel.hidden = !open;
  if (!open) panel.dataset.mode = "view";
}

// What the buttons inside the panel do.
document.addEventListener("click", event => {
  const button = event.target.closest("#profilePanel [data-action]");
  const avatarButton = event.target.closest("#profileBtn");

  if (avatarButton) {
    const panel = document.getElementById("profilePanel");
    openPanel(panel.hidden);
    drawPanel();
    return;
  }

  if (!button) {
    // A click anywhere else closes the panel, except the language button.
    const panel = document.getElementById("profilePanel");
    const onLanguage = event.target.closest("#langToggle");
    if (panel && !panel.hidden && !onLanguage && !event.target.closest("#profilePanel")) openPanel(false);
    return;
  }

  const panel = document.getElementById("profilePanel");
  const action = button.dataset.action;

  if (action === "edit") {
    panel.dataset.mode = "edit";
    drawPanel();
    return;
  }

  if (action === "cancel") {
    panel.dataset.mode = "view";
    drawPanel();
    return;
  }

  if (action === "remove") {
    const profile = readProfile();
    profile.photo = "";
    saveProfile(profile);
    drawAvatar();
    drawPanel();
    showToast(t("toast.photoRemoved"));
    return;
  }

  if (action === "logout") {
    saveProfile({ name: "", email: "", photo: "" });
    drawAvatar();
    openPanel(false);
    showToast(t("toast.logout"));
    setTimeout(() => {
      window.location.href = "index.html";
    }, 900);
    return;
  }

  if (action === "save") {
    const name = document.getElementById("profileName").value.trim();
    const email = document.getElementById("profileEmail").value.trim();
    const preview = document.getElementById("photoPreview");

    if (email !== "" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showProfileMessage(t("profile.badEmail"));
      return;
    }

    const birth = document.getElementById("profileBirth").value;
    const age = ageFromBirth(birth);
    const gender = document.getElementById("profileGender").value;
    const phone = document.getElementById("profilePhone").value.trim();

    if (birth !== "" && age < 0) {
      showProfileMessage(t("auth.errBirthFuture"));
      return;
    }

    if (birth !== "" && (age < 13 || age > 100)) {
      showProfileMessage(t("auth.errAge"));
      return;
    }

    if (phone !== "" && !isEgyptianMobile(phone)) {
      showProfileMessage(t("err.phone"));
      return;
    }

    const profile = readProfile();
    const accounts = readAccounts();
    const wanted = (profile.email || email).toLowerCase();
    const account = accounts.find(saved => (saved.email || "").toLowerCase() === wanted);

    profile.name = name;
    profile.email = email;
    // An empty birth field keeps whatever age was already saved.
    profile.birthDate = birth;
    profile.age = birth === "" ? profile.age : age;
    profile.gender = gender;
    profile.phone = phone;
    if (preview.dataset.photo !== undefined) profile.photo = preview.dataset.photo;

    // Keep the saved account in step with the profile.
    if (account) {
      account.name = name;
      account.email = email;
      account.birthDate = birth;
      account.age = profile.age;
      account.gender = gender;
      account.phone = phone;
      saveAccounts(accounts);
    } else if (email !== "") {
      accounts.push({
        name: name,
        email: email,
        birthDate: birth,
        age: profile.age,
        gender: gender,
        phone: phone,
        createdAt: new Date().toISOString()
      });
      saveAccounts(accounts);
    }

    if (saveProfile(profile)) {
      panel.dataset.mode = "view";
      drawAvatar();
      drawPanel();
      showToast(t("toast.profileSaved"));
    } else {
      showProfileMessage(t("profile.photoBig"));
    }
  }
});

// Escape closes the panel.
document.addEventListener("keydown", event => {
  if (event.key === "Escape") openPanel(false);
});

document.addEventListener("languagechange", () => {
  drawAvatar();
  drawPanel();
});

document.addEventListener("DOMContentLoaded", () => {
  drawAvatar();
  drawPanel();
});
