// The products of the shop, in both languages. Every card is built from here.
const products = [
  { id: "p1", cat: "audio", price: 699, image: "images/1.png",
    name: { en: "Neckband Wireless Earphones", ar: "سماعة رقبة لاسلكية" } },
  { id: "p2", cat: "cases", price: 249, image: "images/2.jpg",
    name: { en: "Clear MagSafe Case for iPhone", ar: "جراب شفاف ماج سيف للآيفون" } },
  { id: "p3", cat: "power", price: 399, image: "images/3.jpg",
    name: { en: "65W GaN Fast Charger", ar: "شاحن سريع 65 وات GaN" } },
  { id: "p4", cat: "stands", price: 179, image: "images/4.jpg",
    name: { en: "Foldable Aluminium Phone Stand", ar: "حامل موبايل ألومنيوم قابل للطي" } },
  { id: "p5", cat: "audio", price: 899, image: "images/5.webp",
    name: { en: "Over-Ear Wireless Headphones", ar: "هيدفون لاسلكي فوق الأذن" } },
  { id: "p6", cat: "power", price: 149, image: "images/6.jpg",
    name: { en: "Braided USB-C Cable, 2 m", ar: "كابل USB-C مجدول 2 متر" } },
  { id: "p7", cat: "cases", price: 199, image: "images/7.jpg",
    name: { en: "Silicone Case, Navy Blue", ar: "جراب سيليكون كحلي" } },
  { id: "p8", cat: "power", price: 799, image: "images/8.png",
    name: { en: "Slim Power Bank 10,000 mAh", ar: "باور بانك 10,000 مللي أمبير" } }
];

let activeCategory = "all";
let searchText = "";
let firstDraw = true;

const productsBox = document.getElementById("products");
const searchInput = document.getElementById("searchInput");
const searchClear = document.getElementById("searchClear");
const listTitle = document.getElementById("listTitle");
const listCount = document.getElementById("listCount");

// The name of a product in the language that is on now.
function productName(product) {
  return product.name[currentLang()] || product.name.en;
}

// Keep the products that fit the chosen category and the typed search.
function matchingProducts() {
  return products.filter(product => {
    const inCategory = activeCategory === "all" || product.cat === activeCategory.toLowerCase();
    const text = productName(product).toLowerCase();
    const category = t("nav." + product.cat).toLowerCase();
    const inSearch = searchText === "" || text.includes(searchText) || category.includes(searchText);
    return inCategory && inSearch;
  });
}

function renderProducts() {
  const list = matchingProducts();

  listTitle.textContent = activeCategory === "all" ? t("store.title") : t("nav." + activeCategory);
  listCount.textContent = isArabic()
    ? list.length + (list.length === 1 ? " منتج" : " منتجات")
    : list.length + (list.length === 1 ? " product" : " products");

  if (list.length === 0) {
    productsBox.innerHTML = `
      <div class="empty">
        <h2>${t("store.emptyTitle")}</h2>
        <p>${t("store.emptyText")}</p>
        <button type="button" class="btn btn-ghost" id="emptyReset">${t("store.emptyReset")}</button>
      </div>`;
    return;
  }

  productsBox.innerHTML = list.map(product => `
    <article class="product">
      <div class="product-img">
        <img src="${product.image}" alt="${productName(product)}">
      </div>
      <div class="product-body">
        <span class="product-cat">${t("nav." + product.cat)}</span>
        <h3>${productName(product)}</h3>
        <p class="product-price">${money(product.price)}</p>
        <button type="button" class="btn btn-primary add-btn" data-id="${product.id}">${t("product.add")}</button>
      </div>
    </article>
  `).join("");

  // Cards fade in one after another on the first draw only.
  if (firstDraw) {
    firstDraw = false;
    productsBox.classList.add("stagger");
    setTimeout(() => productsBox.classList.remove("stagger"), 900);
  }
}

// Search while typing.
searchInput.addEventListener("input", () => {
  searchText = searchInput.value.trim().toLowerCase();
  searchClear.classList.toggle("show", searchText.length > 0);
  renderProducts();
});

// The small cross inside the search box.
searchClear.addEventListener("click", () => {
  searchInput.value = "";
  searchText = "";
  searchClear.classList.remove("show");
  searchInput.focus();
  renderProducts();
});

// Category buttons.
document.getElementById("categories").addEventListener("click", event => {
  const chip = event.target.closest(".chip");
  if (!chip) return;

  activeCategory = chip.dataset.cat;
  document.querySelectorAll(".chip").forEach(button => button.classList.remove("active"));
  chip.classList.add("active");
  renderProducts();
});

// Add to cart, and the reset button of the empty state.
productsBox.addEventListener("click", event => {
  const addButton = event.target.closest(".add-btn");

  if (addButton) {
    const product = products.find(item => item.id === addButton.dataset.id);
    addToCart(product);
    showToast(t("toast.added"), { name: productName(product) });
    addButton.textContent = t("product.added");
    setTimeout(() => {
      addButton.textContent = t("product.add");
    }, 900);
    return;
  }

  if (event.target.id === "emptyReset") {
    searchInput.value = "";
    searchText = "";
    activeCategory = "all";
    searchClear.classList.remove("show");
    document.querySelectorAll(".chip").forEach(button => button.classList.remove("active"));
    document.querySelector('.chip[data-cat="all"]').classList.add("active");
    renderProducts();
  }
});

// Redraw when the language changes.
document.addEventListener("languagechange", renderProducts);

renderProducts();
