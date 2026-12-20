// Every word of the site in both languages, under the same key.
const texts = {

  en: {
    "nav.all": "All products",
    "nav.cases": "Cases",
    "nav.audio": "Audio",
    "nav.power": "Power",
    "nav.stands": "Stands",
    "header.search": "Search products, e.g. charger",
    "header.cart": "Cart",
    "header.clear": "Clear search",
    "header.lang": "Switch to Arabic",

    "offer.free": "Free delivery on orders over EGP 1,000",
    "offer.cod": "Cash on delivery across Egypt",
    "offer.new": "New: 65W GaN chargers in stock",
    "offer.pay": "Pay by card or cash at checkout",

    "store.title": "All products",
    "product.add": "Add to cart",
    "product.added": "Added ✓",
    "store.emptyTitle": "No products found",
    "store.emptyText": "Nothing in this category matches what you typed.",
    "store.emptyReset": "Clear search",
    "footer.text": "Click Store — everything your phone needs. Course project, no real payments.",

    "cart.title": "Your cart",
    "cart.sub": "Check your items before checkout.",
    "cart.emptyTitle": "Your cart is empty",
    "cart.emptyText": "Add a product from the store and it will show up here.",
    "cart.emptyBtn": "Browse products",
    "cart.each": "each",
    "cart.remove": "Remove",
    "cart.summary": "Order summary",
    "cart.items": "Items",
    "cart.subtotal": "Subtotal",
    "cart.delivery": "Delivery",
    "cart.free": "Free",
    "cart.total": "Total",
    "cart.checkout": "Continue to checkout",
    "cart.continue": "Continue shopping",
    "cart.note": "Delivery is free on orders over EGP 1,000.",
    "cart.emptyLine": "Your cart is empty.",

    "checkout.title": "Checkout",
    "checkout.sub": "Fill in your details and choose how you want to pay.",
    "checkout.deliveryDetails": "Delivery details",
    "field.name": "Full name",
    "field.phone": "Phone number",
    "field.city": "City",
    "field.address": "Delivery address",
    "field.cardName": "Name on card",
    "field.cardNumber": "Card number",
    "field.expiry": "Expiry date",
    "field.cvv": "CVV",
    "ph.name": "Ahmed Mohamed",
    "ph.phone": "01012345678",
    "ph.city": "Cairo",
    "ph.address": "Street, building, floor, apartment",
    "ph.cardName": "AHMED MOHAMED",
    "err.name": "Please write your full name.",
    "err.phone": "Enter a valid Egyptian mobile number.",
    "err.city": "Please write your city.",
    "err.address": "Please write the address for delivery.",
    "err.cardName": "Please write the name on the card.",
    "err.cardNumber": "Card number must be 16 digits.",
    "err.expiry": "Use MM/YY and a date that is not past.",
    "err.cvv": "CVV must be 3 or 4 digits.",
    "checkout.payment": "Payment method",
    "pay.cod": "Cash on delivery",
    "pay.codNote": "Pay the courier when your order arrives.",
    "pay.card": "Card",
    "pay.cardNote": "Visa or Mastercard, paid online.",
    "checkout.notice": "This is a course project. No card is charged and no real payment is processed.",
    "checkout.place": "Place order",
    "checkout.error": "Please check the highlighted fields.",
    "checkout.yourOrder": "Your order",
    "checkout.back": "Back to cart",

    "conf.thanks": "Thank you for your order!",
    "conf.sub": "We have received your order and will call you to confirm delivery.",
    "conf.items": "Your items",
    "conf.total": "Order total",
    "conf.details": "Order details",
    "conf.payment": "Payment method",
    "conf.date": "Placed on",
    "conf.name": "Deliver to",
    "conf.phone": "Phone",
    "conf.address": "Address",
    "conf.back": "Back to store",
    "conf.cardEnding": "Card ending in",
    "conf.noneTitle": "No order to show",
    "conf.noneText": "Place an order first and the confirmation will appear here.",
    "conf.noneBtn": "Go to the store",

    "auth.welcome": "Welcome back",
    "auth.sub": "Log in to shop phone accessories.",
    "auth.email": "Email",
    "auth.password": "Password",
    "auth.login": "Log in",
    "auth.signup": "Sign up",
    "auth.noAccount": "Don't have an account?",
    "auth.hasAccount": "Already have an account?",
    "auth.note": "Demo login: any email and a password of 4 or more characters.",
    "auth.titleSignup": "Create your account",
    "auth.subSignup": "Sign up and start shopping.",
    "auth.errEmail": "Enter a valid email address.",
    "auth.errPassword": "Password must be at least 4 characters.",
    "auth.errFields": "Check the highlighted fields.",
    "auth.okLogin": "Logged in. Opening the store…",
    "auth.okSignup": "Account created. Opening the store…",
    "auth.heroTitle": "Everything your phone needs",
    "auth.heroText": "Cases, chargers, cables and audio, delivered across Egypt.",
    "profile.open": "Profile",
    "profile.title": "Your profile",
    "profile.guest": "Guest",
    "profile.noEmail": "No email yet",
    "profile.edit": "Edit",
    "profile.name": "Name",
    "profile.email": "Email",
    "profile.photo": "Photo",
    "profile.choose": "Choose a photo",
    "profile.remove": "Remove photo",
    "profile.save": "Save",
    "profile.cancel": "Cancel",
    "profile.saved": "Saved",
    "profile.ready": "Photo ready. Press Save to keep it.",
    "profile.photoBig": "That photo is too big. Choose one under 500 KB.",
    "profile.badEmail": "Enter a valid email address.",
    "profile.close": "Close",
    "profile.logout": "Log out",
    "toast.added": "{name} added to cart",
    "toast.removed": "{name} removed from cart",
    "toast.qty": "{name}: quantity {qty}",
    "toast.login": "Logged in. Welcome back!",
    "toast.logout": "Logged out",
    "toast.profileSaved": "Profile saved",
    "toast.photoAdded": "Photo added",
    "toast.photoRemoved": "Photo removed",
    "toast.orderPlaced": "Order {number} placed. Thank you!",
    "toast.signup": "Account created. Welcome!",
    "auth.name": "Full name",
    "auth.age": "Age",
    "auth.gender": "Gender",
    "auth.choose": "Choose",
    "auth.male": "Male",
    "auth.female": "Female",
    "auth.other": "Prefer not to say",
    "auth.phone": "Phone number",
    "auth.confirm": "Confirm password",
    "auth.errName": "Please write your full name.",
    "auth.birth": "Birth month and year",
    "ph.birth": "e.g. 2004-05",
    "ph.password": "Your password",
    "auth.ageIs": "Your age: {n}",
    "auth.pickBirth": "Tap the box and pick the month and year you were born.",
    "auth.errBirth": "Choose your birth month and year.",
    "auth.errBirthFuture": "The birth month cannot be in the future.",
    "auth.errAge": "You must be between 13 and 100 years old.",
    "auth.errGender": "Please choose a gender.",
    "auth.errConfirm": "The two passwords do not match.",
    "auth.errTaken": "An account with this email already exists.",
    "ph.age": "e.g. 21",
    "profile.age": "Age",
    "profile.birth": "Birth month and year",
    "profile.gender": "Gender",
    "profile.phone": "Phone",
    "profile.none": "Not set"
  },

  ar: {
    "nav.all": "كل المنتجات",
    "nav.cases": "جرابات",
    "nav.audio": "سماعات",
    "nav.power": "شواحن",
    "nav.stands": "حوامل",
    "header.search": "ابحث عن منتج، مثلاً شاحن",
    "header.cart": "السلة",
    "header.clear": "مسح البحث",
    "header.lang": "التبديل للإنجليزي",

    "offer.free": "توصيل مجاني للطلبات فوق 1000 جنيه",
    "offer.cod": "الدفع عند الاستلام في كل مصر",
    "offer.new": "وصل حديثاً: شواحن GaN بقدرة 65 وات",
    "offer.pay": "ادفع بالكارت أو كاش وقت الطلب",

    "store.title": "كل المنتجات",
    "product.add": "أضف للسلة",
    "product.added": "تمت الإضافة ✓",
    "store.emptyTitle": "مفيش نتائج",
    "store.emptyText": "مفيش منتج في القسم ده مطابق لكلامك.",
    "store.emptyReset": "مسح البحث",
    "footer.text": "كليك ستور — كل اللي موبايلك محتاجه. مشروع جامعي، مفيش دفع حقيقي.",

    "cart.title": "سلة المشتريات",
    "cart.sub": "راجع طلبك قبل الدفع.",
    "cart.emptyTitle": "السلة فاضية",
    "cart.emptyText": "ضيف منتج من المتجر وهتلاقيه هنا.",
    "cart.emptyBtn": "تصفح المنتجات",
    "cart.each": "للوحدة",
    "cart.remove": "حذف",
    "cart.summary": "ملخص الطلب",
    "cart.items": "عدد المنتجات",
    "cart.subtotal": "المجموع",
    "cart.delivery": "التوصيل",
    "cart.free": "مجاني",
    "cart.total": "الإجمالي",
    "cart.checkout": "كمل للدفع",
    "cart.continue": "كمل تسوق",
    "cart.note": "التوصيل مجاني للطلبات فوق 1000 جنيه.",
    "cart.emptyLine": "السلة فاضية.",

    "checkout.title": "إتمام الطلب",
    "checkout.sub": "اكتب بياناتك واختار طريقة الدفع.",
    "checkout.deliveryDetails": "بيانات التوصيل",
    "field.name": "الاسم بالكامل",
    "field.phone": "رقم الموبايل",
    "field.city": "المدينة",
    "field.address": "عنوان التوصيل",
    "field.cardName": "الاسم على الكارت",
    "field.cardNumber": "رقم الكارت",
    "field.expiry": "تاريخ الانتهاء",
    "field.cvv": "الكود السري (CVV)",
    "ph.name": "أحمد محمد",
    "ph.phone": "01012345678",
    "ph.city": "القاهرة",
    "ph.address": "الشارع، العمارة، الدور، الشقة",
    "ph.cardName": "أحمد محمد",
    "err.name": "اكتب اسمك بالكامل.",
    "err.phone": "اكتب رقم موبايل مصري صحيح.",
    "err.city": "اكتب اسم المدينة.",
    "err.address": "اكتب عنوان التوصيل.",
    "err.cardName": "اكتب الاسم اللي على الكارت.",
    "err.cardNumber": "رقم الكارت لازم 16 رقم.",
    "err.expiry": "اكتب التاريخ بصيغة MM/YY وميكونش فات.",
    "err.cvv": "الكود السري لازم 3 أو 4 أرقام.",
    "checkout.payment": "طريقة الدفع",
    "pay.cod": "الدفع عند الاستلام",
    "pay.codNote": "ادفع للمندوب لما الطلب يوصلك.",
    "pay.card": "كارت",
    "pay.cardNote": "فيزا أو ماستركارد، دفع أونلاين.",
    "checkout.notice": "ده مشروع جامعي. مفيش كارت بيتخصم منه ومفيش دفع حقيقي.",
    "checkout.place": "تأكيد الطلب",
    "checkout.error": "راجع الحقول المعلّمة بالأحمر.",
    "checkout.yourOrder": "طلبك",
    "checkout.back": "رجوع للسلة",

    "conf.thanks": "شكراً على طلبك!",
    "conf.sub": "استلمنا طلبك وهنكلمك لتأكيد التوصيل.",
    "conf.items": "المنتجات",
    "conf.total": "إجمالي الطلب",
    "conf.details": "تفاصيل الطلب",
    "conf.payment": "طريقة الدفع",
    "conf.date": "تاريخ الطلب",
    "conf.name": "التوصيل لـ",
    "conf.phone": "الموبايل",
    "conf.address": "العنوان",
    "conf.back": "رجوع للمتجر",
    "conf.cardEnding": "كارت ينتهي بـ",
    "conf.noneTitle": "مفيش طلب لعرضه",
    "conf.noneText": "اعمل طلب الأول وبعدين هيظهر هنا.",
    "conf.noneBtn": "روح للمتجر",

    "auth.welcome": "أهلاً بيك",
    "auth.sub": "سجل دخولك تشتري إكسسوارات الموبايل.",
    "auth.email": "الإيميل",
    "auth.password": "الباسورد",
    "auth.login": "تسجيل الدخول",
    "auth.signup": "حساب جديد",
    "auth.noAccount": "معندكش حساب؟",
    "auth.hasAccount": "عندك حساب بالفعل؟",
    "auth.note": "نسخة تجريبية: أي إيميل وباسورد 4 حروف أو أكتر.",
    "auth.titleSignup": "اعمل حسابك",
    "auth.subSignup": "سجل وابدأ التسوق.",
    "auth.errEmail": "اكتب إيميل صحيح.",
    "auth.errPassword": "الباسورد لازم 4 حروف على الأقل.",
    "auth.errFields": "راجع الحقول المعلّمة بالأحمر.",
    "auth.okLogin": "تم تسجيل الدخول. بنفتح المتجر…",
    "auth.okSignup": "تم إنشاء الحساب. بنفتح المتجر…",
    "auth.heroTitle": "كل اللي موبايلك محتاجه",
    "auth.heroText": "جرابات وشواحن وكابلات وسماعات، توصيل في كل مصر.",
    "profile.open": "البروفايل",
    "profile.title": "بروفايلك",
    "profile.guest": "زائر",
    "profile.noEmail": "مفيش إيميل",
    "profile.edit": "تعديل",
    "profile.name": "الاسم",
    "profile.email": "الإيميل",
    "profile.photo": "الصورة",
    "profile.choose": "اختار صورة",
    "profile.remove": "شيل الصورة",
    "profile.save": "حفظ",
    "profile.cancel": "إلغاء",
    "profile.saved": "تم الحفظ",
    "profile.ready": "الصورة جاهزة. اضغط حفظ عشان تتحفظ.",
    "profile.photoBig": "الصورة كبيرة، اختار صورة أقل من 500 كيلوبايت.",
    "profile.badEmail": "اكتب إيميل صحيح.",
    "profile.close": "إغلاق",
    "profile.logout": "تسجيل الخروج",
    "toast.added": "تمت إضافة {name} للسلة",
    "toast.removed": "تم حذف {name} من السلة",
    "toast.qty": "{name}: الكمية {qty}",
    "toast.login": "تم تسجيل الدخول. أهلاً بيك!",
    "toast.logout": "تم تسجيل الخروج",
    "toast.profileSaved": "تم حفظ البروفايل",
    "toast.photoAdded": "تمت إضافة الصورة",
    "toast.photoRemoved": "تم حذف الصورة",
    "toast.orderPlaced": "تم تسجيل طلبك {number}. شكراً!",
    "toast.signup": "تم إنشاء الحساب. أهلاً بيك!",
    "auth.name": "الاسم بالكامل",
    "auth.age": "السن",
    "auth.gender": "النوع",
    "auth.choose": "اختار",
    "auth.male": "ذكر",
    "auth.female": "أنثى",
    "auth.other": "أفضل عدم الذكر",
    "auth.phone": "رقم الموبايل",
    "auth.confirm": "تأكيد الباسورد",
    "auth.errName": "اكتب اسمك بالكامل.",
    "auth.birth": "شهر وسنة الميلاد",
    "ph.birth": "مثلاً 2004-05",
    "ph.password": "الباسورد بتاعك",
    "auth.ageIs": "سنك: {n}",
    "auth.pickBirth": "دوس على الخانة واختار شهر وسنة ميلادك.",
    "auth.errBirth": "اختار شهر وسنة الميلاد.",
    "auth.errBirthFuture": "شهر الميلاد مينفعش يكون في المستقبل.",
    "auth.errAge": "السن لازم يكون بين 13 و 100 سنة.",
    "auth.errGender": "اختار النوع.",
    "auth.errConfirm": "الباسوردين مش متطابقين.",
    "auth.errTaken": "فيه حساب بنفس الإيميل ده بالفعل.",
    "ph.age": "مثلاً 21",
    "profile.age": "السن",
    "profile.birth": "شهر وسنة الميلاد",
    "profile.gender": "النوع",
    "profile.phone": "الموبايل",
    "profile.none": "مش متحدد"
  }
};

// The chosen language is kept in the browser, like the cart.
const LANG_KEY = "clickStoreLang";

function currentLang() {
  try {
    return localStorage.getItem(LANG_KEY) === "ar" ? "ar" : "en";
  } catch (error) {
    return "en";
  }
}

function isArabic() {
  return currentLang() === "ar";
}

// One word, in the language that is on now.
function t(key) {
  const lang = currentLang();
  return (texts[lang] && texts[lang][key]) || texts.en[key] || key;
}

// Prices read the same way in both languages.
function money(value) {
  const number = value.toLocaleString("en-EG");
  return isArabic() ? number + " جنيه" : number + " EGP";
}

// Write every piece of text that carries a data-i18n key, and turn the page
// around for Arabic.
function applyLanguage() {
  const arabic = isArabic();

  document.documentElement.lang = arabic ? "ar" : "en";
  document.documentElement.dir = arabic ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach(element => {
    element.textContent = t(element.dataset.i18n);
  });

  document.querySelectorAll("[data-i18n-ph]").forEach(element => {
    element.placeholder = t(element.dataset.i18nPh);
  });

  document.querySelectorAll("[data-i18n-label]").forEach(element => {
    element.setAttribute("aria-label", t(element.dataset.i18nLabel));
  });

  const toggle = document.getElementById("langToggle");
  if (toggle) {
    toggle.textContent = arabic ? "EN" : "عربي";
    toggle.setAttribute("aria-label", t("header.lang"));
  }
}

// Switch language, then let the page redraw anything it built itself.
function switchLanguage() {
  const next = isArabic() ? "en" : "ar";
  try {
    localStorage.setItem(LANG_KEY, next);
  } catch (error) {
    console.log("The language could not be saved.");
  }
  applyLanguage();
  document.dispatchEvent(new Event("languagechange"));
}

document.addEventListener("DOMContentLoaded", () => {
  applyLanguage();
  const toggle = document.getElementById("langToggle");
  if (toggle) {
    toggle.addEventListener("click", switchLanguage);
  }
});
