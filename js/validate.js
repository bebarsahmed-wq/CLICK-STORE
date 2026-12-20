// Small checks shared by the signup form, the profile and the checkout.

function validEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

// An Egyptian mobile: 010, 011, 012 or 015 and eight more digits,
// or the same number with +20 or 0020 in front and no leading zero.
function isEgyptianMobile(value) {
  const clean = value.replace(/[\s-]/g, "");

  if (clean.startsWith("+20")) {
    return /^1[0125][0-9]{8}$/.test(clean.slice(3));
  }

  if (clean.startsWith("0020")) {
    return /^1[0125][0-9]{8}$/.test(clean.slice(4));
  }

  return /^01[0125][0-9]{8}$/.test(clean);
}

// The age today, worked out from a birth month and year like 2004-05.
// Gives -1 when the month is missing or still in the future.
function ageFromBirth(birthDate) {
  const parts = (birthDate || "").split("-");
  if (parts.length < 2) return -1;

  const year = Number(parts[0]);
  const month = Number(parts[1]);
  if (!year || month < 1 || month > 12) return -1;

  const today = new Date();
  const thisYear = today.getFullYear();
  const thisMonth = today.getMonth() + 1;

  // Not born yet.
  if (year > thisYear || (year === thisYear && month > thisMonth)) return -1;

  const age = thisYear - year;
  return month > thisMonth ? age - 1 : age;
}

// A sensible age for a shop account: 13 to 100.
function validAgeFromBirth(birthDate) {
  const age = ageFromBirth(birthDate);
  return age >= 13 && age <= 100;
}
