/**
 * DEVELOPER NOTE: 
 * This main controller manages the page initialization and interactive components.
 * To provide a custom experience, I've implemented a Scroll Reveal effect 
 * using the Intersection Observer API.
 */

window.onload = function () {
    if (typeof renderMenu === 'function') renderMenu();
    if (typeof updateCartCount === 'function') updateCartCount();

    // Check for search parameter in URL
    const urlParams = new URLSearchParams(window.location.search);
    const searchQuery = urlParams.get('search');
    if (searchQuery && document.getElementById("menu-search")) {
        document.getElementById("menu-search").value = searchQuery;
        searchMenu();
    }

    // Conditional view rendering
    if (typeof displayCart === 'function' && document.getElementById("cart-items")) {
        displayCart();
    }

    if (typeof updateMenuUI === 'function') updateMenuUI();

    // Session-based authentication check (site-wide)
    checkAuthStatus();

    // Event listeners for forms (Auth and Checkouts)
    const loginForm = document.getElementById("login-form");
    if (loginForm) {
        loginForm.addEventListener("submit", validateLogin);
    }

    const signupForm = document.getElementById("signup-form");
    if (signupForm) {
        signupForm.addEventListener("submit", validateSignup);
    }

    const deliveryForm = document.getElementById("delivery-form");
    if (deliveryForm) {
        deliveryForm.addEventListener("submit", placeOrder);
    }

    // Initialize custom UI effects
    setupFadeInOnScroll(); // Renamed this from initScrollReveal - Rahul
};

/**
 * Custom Scroll Reveal Animation - Rahul
 * I learned about Intersection Observer in a YouTube tutorial. 
 * Fade in elements when you scroll to them.
 */
function setupFadeInOnScroll() {
    const options = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.remove('reveal-hidden');
                entry.target.classList.add('reveal-visible');
                observer.unobserve(entry.target);
            }
        });
    }, options);

    const targets = document.querySelectorAll('.food-card, .section-title, .feature-card, .step-card');
    targets.forEach(target => {
        // only hide elements that aren't already visible in the viewport
        const rect = target.getBoundingClientRect();
        const inView = rect.top < window.innerHeight && rect.bottom > 0;
        if (!inView) {
            target.classList.add('reveal-hidden');
            observer.observe(target);
        }
    });
}

/**
 * Handle Search from Homepage
 */
function handleHomeSearch() {
    const input = document.getElementById("search-input");
    if (!input) return;
    const query = input.value.trim();
    if (query) {
        window.location.href = `menu.html?search=${encodeURIComponent(query)}`;
    }
}

/**
 * Site-wide Authentication Sync
 * Updates the navbar based on the currentUser in localStorage.
 */
function checkAuthStatus() {
    const user = localStorage.getItem('currentUser');
    const navLinks = document.querySelector(".nav-links");
    if (!navLinks) return;

    if (user) {
        const userData = JSON.parse(user);
        // Replace Login/Signup with User Greeting & Logout
        const loginLink = navLinks.querySelector('a[href="login.html"]')?.parentElement;
        const signupLink = navLinks.querySelector('a[href="signup.html"]')?.parentElement;

        if (loginLink) loginLink.remove();
        if (signupLink) signupLink.remove();

        // Add User Name and Logout button
        const userLi = document.createElement("li");
        userLi.innerHTML = `<span class="user-greeting" style="color:var(--primary-color); font-weight:700;">Hi, ${userData.name}!</span>`;
        
        const logoutLi = document.createElement("li");
        logoutLi.innerHTML = `<a href="#" onclick="logout()" class="logout-btn">Logout</a>`;

        navLinks.insertBefore(userLi, navLinks.firstChild);
        navLinks.appendChild(logoutLi);
    }
}
