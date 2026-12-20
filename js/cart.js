// The cart is saved in the browser so every page reads the same list.
const CART_KEY = "clickStoreCart";
const DELIVERY_FEE = 50;
const FREE_DELIVERY_FROM = 1000;

function readCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch (error) {
    return [];
  }
}

function saveCart(cart) {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  } catch (error) {
    console.log("The cart could not be saved.");
  }
}

function cartItemsCount(cart) {
  let count = 0;
  for (const item of cart) {
    count += item.quantity;
  }
  return count;
}

function cartSubtotal(cart) {
  let total = 0;
  for (const item of cart) {
    total += item.price * item.quantity;
  }
  return total;
}

function deliveryFee(subtotal) {
  if (subtotal === 0) return 0;
  return subtotal >= FREE_DELIVERY_FROM ? 0 : DELIVERY_FEE;
}

// Show how many items are in the cart, in the header badge.
function showCartCount() {
  const badge = document.getElementById("cartCount");
  if (!badge) return;

  badge.textContent = cartItemsCount(readCart());

  // A short pop so the change is noticed.
  badge.classList.remove("pop");
  void badge.offsetWidth;
  badge.classList.add("pop");
}

// Add one piece of a product, or raise its quantity if it is already there.
function addToCart(product) {
  const cart = readCart();
  const existing = cart.find(item => item.id === product.id);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1
    });
  }

  saveCart(cart);
  showCartCount();
}

document.addEventListener("DOMContentLoaded", showCartCount);

// The last placed order is kept here for the confirmation page.
const ORDER_KEY = "clickStoreOrder";
