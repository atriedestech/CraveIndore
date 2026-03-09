// js/cart.js - handles cart state, logic, and rendering

// get cart from localStorage
function getCart() {
    // Rahul: Get the cart from session storage or use empty array
    const cartData = localStorage.getItem("cart");
    if (cartData) {
        return JSON.parse(cartData);
    }
    console.log("No cart found in localStorage, returning empty array.");
    return [];
}

// save cart to localStorage
function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
}

// add item to cart
function addToCart(name, price, image) {
    const cart = getCart();
    let found = false;

    for (let i = 0; i < cart.length; i++) {
        if (cart[i].name === name) {
            cart[i].qty = cart[i].qty + 1;
            found = true;
            break;
        }
    }

    if (!found) {
        cart.push({
            name: name,
            price: price,
            image: image,
            qty: 1
        });
    }

    saveCart(cart);
    updateCartCount();
    if (typeof updateMenuUI === 'function') updateMenuUI();
    showToast(name + " added to cart!");
    console.log("DEBUG: Added " + name + " to cart. Current size: " + cart.length);
}

// increase or decrease quantity from menu
function changeQty(name, delta) {
    const cart = getCart();
    for (let i = 0; i < cart.length; i++) {
        if (cart[i].name === name) {
            cart[i].qty = cart[i].qty + delta;

            // if qty becomes 0, remove it
            if (cart[i].qty <= 0) {
                cart.splice(i, 1);
            }
            break;
        }
    }
    saveCart(cart);
    updateCartCount();
    if (typeof updateMenuUI === 'function') updateMenuUI();

    // if on cart page, update that too
    if (document.getElementById("cart-items")) {
        displayCart();
    }
}

// remove item from cart
function removeFromCart(name) {
    const cart = getCart();
    const updatedCart = [];

    for (let i = 0; i < cart.length; i++) {
        if (cart[i].name !== name) {
            updatedCart.push(cart[i]);
        }
    }

    saveCart(updatedCart);
    displayCart();
    updateCartCount();
    if (typeof updateMenuUI === 'function') updateMenuUI();
}

// update cart count badge in navbar
function updateCartCount() {
    const countEl = document.getElementById("cart-count");
    if (countEl) {
        const cart = getCart();
        let total = 0;
        for (let i = 0; i < cart.length; i++) {
            total = total + cart[i].qty;
        }
        countEl.textContent = total;
    }
}

// show cart items on cart.html
function displayCart() {
    const cartItemsDiv = document.getElementById("cart-items");
    if (!cartItemsDiv) return;
    const cart = getCart();

    if (cart.length === 0) {
        cartItemsDiv.innerHTML = `
            <div class='cart-empty'>
                <span class="cart-empty-icon">😢</span>
                <h3>Your cart is lonely</h3>
                <p>Looks like you haven't added anything yet. Let's find something delicious!</p>
                <a href='menu.html' class='btn btn-primary'>Browse the Menu</a>
            </div>
        `;
        updateSummary(0);
        return;
    }

    let html = "";
    let subtotal = 0;

    for (let i = 0; i < cart.length; i++) {
        const item = cart[i];
        const itemTotal = item.price * item.qty;
        subtotal = subtotal + itemTotal;

        html += "<div class='cart-item'>";
        html += "<div class='cart-item-info'>";
        html += "<img src='" + item.image + "' alt='" + item.name + "'>";
        html += "<div class='cart-item-details'>";
        html += "<div class='cart-item-name'>" + item.name + "</div>";
        html += "<div class='cart-item-unit'>\u20b9" + item.price + " per item</div>";
        html += "</div>";
        html += "</div>";
        html += "<div class='cart-item-right'>";
        html += "<div class='qty-controls'>";
        html += "<button class='qty-btn' onclick=\"cartChangeQty('" + item.name + "', -1)\">-</button>";
        html += "<span class='qty-val'>" + item.qty + "</span>";
        html += "<button class='qty-btn' onclick=\"cartChangeQty('" + item.name + "', 1)\">+</button>";
        html += "</div>";
        html += "<div class='cart-item-price'>\u20b9" + itemTotal + "</div>";
        html += "<button class='btn-remove' onclick=\"removeFromCart('" + item.name + "')\">✕ Remove</button>";
        html += "</div>";
        html += "</div>";
    }

    cartItemsDiv.innerHTML = html;
    updateSummary(subtotal);
}

// change quantity directly from cart page
function cartChangeQty(name, delta) {
    const cart = getCart();
    for (let i = 0; i < cart.length; i++) {
        if (cart[i].name === name) {
            cart[i].qty = cart[i].qty + delta;
            if (cart[i].qty <= 0) {
                cart.splice(i, 1);
            }
            break;
        }
    }
    saveCart(cart);
    updateCartCount();
    displayCart();
    if (typeof updateMenuUI === 'function') updateMenuUI();
}

// place order with delivery details
function placeOrder(event) {
    event.preventDefault();

    const cart = getCart();
    if (cart.length === 0) {
        alert("Your cart is empty! Please add some items first.");
        return;
    }

    const name = document.getElementById("delivery-name").value.trim();
    const mobile = document.getElementById("delivery-mobile").value.trim();
    const address = document.getElementById("delivery-address").value.trim();
    let valid = true;

    const nameError = document.getElementById("delivery-name-error");
    if (name === "") {
        nameError.textContent = "Name is required.";
        valid = false;
    } else {
        nameError.textContent = "";
    }

    const mobileError = document.getElementById("delivery-mobile-error");
    if (mobile === "" || !/^[0-9]{10}$/.test(mobile)) {
        mobileError.textContent = "Please enter a valid 10-digit mobile number.";
        valid = false;
    } else {
        mobileError.textContent = "";
    }

    const addressError = document.getElementById("delivery-address-error");
    if (address === "") {
        addressError.textContent = "Address is required.";
        valid = false;
    } else {
        addressError.textContent = "";
    }

    if (valid) {
        // Show loading spinner (simulated API call)
        const loader = document.getElementById("loading-overlay");
        if (loader) loader.style.display = "flex";

        setTimeout(function () {
            if (loader) loader.style.display = "none";

            // clear cart after placing order
            saveCart([]);
            updateCartCount();
            alert("🎉 Order placed successfully!\n\nThank you, " + name + "!\nYour food will be delivered to:\n" + address + "\n\nEstimated time: 30-45 minutes.");
            window.location.href = "index.html";
        }, 1500);
    }
}

// update price totals in order summary
function updateSummary(subtotal) {
    const deliveryFee = subtotal > 0 ? 40 : 0;
    const subtotalEl = document.getElementById("subtotal");
    const deliveryFeeEl = document.getElementById("delivery-fee");
    const totalEl = document.getElementById("grand-total");

    if (subtotalEl) subtotalEl.textContent = "\u20b9" + subtotal;
    if (deliveryFeeEl) deliveryFeeEl.textContent = "\u20b9" + deliveryFee;
    if (totalEl) totalEl.textContent = "\u20b9" + (subtotal + deliveryFee);
}

// ── Toast Notifications ──
function showToast(message) {
    let container = document.getElementById("toast-container");
    if (!container) {
        container = document.createElement("div");
        container.className = "toast-container";
        container.id = "toast-container";
        container.setAttribute("aria-live", "polite"); // accessibility bonus
        document.body.appendChild(container);
    }

    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerHTML = '<span class="toast-icon">✅</span><span>' + message + '</span>';
    container.appendChild(toast);

    // auto-dismiss after 2.5 seconds
    setTimeout(function () {
        toast.classList.add("toast-out");
        setTimeout(function () {
            toast.remove();
        }, 300);
    }, 2500);
}
