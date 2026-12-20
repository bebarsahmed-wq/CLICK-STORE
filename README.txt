CLICK STORE - Fundamentals of E-commerce (MIS302) project
=========================================================

HOW TO OPEN
1. Unzip this folder anywhere on your computer.
2. Double-click index.html. It opens in your browser.
3. Log in with any email and a password of 4 or more characters, and the store opens.

No installation, no server, no internet needed. Everything runs from the folder.


THE PAGES
index.html         Log in / sign up. The button switches between the two.
store.html         The shop: product grid, search box, category buttons, Add to cart.
cart.html          Your cart: quantity with plus and minus, remove, order total.
checkout.html      Delivery details, payment method (cash on delivery or card), place order.
confirmation.html  The order number, the items, the total and the payment method.

css/styles.css     One stylesheet for all five pages, plus the right-to-left rules.
js/lang.js         Every word of the site in English and Arabic, and the language button.
js/profile.js      The profile: name, email and a small photo, kept in the browser.
js/cart.js         The shared cart: saved in the browser, so every page sees the same list.
js/store.js        The product list, the search and the category filter.
js/cart-page.js    The cart page.
js/checkout.js     The checkout form, the validation and placing the order.
js/confirmation.js The confirmation page.
images/            The product pictures and the logo.


LANGUAGES
Every page has a small button in the header: "عربي" when you are reading English and
"EN" when you are reading Arabic. It switches all the text, flips the page to
right-to-left, and the choice is remembered when you move between pages.
The words live in one place, js/lang.js: the same key in English and in Arabic.
Product names carry both names in js/store.js.

PROFILE
The round button in the header (on the shop, cart and checkout pages) opens the profile:
name, email and an Edit button. Edit lets you change the name and email and pick a photo
from your computer. The photo shows straight away and is kept in the browser, so it is
still there after a reload. "Remove photo" puts the plain circle back.
A photo over 500 KB is refused with a message, because the browser storage is small.
Nothing leaves your computer: the profile is only in this browser.

HOW IT WORKS
- The products are a plain list at the top of js/store.js. Every card on the shop page is built from it.
- The search filters that list as you type, and the category buttons filter it too. Both work together.
- The cart is kept in the browser (localStorage), so it survives moving between pages.
- Delivery is 50 EGP, and free on orders over 1,000 EGP.
- Placing an order makes an order number, saves the order and empties the cart.


IMPORTANT
This is a course project. No real payment is processed and no card is charged.
The card fields only check the format (16 digits, a date that is not past, 3 or 4 CVV digits).
The last four digits of the card are shown on the confirmation page, never the whole number.
