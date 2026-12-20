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

// The age today, worked out from a birth date like 2005-03-16.
// A month only, like 2005-03, still counts, with the first day of the month.
// Gives -1 when the date is missing or still in the future.
function ageFromBirth(birthDate) {
  const parts = (birthDate || "").split("-");
  if (parts.length < 2) return -1;

  const year = Number(parts[0]);
  const month = Number(parts[1]);
  const day = parts.length > 2 ? Number(parts[2]) : 1;
  if (!year || month < 1 || month > 12 || day < 1 || day > 31) return -1;

  const today = new Date();
  const thisYear = today.getFullYear();
  const thisMonth = today.getMonth() + 1;
  const thisDay = today.getDate();

  // Not born yet.
  if (year > thisYear) return -1;
  if (year === thisYear && (month > thisMonth || (month === thisMonth && day > thisDay))) return -1;

  // The birthday has not come round yet this year.
  let age = thisYear - year;
  if (month > thisMonth || (month === thisMonth && day > thisDay)) age = age - 1;
  return age;
}

// A sensible age for a shop account: 13 to 100.
function validAgeFromBirth(birthDate) {
  const age = ageFromBirth(birthDate);
  return age >= 13 && age <= 100;
}
