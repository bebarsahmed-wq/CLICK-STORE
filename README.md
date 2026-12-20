# CLICK STORE

A small e-commerce shop built with plain HTML, CSS and JavaScript for the Fundamentals of E-commerce (MIS302) course. No frameworks, no build step, no server.

## How to open it

1. Download or clone this repository.
2. Double-click `index.html`.
3. Log in with any email and a password of 4 or more characters, and the shop opens.

Everything runs from the folder, offline.

## The five pages

| Page | What it does |
| --- | --- |
| `index.html` | Log in / sign up. The button switches between the two. |
| `store.html` | The shop: product grid, search that filters as you type, category buttons, add to cart. |
| `cart.html` | The cart: quantity with plus and minus, remove, delivery and order total. |
| `checkout.html` | Delivery details, payment method (cash on delivery or card), place order. |
| `confirmation.html` | Order number, the items, the total, the payment method and a thank-you. |

## Features

- **English and Arabic**, with a language button in the header on every page. Arabic switches the whole page to right to left, and the choice is remembered.
- **Search** filters the products as you type and works together with the category buttons.
- **Cart** is saved in the browser, so it survives moving between pages.
- **Checkout** validates the fields, including an Egyptian mobile number check, and accepts cash on delivery or a card.
- **Sign up** with full name, birth month and year (the age is worked out and shown as you pick), gender, Egyptian mobile number, email and a password typed twice. Every field is checked, the email must not already be used, and the account is saved in the browser.
- **Profile**: name, email, age, gender, phone and a photo, kept in the browser. The email comes back filled in by itself from the saved account.
- **Animations** in plain CSS: a moving offers bar, sections fading in, cards lifting on hover, a cart badge that pops.
- **Popout messages** (toasts) for adding to the cart, changing a quantity, removing an item, logging in and out, saving the profile, adding or removing a photo, and placing an order. They stack, dismiss themselves, and follow the chosen language.

## Structure

```
index.html  store.html  cart.html  checkout.html  confirmation.html
README.md         this file
README.txt        the same instructions as a plain text file inside the folder
css/styles.css
js/lang.js         all the words in both languages
js/storage.js      the saved accounts and the profile
js/validate.js     the shared checks: email, Egyptian mobile, age
js/cart.js         the shared cart
js/store.js        products, search, categories
js/cart-page.js    the cart page
js/checkout.js     the checkout form and validation
js/confirmation.js the confirmation page
js/auth.js         the login page
js/profile.js      the profile
js/toast.js        the small popout messages
images/            product photos and the logo
```

## Note

This is a course project. No real payment is processed and no card is charged.
Accounts are demo accounts: they live in this browser only and are never sent anywhere.
Passwords are checked in the form but are not stored. The card fields only check the format, and the last four digits are shown on the confirmation page, never the whole number.
