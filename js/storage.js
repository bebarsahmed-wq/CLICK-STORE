// The two things the site keeps in the browser: the saved accounts
// and the small profile that sits in the header.
const ACCOUNTS_KEY = "clickStoreAccounts";
const PROFILE_KEY = "clickStoreProfile";

function readAccounts() {
  try {
    return JSON.parse(localStorage.getItem(ACCOUNTS_KEY)) || [];
  } catch (error) {
    return [];
  }
}

function saveAccounts(accounts) {
  try {
    localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
    return true;
  } catch (error) {
    console.log("The account could not be saved.");
    return false;
  }
}

// The saved account with this email, or undefined.
function findAccount(email) {
  const wanted = (email || "").trim().toLowerCase();
  if (!wanted) return undefined;
  return readAccounts().find(account => (account.email || "").toLowerCase() === wanted);
}

function emailIsTaken(email) {
  return Boolean(findAccount(email));
}

// The profile always has all of these keys, even for an account saved
// before a field existed.
function readProfile() {
  let saved = {};
  try {
    saved = JSON.parse(localStorage.getItem(PROFILE_KEY)) || {};
  } catch (error) {
    saved = {};
  }
  return {
    name: saved.name || "",
    email: saved.email || "",
    photo: saved.photo || "",
    age: saved.age || "",
    birthDate: saved.birthDate || "",
    gender: saved.gender || "",
    phone: saved.phone || ""
  };
}

// The email to fill in by itself: the one in the profile, or the newest
// saved account's. Empty when nothing has been saved yet.
function savedEmail() {
  const profile = readProfile();
  if (profile.email) return profile.email;

  const accounts = readAccounts();
  const newest = accounts[accounts.length - 1];
  return newest && newest.email ? newest.email : "";
}

function saveProfile(profile) {
  try {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
    return true;
  } catch (error) {
    console.log("The profile could not be saved.");
    return false;
  }
}
