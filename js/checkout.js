const checkoutCart = readCart();

if (checkoutCart.length === 0) {
  window.location.replace("cart.html");
} else {
  startCheckout(checkoutCart);
}

function startCheckout(cart) {
  const subtotal = cartSubtotal(cart);
  const fee = deliveryFee(subtotal);
  const total = subtotal + fee;

  const form = document.getElementById("checkoutForm");
  const formMessage = document.getElementById("formMessage");
  const cardFields = document.getElementById("cardFields");

  const fullName = document.getElementById("fullName");
  const phone = document.getElementById("phone");
  const city = document.getElementById("city");
  const address = document.getElementById("address");
  const cardName = document.getElementById("cardName");
  const cardNumber = document.getElementById("cardNumber");
  const expiry = document.getElementById("expiry");
  const cvv = document.getElementById("cvv");

  // Show the order next to the form.
  function drawOrderList() {
    document.getElementById("miniList").innerHTML = cart.map(item => {
      const name = item.name && typeof item.name === "object"
        ? (item.name[currentLang()] || item.name.en)
        : item.name;
      return `
    <div class="mini-row">
      <span>${name} × ${item.quantity}</span>
      <span>${money(item.price * item.quantity)}</span>
    </div>`;
    }).join("");
  }

  drawOrderList();
  document.addEventListener("languagechange", drawOrderList);

  document.getElementById("sumSubtotal").textContent = money(subtotal);
  document.getElementById("sumDelivery").textContent = fee === 0 ? "Free" : money(fee);
  document.getElementById("sumTotal").textContent = money(total);

  // Switch between cash on delivery and card.
  document.querySelectorAll('input[name="payment"]').forEach(option => {
    option.addEventListener("change", () => {
      document.querySelectorAll(".pay-option").forEach(box => box.classList.remove("selected"));
      option.closest(".pay-option").classList.add("selected");
      cardFields.classList.toggle("show", option.value === "card");
    });
  });

  // Small helpers for the fields.
  function onlyDigits(value) {
    return value.replace(/\D/g, "");
  }

  function markField(fieldId, isValid) {
    const field = document.getElementById(fieldId);

    if (!isValid) {
      // Restart the small shake even when the field is already marked.
      field.classList.remove("invalid");
      void field.offsetWidth;
    }

    field.classList.toggle("invalid", !isValid);
    return isValid;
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

  function validExpiry(value) {
    const parts = value.split("/");
    if (parts.length !== 2 || parts[0].length !== 2 || parts[1].length !== 2) return false;

    const month = Number(parts[0]);
    const year = Number("20" + parts[1]);
    if (month < 1 || month > 12) return false;

    const today = new Date();
    return new Date(year, month, 1) > today;
  }

  function makeOrderNumber() {
    const random = Math.floor(1000 + Math.random() * 9000);
    return "CS-" + new Date().getFullYear() + "-" + random;
  }

  // Card number in groups of four, and an automatic slash in the date.
  cardNumber.addEventListener("input", () => {
    const digits = onlyDigits(cardNumber.value).slice(0, 16);
    cardNumber.value = digits.replace(/(.{4})/g, "$1 ").trim();
  });

  expiry.addEventListener("input", () => {
    const digits = onlyDigits(expiry.value).slice(0, 4);
    expiry.value = digits.length > 2 ? digits.slice(0, 2) + "/" + digits.slice(2) : digits;
  });

  cvv.addEventListener("input", () => {
    cvv.value = onlyDigits(cvv.value).slice(0, 4);
  });

  // Typing in a field clears its red mark and the message at the bottom.
  form.querySelectorAll("input").forEach(input => {
    input.addEventListener("input", () => {
      input.closest(".field").classList.remove("invalid");
      formMessage.className = "form-message";
    });
  });

  // Check the form and place the order.
  form.addEventListener("submit", event => {
    event.preventDefault();

    const payment = document.querySelector('input[name="payment"]:checked').value;
    let isValid = true;

    isValid = markField("nameField", fullName.value.trim().length >= 3) && isValid;
    isValid = markField("phoneField", isEgyptianMobile(phone.value)) && isValid;
    isValid = markField("cityField", city.value.trim().length >= 2) && isValid;
    isValid = markField("addressField", address.value.trim().length >= 6) && isValid;

    if (payment === "card") {
      isValid = markField("cardNameField", cardName.value.trim().length >= 3) && isValid;
      isValid = markField("cardNumberField", onlyDigits(cardNumber.value).length === 16) && isValid;
      isValid = markField("expiryField", validExpiry(expiry.value)) && isValid;
      isValid = markField("cvvField", cvv.value.length === 3 || cvv.value.length === 4) && isValid;
    }

    if (!isValid) {
      formMessage.textContent = t("checkout.error");
      formMessage.className = "form-message error";
      return;
    }

    const cardDigits = onlyDigits(cardNumber.value);
    const order = {
      number: makeOrderNumber(),
      date: new Date().toISOString(),
      items: cart,
      subtotal: subtotal,
      delivery: fee,
      total: total,
      payment: payment,
      cardEnding: payment === "card" ? cardDigits.slice(-4) : "",
      name: fullName.value.trim(),
      phone: phone.value.trim(),
      city: city.value.trim(),
      address: address.value.trim()
    };

    // The order is saved in the browser; no card is ever charged.
    try {
      localStorage.setItem(ORDER_KEY, JSON.stringify(order));
    } catch (error) {
      console.log("The order could not be saved.");
    }

    saveCart([]);
    showToast(t("toast.orderPlaced"), { number: order.number });
    setTimeout(() => {
      window.location.href = "confirmation.html";
    }, 900);
  });
}
