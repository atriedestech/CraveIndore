// js/menu.js - handles displaying the menu and filtering
// TODO: Add a 'Wishlist' feature in the next version! - Rahul

// Define menu items dynamically
const menuItems = [
    // North Indian
    { name: "Butter Chicken", desc: "Creamy tomato gravy with tender chicken pieces.", price: 299, image: "assets/menu/north-indian/butter_chicken.png", category: "north-indian", isVeg: false },
    { name: "Paneer Tikka", desc: "Marinated paneer cubes grilled to perfection.", price: 249, image: "assets/menu/north-indian/paneer_tikka.png", category: "north-indian", isVeg: true },
    { name: "Hyderabadi Biryani", desc: "Aromatic long grain basmati rice with spices.", price: 349, image: "assets/menu/north-indian/hyderabadi_biryani.png", category: "north-indian", isVeg: false },
    { name: "Dal Makhani", desc: "Slow-cooked black lentils with butter and cream.", price: 220, image: "assets/menu/north-indian/dal_makhani.png", category: "north-indian", isVeg: true },
    { name: "Garlic Naan", desc: "Soft flatbread topped with garlic and butter.", price: 60, image: "assets/menu/north-indian/garlic_naan.png", category: "north-indian", isVeg: true },
    { name: "Chole Bhature", desc: "Spiced chickpeas served with fluffy fried bread.", price: 180, image: "assets/menu/north-indian/chole_bhature.png", category: "north-indian", isVeg: true },

    // South Indian
    { name: "Masala Dosa", desc: "Crispy crepe served with potato filling and chutneys.", price: 149, image: "assets/menu/south-indian/masala_dosa.png", category: "south-indian", isVeg: true },
    { name: "Idli Sambar", desc: "Steamed rice cakes served with lentil soup.", price: 110, image: "assets/menu/south-indian/idli_sambar.png", category: "south-indian", isVeg: true },
    { name: "Medu Vada", desc: "Fried lentil donuts, crispy outside, soft inside.", price: 120, image: "assets/menu/south-indian/medu_vada.png", category: "south-indian", isVeg: true },
    { name: "Uttapam", desc: "Thick pancake topped with onions and tomatoes.", price: 160, image: "assets/menu/south-indian/uttapam.png", category: "south-indian", isVeg: true },
    { name: "Rava Dosa", desc: "Crispy semolina crepe with distinct spices.", price: 170, image: "assets/menu/south-indian/rava_dosa.png", category: "south-indian", isVeg: true },
    { name: "Lemon Rice", desc: "Tangy rice flavored with lemon and peanuts.", price: 140, image: "assets/menu/south-indian/lemon_rice.png", category: "south-indian", isVeg: true },

    // Italian
    { name: "Margherita Pizza", desc: "Classic cheese pizza with fresh basil.", price: 249, image: "assets/menu/italian/pizza.png", category: "italian", isVeg: true },
    { name: "White Sauce Pasta", desc: "Creamy pasta with herbs and cheese.", price: 199, image: "assets/menu/italian/white_sauce_pasta.png", category: "italian", isVeg: true },
    { name: "Red Sauce Pasta", desc: "Penne tossed in tangy tomato basil sauce.", price: 189, image: "assets/menu/italian/red_sauce_pasta.png", category: "italian", isVeg: true },
    { name: "Garlic Bread", desc: "Toasted bread with garlic butter and herbs.", price: 129, image: "assets/menu/italian/garlic_bread.png", category: "italian", isVeg: true },
    { name: "Mushroom Risotto", desc: "Creamy Arborio rice with garlic mushrooms.", price: 290, image: "assets/menu/italian/mushroom_risotto.png", category: "italian", isVeg: true },

    // Fast Food
    { name: "Veggie Burger", desc: "Classic veggie patty with special sauce.", price: 149, image: "assets/menu/fast-food/burger.png", category: "fast-food", isVeg: true },
    { name: "Crunchy Chicken Burger", desc: "Crispy fried chicken patty with mayo.", price: 189, image: "assets/menu/fast-food/crunchy_chicken_burger.png", category: "fast-food", isVeg: false },
    { name: "Cheese Wrap", desc: "Grilled wrap filled with veggies and cheese.", price: 160, image: "assets/menu/fast-food/cheese_wrap.png", category: "fast-food", isVeg: true },
    { name: "Hot Dog", desc: "Grilled sausage with mustard and ketchup.", price: 130, image: "assets/menu/fast-food/hot_dog.png", category: "fast-food", isVeg: false },
    { name: "Tacos", desc: "Mexican style hard shells with fresh salsa.", price: 210, image: "assets/menu/fast-food/tacos.png", category: "fast-food", isVeg: false },

    // Snacks
    { name: "Samosa", desc: "Crispy fried pastry stuffed with spiced potatoes.", price: 40, image: "assets/menu/north-indian/chole_bhature.png", category: "snacks", isVeg: true },
    { name: "Pav Bhaji", desc: "Spiced mashed vegetables served with buttered bread.", price: 120, image: "assets/menu/north-indian/dal_makhani.png", category: "snacks", isVeg: true },
    { name: "Veg Spring Rolls", desc: "Crispy rolls stuffed with stir-fried veggies.", price: 110, image: "assets/menu/fast-food/cheese_wrap.png", category: "snacks", isVeg: true },
    { name: "Chicken Tikka Bites", desc: "Juicy marinated chicken bites, grilled to perfection.", price: 180, image: "assets/menu/north-indian/paneer_tikka.png", category: "snacks", isVeg: false },
    { name: "Masala Fries", desc: "Crispy fries tossed with chaat masala and lime.", price: 90, image: "assets/menu/fast-food/tacos.png", category: "snacks", isVeg: true },

    // Healthy
    { name: "Quinoa Salad Bowl", desc: "Fresh quinoa with roasted veggies and lemon dressing.", price: 220, image: "assets/menu/south-indian/lemon_rice.png", category: "healthy", isVeg: true, badge: true, calories: "320 kcal" },
    { name: "Fruit Yogurt Parfait", desc: "Layered yogurt with seasonal fruits and granola.", price: 160, image: "assets/menu/south-indian/idli_sambar.png", category: "healthy", isVeg: true, badge: true, calories: "280 kcal" },
    { name: "Grilled Chicken Salad", desc: "Tender grilled chicken on a bed of fresh greens.", price: 260, image: "assets/menu/north-indian/butter_chicken.png", category: "healthy", isVeg: false, badge: true, calories: "370 kcal" },
    { name: "Oats Upma", desc: "Nutritious oats cooked with vegetables and spices.", price: 130, image: "assets/menu/south-indian/uttapam.png", category: "healthy", isVeg: true, badge: true, calories: "210 kcal" }
];

// dynamically render menu to the DOM
function renderMenu() {
    const mainGrid = document.getElementById("menu-grid");
    const popularGrid = document.getElementById("popular-grid"); // for index.html

    if (!mainGrid && !popularGrid) return;

    // index.html gets top 4, menu.html gets all
    const itemsToRender = popularGrid ? menuItems.slice(0, 4) : menuItems;
    const targetGrid = popularGrid || mainGrid;

    let html = "";
    itemsToRender.forEach(item => {
        let badgeHtml = item.badge ? `<span class="healthy-badge">Healthy</span>` : '';
        let calHtml = item.calories ? `<div class="calories-info">🔥 ${item.calories}</div>` : '';
        let dietIcon = item.isVeg ? `<span class="diet-icon veg" title="Vegetarian"></span>` : `<span class="diet-icon non-veg" title="Non-Vegetarian"></span>`;

        html += `
            <article class="food-card" data-category="${item.category}" data-veg="${item.isVeg}">
                <div class="card-img-wrapper">
                    <img src="${item.image}" alt="${item.name}" />
                    ${badgeHtml}
                </div>
                <div class="card-body">
                    <h3>${item.name} ${dietIcon}</h3>
                    <p>${item.desc}</p>
                    ${calHtml}
                    <div class="card-footer" data-dish="${item.name}" data-price="${item.price}" data-image="${item.image}">
                        <span class="food-price">₹${item.price}</span>
                        <button class="btn-add" onclick="addToCart('${item.name}', ${item.price}, '${item.image}')">Add to Cart</button>
                    </div>
                </div>
            </article>
        `;
    });

    targetGrid.innerHTML = html;
}

// sync the menu buttons with current cart state
function updateMenuUI() {
    if (typeof getCart !== 'function') return;
    const cart = getCart();
    const containers = document.querySelectorAll(".card-footer");

    containers.forEach(function (footer) {
        const dishName = footer.getAttribute("data-dish");
        if (!dishName) return;

        const price = footer.getAttribute("data-price");
        const image = footer.getAttribute("data-image");
        const cartItem = cart.find(item => item.name === dishName);

        if (cartItem) {
            // show quantity controls
            footer.innerHTML = `
                <span class="food-price">₹${price}</span>
                <div class="qty-controls">
                    <button class="qty-btn" onclick="changeQty('${dishName}', -1)">-</button>
                    <span class="qty-val">${cartItem.qty}</span>
                    <button class="qty-btn" onclick="changeQty('${dishName}', 1)">+</button>
                </div>
            `;
        } else {
            // show add button
            footer.innerHTML = `
                <span class="food-price">₹${price}</span>
                <button class="btn-add" onclick="addToCart('${dishName}', ${price}, '${image}')">Add to Cart</button>
            `;
        }
    });
}

let activeDiet = "all";
let activeCategory = "all";

// ── Category Filter (menu page) ──
function filterMenu(category) {
    activeCategory = category;
    applyFilters();

    // update active tab
    const tabs = document.querySelectorAll(".filter-tab:not(.diet-toggle)");
    tabs.forEach(tab => tab.classList.remove("active"));
    if (event && event.target && event.target.classList.contains("filter-tab") && !event.target.classList.contains("diet-toggle")) {
        event.target.classList.add("active");
    }
}

// ── Diet Filter (menu page) ──
function filterDiet(dietType) {
    activeDiet = dietType;
    applyFilters();

    // update active diet tab
    const toggles = document.querySelectorAll(".diet-toggle");
    toggles.forEach(t => t.classList.remove("active"));
    if (event && event.target && event.target.classList.contains("diet-toggle")) {
        event.target.classList.add("active");
    }
}

function applyFilters() {
    const cards = document.querySelectorAll("#menu-grid .food-card");
    cards.forEach(card => {
        const cat = card.getAttribute("data-category");
        const isVeg = card.getAttribute("data-veg") === "true";

        const matchCat = (activeCategory === "all" || cat === activeCategory);
        const matchDiet = (activeDiet === "all" ||
            (activeDiet === "veg" && isVeg) ||
            (activeDiet === "non-veg" && !isVeg));

        if (matchCat && matchDiet) {
            card.classList.remove("hidden");
        } else {
            card.classList.add("hidden");
        }
    });
}

// ── Search Menu (menu page) ──
function searchMenu() {
    const input = document.getElementById("menu-search").value.toLowerCase();
    const cards = document.querySelectorAll("#menu-grid .food-card");

    // Reset tabs when searching
    activeCategory = "all";
    activeDiet = "all";

    document.querySelectorAll(".filter-tab:not(.diet-toggle)").forEach(t => t.classList.remove("active"));
    const allCatTab = document.querySelector(".filter-tab:not(.diet-toggle)[onclick*='all']");
    if (allCatTab) allCatTab.classList.add("active");

    document.querySelectorAll(".diet-toggle").forEach(t => t.classList.remove("active"));
    const allDietTab = document.querySelector(".diet-toggle[onclick*='all']");
    if (allDietTab) allDietTab.classList.add("active");

    cards.forEach(card => {
        const name = card.querySelector("h3").textContent.toLowerCase();
        const desc = card.querySelector("p").textContent.toLowerCase();

        if (name.includes(input) || desc.includes(input)) {
            card.classList.remove("hidden");
        } else {
            card.classList.add("hidden");
        }
    });
}
