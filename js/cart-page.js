const cartItemsBox = document.getElementById("cartItems");
const checkoutLink = document.getElementById("checkoutLink");
const cartSummaryLine = document.getElementById("cartSummaryLine");
let firstDraw = true;

// The saved cart stores both names, so a product reads right in either language.
function itemName(item) {
  if (item.name && typeof item.name === "object") {
    return item.name[currentLang()] || item.name.en;
  }
  return item.name;
}

// Draw the cart list and the order summary.
function renderCartPage() {
  const cart = readCart();
  const subtotal = cartSubtotal(cart);
  const fee = deliveryFee(subtotal);

  document.getElementById("sumItems").textContent = cartItemsCount(cart);
  document.getElementById("sumSubtotal").textContent = money(subtotal);
  document.getElementById("sumDelivery").textContent = fee === 0 ? t("cart.free") : money(fee);
  document.getElementById("sumTotal").textContent = money(subtotal + fee);

  if (cart.length === 0) {
    cartSummaryLine.textContent = t("cart.emptyLine");
    cartItemsBox.innerHTML = `
      <div class="empty">
        <h2>${t("cart.emptyTitle")}</h2>
        <p>${t("cart.emptyText")}</p>
        <a class="btn btn-primary" href="store.html">${t("cart.emptyBtn")}</a>
      </div>`;
    checkoutLink.style.display = "none";
    return;
  }

  cartSummaryLine.textContent = t("cart.sub");
  checkoutLink.style.display = "";

  cartItemsBox.innerHTML = cart.map(item => `
    <div class="cart-row">
      <img src="${item.image}" alt="${itemName(item)}">
      <div>
        <p class="cart-name">${itemName(item)}</p>
        <p class="cart-unit">${money(item.price)} ${t("cart.each")}</p>
        <div class="qty" style="margin-top:8px">
          <button type="button" data-action="minus" data-id="${item.id}" aria-label="-">−</button>
          <span>${item.quantity}</span>
          <button type="button" data-action="plus" data-id="${item.id}" aria-label="+">+</button>
        </div>
      </div>
      <div class="cart-row-side">
        <span class="line-total">${money(item.price * item.quantity)}</span>
        <button type="button" class="link-btn" data-action="remove" data-id="${item.id}">${t("cart.remove")}</button>
      </div>
    </div>
  `).join("");

  // Rows slide in on the first draw only.
  if (firstDraw) {
    firstDraw = false;
    cartItemsBox.classList.add("stagger");
    setTimeout(() => cartItemsBox.classList.remove("stagger"), 900);
  }
}

// Plus, minus and remove.
cartItemsBox.addEventListener("click", event => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;

  const cart = readCart();
  const item = cart.find(entry => entry.id === button.dataset.id);
  if (!item) return;

  if (button.dataset.action === "plus") {
    item.quantity += 1;
    showToast(t("toast.qty"), { name: itemName(item), qty: item.quantity });
  } else if (button.dataset.action === "minus") {
    if (item.quantity > 1) {
      item.quantity -= 1;
      showToast(t("toast.qty"), { name: itemName(item), qty: item.quantity });
    }
  } else {
    cart.splice(cart.indexOf(item), 1);
    showToast(t("toast.removed"), { name: itemName(item) });
  }

  saveCart(cart);
  showCartCount();
  renderCartPage();

  // Flash the new total so the change is easy to see.
  const totalBox = document.getElementById("sumTotal");
  totalBox.classList.remove("flash");
  void totalBox.offsetWidth;
  totalBox.classList.add("flash");
});

// Redraw when the language changes.
document.addEventListener("languagechange", renderCartPage);

renderCartPage();
