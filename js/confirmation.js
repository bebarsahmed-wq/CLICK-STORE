const orderCard = document.getElementById("confirmCard");
const noOrderCard = document.getElementById("noOrder");

function readOrder() {
  try {
    return JSON.parse(localStorage.getItem(ORDER_KEY));
  } catch (error) {
    return null;
  }
}

// The payment method as words, in the language that is on now.
function paymentLabel(order) {
  if (order.payment === "card") {
    return t("conf.cardEnding") + " " + order.cardEnding;
  }
  return t("pay.cod");
}

function drawOrder() {
  const order = readOrder();

  if (!order) {
    orderCard.style.display = "none";
    noOrderCard.style.display = "";
    return;
  }

  orderCard.style.display = "";
  noOrderCard.style.display = "none";

  document.getElementById("orderNumber").textContent = order.number;

  document.getElementById("confirmItems").innerHTML = order.items.map(item => {
    const name = item.name && typeof item.name === "object"
      ? (item.name[currentLang()] || item.name.en)
      : item.name;
    return `
    <div class="confirm-row">
      <span>${name} × ${item.quantity}</span>
      <span>${money(item.price * item.quantity)}</span>
    </div>`;
  }).join("");

  document.getElementById("confirmTotal").textContent = money(order.total);
  document.getElementById("confirmPayment").textContent = paymentLabel(order);

  const placedOn = new Date(order.date);
  document.getElementById("confirmDate").textContent = placedOn.toLocaleDateString(
    isArabic() ? "ar-EG-u-nu-latn" : "en-GB",
    { day: "numeric", month: "long", year: "numeric" }
  );

  document.getElementById("confirmName").textContent = order.name;
  document.getElementById("confirmPhone").textContent = order.phone;
  document.getElementById("confirmAddress").textContent = order.address + ", " + order.city;
}

document.addEventListener("languagechange", drawOrder);
drawOrder();
