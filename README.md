# ShopNest – E-commerce Web App

A responsive e-commerce single-page app built in two phases:

1. **HTML/CSS module:** static, responsive layout with Bootstrap.
2. **JavaScript module:** dynamic products, search, filters and a cart.

## Features

**Layout**
- Sticky navbar with logo, links, search bar and cart icon
- Hero banner with "Shop Now" and "View Deals" buttons
- Product grid, category tiles, newsletter signup and a 4-column footer
- Responsive on mobile, tablet and desktop

**JavaScript**
- Products loaded from the [FakeStore API](https://fakestoreapi.com/products) with `fetch` and `async/await`
- Product cards, category tiles and filter buttons are generated from the data
- Live search using the `input` event
- Category filter buttons that work together with search
- "No products found" message when nothing matches
- Cart panel with Add to Cart, **+**, **–**, **Remove** and a running total
- Quantity controls on each product card, kept in sync with the cart panel
- Cart saved in `localStorage` and restored on page load
- Live cart count in the header

## Tech Used

- HTML5, CSS3, JavaScript (ES6)
- Bootstrap 5 and Bootstrap Icons
- Google Fonts: Bricolage Grotesque and DM Sans
- FakeStore API

## Project Structure

```
shopnest/
├── index.html
├── styles.css
├── script.js
└── README.md
```

## How It Works

| Step | What happens |
|------|--------------|
| 1 | `fetchProducts()` loads products and stores them in `allProducts` |
| 2 | Category tiles and filter buttons are built from the unique categories |
| 3 | `applyFilters()` keeps products that match both the active category and the search text, then redraws the cards |
| 4 | Add, +, – and Remove all change the `cart` array and call `updateCart()` |
| 5 | `updateCart()` saves to `localStorage`, redraws the cart panel and count, and refreshes the card buttons |

## Main Functions

| Function | Purpose |
|----------|---------|
| `fetchProducts()` | Load data from the API |
| `displayProducts()` | Draw product cards |
| `applyFilters()` | Apply search and category together |
| `setCategory()` | Change the active category and highlight its button |
| `addToCart()`, `changeQuantity()`, `removeFromCart()` | Change the cart |
| `renderCart()` | Draw the cart panel, total and header count |
| `loadCart()`, `saveCart()` | Read and write `localStorage` |