const API_URL = "https://fakestoreapi.com/products";
const CART_KEY = "ShopNestCartItems";

const productContainer  = document.getElementById("productContainer");
const loading           = document.getElementById("loading");
const cartCount         = document.getElementById("cartCount");
const searchForm        = document.getElementById("searchForm");
const searchInput       = document.getElementById("searchInput");
const noResults         = document.getElementById("noResults");
const filterCategory    = document.getElementById("filterCategory");
const newsletterForm    = document.getElementById("newsletterForm");
const cartItems         = document.getElementById("cartItems");
const cartTotal         = document.getElementById("cartTotal");
const productCategories = document.getElementById("product-categories");

let allProducts = [];
let activeCategory = "All";
let searchTerm = "";

let cart = loadCart();

// const CATEGORY_MAP = {
//     "men's clothing": "Men's clothing",
//     "women's clothing": "Women's clothing",
//     "electronics": "Electronics",
//     "jewelery": "Jewelery"
// };

const CATEGORY_ICONS = {
    "electronics": "bi-laptop",
    "men's clothing": "bi-person-standing-dress",
    "women's clothing": "bi-person-standing-dress",
    "jewelery": "bi-gem"
};

function starsHtml(rate) {
    let html = "";
    for (let i = 1; i <= 5; i++) {
        if (rate >= i) {
            html += '<i class="bi bi-star-fill"></i>';
        } else if (rate >= i - 0.5) { 
            html += '<i class="bi bi-star-half"></i>';
        } else {
            html += '<i class="bi bi-star"></i>';
        }
    }
    return html;
}

// Function to fetch products from the API
async function fetchProducts() {
    try {
        const response = await fetch(API_URL);
        
        if(!response.ok) {
            throw new Error("Failed to fetch product details");
        }
        
        const products = await response.json();

        // Hide the loading spinner and show the product container
        loading.classList.add("d-none");
        productContainer.classList.remove("d-none");

        allProducts = products;
        displayProducts(products);
        getProductCategory();
        renderFilterButtons();
        renderCart();
        applyFilters();
    }
    catch(error) {
        console.error(error.message);
        loading.classList.remove("d-none");
        productContainer.classList.add("d-none");
    }    
}

// Function to display products on the page
function displayProducts(products) {
    products.forEach(product => {
        productContainer.innerHTML += `
            <div class="col-12 col-sm-6 col-md-4 col-lg-3">
                <article class="product-card h-100">
                    <div class="position-relative">
                        <span class="badge bg-warning text-dark position-absolute top-0 end-0 m-2">${product.rating.rate}</span>
                        <span class="badge bg-dark position-absolute top-0 start-0 m-2">${toCapitalize(product.category)}</span>
                        <img src="${product.image}" class="card-img-top p-4" alt="${product.title}" style="height:250px; object-fit: contain;">
                    </div>
                    
                    <div class="product-body">
                        <h3 class="product-name text-truncate">${product.title}</h3>
                        <p class="product-description text-muted">${product.description.substring(0, 80)}...</p>
                        <div class="stars" aria-label="Rated ${product.rating.rate} out of 5">
                           ${starsHtml(product.rating.rate)}
                            <span>${product.rating.rate}</span>
                        </div>
                        <p class="price"> <strong>&#8377;${product.price.toFixed(2)}</strong></p>
                        
                        <div class="card-actions" data-id="${product.id}">
                            ${productActionsHtml(product.id)}
                        </div>
                    </div>
                </article>
            </div>
        `;
    });
}

fetchProducts(); // Fetch products when the page loads


const getCategoryList = () => [...new Set(allProducts.map(p => p.category))];

// Function to display product categories
function getProductCategory() {
    productCategories.innerHTML = getCategoryList().map((category, index) => `
        <div class="col-6 col-md-3">
            <a href="#" class="category-tile tile-${index + 1} category-${category}" data-category="${toCapitalize(category)}">
                <i class="bi ${CATEGORY_ICONS[category] || "bi-tag"}"></i>
                <span>${toCapitalize(category)}</span>
            </a>
        </div>
    `).join("");
}


function renderFilterButtons() {
    filterCategory.innerHTML = ["All", ...getCategoryList()].map(category => `
        <button class="btn btn-filter ${category === activeCategory ? "active" : ""}" data-category="${toCapitalize(category)}">
            ${toCapitalize(category)}
        </button>
    `).join("");
}

const toCapitalize = (str) => {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

function productActionsHtml(productId) {
    const product = cart.find(i => i.id === productId);

    if(!product) {
        return `<button class="btn btn-brand w-100 mt-3" data-action="add">Add to cart</button>`;
    } else {
        return `
            <div class="qty-control d-flex align-items-center justify-content-between mt-3">
                <button class="btn btn-outline-secondary" data-action="decrease" aria-label="Decrease quantity">&minus;</button>
                <span class="qty">${product.quantity}</span>
                <button class="btn btn-outline-secondary" data-action="increase" aria-label="Increase quantity">+</button>
            </div>
        `;
    }
}

function syncProductAction() {
    productContainer.querySelectorAll(".card-actions").forEach(box => {
        box.innerHTML = productActionsHtml(Number(box.dataset.id));
    });
}

function loadCart() {
    try {
        const saved = JSON.parse(localStorage.getItem(CART_KEY));
        return saved ? saved : [];
    } catch(err) {
        console.log("Cart loading is failure");
        return [];
    }
}

// Function to add a product to the cart
function addToCart(productId) {
    // Implementation for adding product to cart
    const product = allProducts.find(p => p.id === productId);
    if(!product) {
        console.error("Product not found");
        return;
    }

    const item = cart.find(item => item.id === productId);
    if(item) {
        item.quantity += 1;
    } else {
        cart.push({ id: product.id, name: product.title, price: product.price, imageUrl: product.image, quantity: 1 });
    }

    updateCart();
    // showAddedMessage(productId);
}

function updateCart() {
    saveCart();
    renderCart();
    syncProductAction();
}

function saveCart() {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
}


// function showAddedMessage(productId) {
//     const button = document.querySelector(`button[data-add="${productId}"]`).classList;

//     if(!button) {
//         console.error("Button not found for product ID:", productId);
//         return;
//     }
//     button.textContent = "Added!";

//     setTimeout(() => {
//         button.textContent = "Add to cart";
//     }, 1000);
// }

// Function to update the cart item quantity
function changeQuantity(productId, change) {
    const product = cart.find(i => i.id === productId);
    if(!product) return;

    product.quantity = Math.max(1, product.quantity + change);

    updateCart();

}

// Function to remove the item from cart
function removeFromCart(productId) {
    const index = cart.findIndex(i => i.id === productId);

    if(index !== -1) {
        cart.splice(index, 1);
    }

    updateCart();
}


function renderCart() {
    const totalQuantity = cart.reduce((sum, i) => sum + i.quantity, 0);
    const totalPrice = cart.reduce((sum, i) => sum + i.quantity * i.price , 0);

    // console.log(`Total Quantity is ${totalQuantity} And Total Price is ${totalPrice}`);
    cartCount.textContent = totalQuantity;
    cartTotal.innerHTML = formatPrice(totalPrice);

    if(cart.length === 0) {
        cartItems.innerHTML = `<p class="text-muted text-center py-5">Your cart is empty</p>`;
        return;
    }
    // console.log(`Cart Items = ${cart}`);

    cartItems.innerHTML = cart.map(product => `
        <div class="cart-item d-flex gap-3 align-item-center" data-id="${(product.id)}">
            <img src="${(product.imageUrl)}" alt="${(product.name)}">
            <div class="flex-grow-1">
                <h3 class="cart-item-name">${product.name}</h3>
                <p class="mb-2 fw-bold">${formatPrice(product.price * product.quantity)}</p>
                <div class="d-flex align-item-center gap-2">
                <button class="btn btn-sm btn-outline-secondary" data-action="decrease" aria-label="Decrease quantity" ${product.quantity === 1 ? "disabled" : "" }>&minus;</button>
                <span class="qty">${product.quantity}</span>
                <button class="btn btn-sm btn-outline-secondary" data-action="increase" aria-lable="Increase quantity">+</button>
                <button class="btn btn-sm btn-link text-danger ms-auto" data-action="remove">Remove</button>
                </div>
            </div>
        </div>
    `).join("");
}


const formatPrice = (value) => `&#8377;${value.toFixed(2)}`;

cartItems.addEventListener("click", function(event) {
    event.preventDefault();
    const button = event.target.closest("[data-action]");
    
    if(!button) return;

    const id = Number(button.closest(".cart-item").dataset.id);
    console.log(`Cart Items Button Event is: ${button.dataset.action} And Product ID is ${id}`);
    if(button.dataset.action === "decrease") {
        changeQuantity(id, -1);
    }
    if(button.dataset.action === "increase") {
        changeQuantity(id, 1);
    }
    if(button.dataset.action === "remove") {
        removeFromCart(id);
    }
});


productContainer.addEventListener("click", function(event) {
    event.preventDefault();
    const button = event.target.closest("[data-action]");
    
    if(!button) return;

    const id = Number(button.closest(".card-actions").dataset.id);
    console.log(`Cart Items Button Event is: ${button.dataset.action} And Product ID is ${id}`);
    if(button.dataset.action === 'add') {
        addToCart(id);
    }
    if(button.dataset.action === "increase") {
        changeQuantity(id, 1);
    }
    if(button.dataset.action === "decrease") {
        const item = cart.find(i => i.id === id);
        if(item.quantity === 1) { 
            removeFromCart(id); 
        } else { changeQuantity(id, -1); }
    }
});

// Function to get the mapped category for filtering
// const getCategory = (product) => CATEGORY_MAP[product.category] || product.category;

// Function to apply the search filter
function applyFilters() {
    const term = searchTerm.trim().toLowerCase();
    const filtered = allProducts.filter(product =>
        (activeCategory === "All" || toCapitalize(product.category) === activeCategory) &&
        (
            product.title.toLowerCase().includes(term) ||
            product.description.toLowerCase().includes(term) ||
            product.category.toLowerCase().includes(term)
        )
    );

    productContainer.innerHTML = ""; // Clear the container before displaying filtered products
    displayProducts(filtered);
    noResults.classList.toggle("d-none", filtered.length > 0);
}


// Event listeners for search input and category filter
function setCategory(category) {
    activeCategory = category;
    filterCategory.querySelectorAll("button").forEach(btn => 
        btn.classList.toggle("active", btn.dataset.category === category || (category === "All" && !btn.dataset.category))
    );
    applyFilters();
}

// Event listeners for search input
searchInput.addEventListener("input", () => {
    searchTerm = searchInput.value;
    applyFilters();
});

searchForm.addEventListener("submit", function(event) {
    event.preventDefault();
    document.getElementById("products").scrollIntoView();
});


filterCategory.addEventListener("click", function(event) {
    const button = event.target.closest("button");
    if (button) {
        setCategory(button.dataset.category || "All");
    }
});

productCategories.addEventListener("click", function(event) {
    event.preventDefault();
    const tile = event.target.closest(".category-tile");
    if (!tile) return;

    setCategory(tile.dataset.category);
    document.getElementById("products").scrollIntoView();
});

// document.querySelectorAll(".category-tile").forEach(tile => {
//     tile.addEventListener("click", function(event){
//         event.preventDefault();
//         setCategory(tile.dataset.category || "All");
//         document.getElementById("products").scrollIntoView();
//     })
// });

newsletterForm.addEventListener("submit", function(event) {
    event.preventDefault();
    newsletterForm.reset();
    newsletterForm.querySelector("button").textContent = "Subscribed!";
    setTimeout(() => {
        newsletterForm.querySelector("button").textContent = "Subscribe";
    }, 1000);
});