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

// A sensible age for a shop account.
function validAge(value) {
  const age = Number(value);
  return Number.isInteger(age) && age >= 13 && age <= 100;
}
