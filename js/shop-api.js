const FALLBACK_WATCHES = [
    {
        id: 1,
        name: "Leiliansera Imperial Solitaire",
        price: 45000,
        carat_weight: 3.5,
        case_material: "18k White Gold",
        category_name: "Royal Geneva",
        image: "images/watch-1.jpg"
    },
    {
        id: 2,
        name: "Leiliansera Celestial Tourbillon",
        price: 120000,
        carat_weight: 8.2,
        case_material: "Platinum 950",
        category_name: "Celestial Tourbillon",
        image: "images/watch-2.jpg"
    },
    {
        id: 3,
        name: "Leiliansera Etoile Rose",
        price: 38500,
        carat_weight: 2.8,
        case_material: "18k Rose Gold",
        category_name: "Royal Geneva",
        image: "images/watch-3.jpg"
    },
    {
        id: 4,
        name: "Leiliansera Midnight Eclipse",
        price: 64000,
        carat_weight: 5.1,
        case_material: "Black Titanium & Gold",
        category_name: "Nocturne Diamond",
        image: "images/watch-4.jpg"
    },
    {
        id: 5,
        name: "Leiliansera Aurelia Baguette",
        price: 89000,
        carat_weight: 6.4,
        case_material: "18k Yellow Gold",
        category_name: "Celestial Tourbillon",
        image: "images/watch-5.jpg"
    },
    {
        id: 6,
        name: "Leiliansera Sovereign Diamond",
        price: 52000,
        carat_weight: 4.0,
        case_material: "Platinum 950",
        category_name: "Nocturne Diamond",
        image: "images/watch-6.jpg"
    }
];

const CART_KEY = "leiliansera_cart";
const USER_ID_KEY = "leiliansera_user_id";
const USER_NAME_KEY = "leiliansera_user_name";

let allWatches = [];

function getCart() {
    try {
        return JSON.parse(localStorage.getItem(CART_KEY)) || [];
    } catch {
        return [];
    }
}

function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    renderCart();
}

function updateClientBadge() {
    const badge = document.getElementById("clientBadge");
    const userId = localStorage.getItem(USER_ID_KEY);
    const userName = localStorage.getItem(USER_NAME_KEY);

    if (!badge) return;
    if (userId) {
        badge.textContent = userName ? `${userName} (#${userId})` : `VIP #${userId}`;
    } else {
        badge.textContent = "GUEST #1";
    }
}

function toggleCart(open) {
    const drawer = document.getElementById("cartDrawer");
    const backdrop = document.getElementById("cartBackdrop");
    if (!drawer || !backdrop) return;

    drawer.classList.toggle("open", open);
    backdrop.classList.toggle("open", open);
    drawer.setAttribute("aria-hidden", String(!open));
}

async function loadProducts() {
    const grid = document.getElementById("productsGrid");
    if (!grid) return;

    try {
        const response = await fetch("/api/products");
        if (!response.ok) throw new Error("API unavailable");
        const rows = await response.json();
        allWatches = rows.map((item, idx) => ({
            ...item,
            image: item.image || `images/watch-${(idx % 6) + 1}.jpg`
        }));
    } catch {
        allWatches = FALLBACK_WATCHES;
    }

    renderWatches(allWatches);
    renderCart();
}

function renderWatches(watches) {
    const grid = document.getElementById("productsGrid");
    if (!grid) return;

    grid.innerHTML = watches.map(w => `
        <article class="product-card">
            <div class="photo-box">
                <img
                    src="${w.image}"
                    alt="${w.name}"
                    onerror="this.style.display='none'; this.nextElementSibling.style.display='block';"
                >
                <div class="photo-placeholder" style="display:none;">
                    <span>${w.category_name || "Diamond Watch"}</span>
                    <strong>${w.carat_weight} ct</strong>
                    <span>Add ${w.image}</span>
                </div>
            </div>
            <div class="card-meta-line">
                <span class="product-title">${w.name}</span>
                <span class="product-price">$${Number(w.price).toLocaleString()}</span>
            </div>
            <p class="product-sub">${w.carat_weight} ct &bull; ${w.case_material}</p>
            <div class="swatch-row">
                <span class="swatch rose"></span>
                <span class="swatch silver"></span>
                <span class="swatch gold"></span>
            </div>
            <button class="reserve-btn" onclick="addToCart(${w.id})">
                ADD TO CART
            </button>
        </article>
    `).join("");
}

function addToCart(productId) {
    const watch = allWatches.find(w => Number(w.id) === Number(productId))
        || FALLBACK_WATCHES.find(w => Number(w.id) === Number(productId));
    if (!watch) return;

    const cart = getCart();
    const existing = cart.find(item => Number(item.id) === Number(watch.id));

    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({
            id: watch.id,
            name: watch.name,
            price: Number(watch.price),
            carat_weight: Number(watch.carat_weight),
            case_material: watch.case_material,
            image: watch.image || `images/watch-${((Number(watch.id) - 1) % 6) + 1}.jpg`,
            quantity: 1
        });
    }

    saveCart(cart);
    toggleCart(true);
}

function changeQuantity(productId, delta) {
    const cart = getCart();
    const idx = cart.findIndex(item => Number(item.id) === Number(productId));
    if (idx === -1) return;

    cart[idx].quantity += delta;
    if (cart[idx].quantity <= 0) {
        cart.splice(idx, 1);
    }
    saveCart(cart);
}

function removeFromCart(productId) {
    const cart = getCart().filter(item => Number(item.id) !== Number(productId));
    saveCart(cart);
}

function renderCart() {
    const countEl = document.getElementById("cartCount");
    const itemsEl = document.getElementById("cartItems");
    const totalPriceEl = document.getElementById("cartTotalPrice");
    const totalCaratsEl = document.getElementById("cartTotalCarats");
    const authHintEl = document.getElementById("cartAuthHint");

    const cart = getCart();
    const totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const totalCarats = cart.reduce((sum, item) => sum + item.carat_weight * item.quantity, 0);

    if (countEl) countEl.textContent = String(totalQty);
    if (totalPriceEl) totalPriceEl.textContent = `$${totalPrice.toLocaleString()}`;
    if (totalCaratsEl) totalCaratsEl.textContent = `${totalCarats.toFixed(1)} ct`;

    if (authHintEl) {
        const userId = localStorage.getItem(USER_ID_KEY);
        authHintEl.innerHTML = userId
            ? `Ordering as <strong>#${userId}</strong>`
            : `Tip: <a href="register.html">Create an account</a> first to link the order to your profile.`;
    }

    if (!itemsEl) return;

    if (cart.length === 0) {
        itemsEl.innerHTML = `<p class="empty-cart">Your bag is empty. Add a timepiece from the catalog.</p>`;
        return;
    }

    itemsEl.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-info">
                <strong>${item.name}</strong>
                <span>${item.carat_weight} ct &bull; $${Number(item.price).toLocaleString()} each</span>
            </div>
            <div class="cart-item-controls">
                <button type="button" onclick="changeQuantity(${item.id}, -1)">-</button>
                <span>${item.quantity}</span>
                <button type="button" onclick="changeQuantity(${item.id}, 1)">+</button>
                <button type="button" class="remove-item-btn" onclick="removeFromCart(${item.id})">&times;</button>
            </div>
        </div>
    `).join("");
}

async function checkoutCart() {
    const msgEl = document.getElementById("cartMessage");
    const cart = getCart();
    const userId = localStorage.getItem(USER_ID_KEY);

    if (!cart.length) {
        if (msgEl) msgEl.textContent = "Please add at least one timepiece to the cart.";
        return;
    }

    if (!userId) {
        if (msgEl) {
            msgEl.innerHTML = `Please <a href="register.html">create an account</a> before placing an order.`;
        }
        return;
    }

    try {
        for (const item of cart) {
            const res = await fetch("/api/orders", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    user_id: Number(userId),
                    product_id: Number(item.id),
                    quantity: Number(item.quantity)
                })
            });
            if (!res.ok) {
                throw new Error("Failed to save order item");
            }
        }
        localStorage.removeItem(CART_KEY);
        renderCart();
        if (msgEl) {
            msgEl.textContent = `Order placed for Client #${userId}! Concierge will contact you.`;
        }
    } catch {
        if (msgEl) {
            msgEl.textContent = "Could not reach server.py — run server.py to save orders into shop.db.";
        }
    }
}

function applyFilter(val) {
    const selectEl = document.getElementById("caratFilter");
    if (selectEl) selectEl.value = val;

    document.querySelectorAll(".cat-chip").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.filter === val);
    });

    if (val === "high") {
        renderWatches(allWatches.filter(w => Number(w.carat_weight) >= 5.0));
    } else if (val === "classic") {
        renderWatches(allWatches.filter(w => Number(w.carat_weight) < 5.0));
    } else {
        renderWatches(allWatches);
    }
}

const filterSelect = document.getElementById("caratFilter");
if (filterSelect) {
    filterSelect.addEventListener("change", (e) => applyFilter(e.target.value));
}

document.querySelectorAll(".cat-chip").forEach(btn => {
    btn.addEventListener("click", () => applyFilter(btn.dataset.filter));
});

const openCartBtn = document.getElementById("openCartBtn");
const closeCartBtn = document.getElementById("closeCartBtn");
const cartBackdrop = document.getElementById("cartBackdrop");
const checkoutBtn = document.getElementById("checkoutBtn");

if (openCartBtn) openCartBtn.addEventListener("click", () => toggleCart(true));
if (closeCartBtn) closeCartBtn.addEventListener("click", () => toggleCart(false));
if (cartBackdrop) cartBackdrop.addEventListener("click", () => toggleCart(false));
if (checkoutBtn) checkoutBtn.addEventListener("click", checkoutCart);

const regForm = document.getElementById("registerForm");
const accountActions = document.getElementById("accountActions");
const logoutBtn = document.getElementById("logoutBtn");

if (regForm) {
    if (localStorage.getItem(USER_ID_KEY) && accountActions) {
        accountActions.style.display = "flex";
    }

    regForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const fullName = document.getElementById("fullName").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;

        try {
            const res = await fetch("/api/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ full_name: fullName, email, password })
            });
            const data = await res.json();
            const msg = document.getElementById("regMessage");

            if (res.ok) {
                localStorage.setItem(USER_ID_KEY, String(data.user_id));
                localStorage.setItem(USER_NAME_KEY, fullName);
                updateClientBadge();
                if (msg) {
                    msg.textContent = `${data.message} Your Client ID is #${data.user_id}.`;
                }
                if (accountActions) accountActions.style.display = "flex";
                regForm.reset();
            } else if (msg) {
                msg.textContent = data.error || "Registration error.";
            }
        } catch {
            const msg = document.getElementById("regMessage");
            if (msg) {
                msg.textContent = "Preview mode: start server.py locally to save new clients into shop.db.";
            }
        }
    });
}

if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
        localStorage.removeItem(USER_ID_KEY);
        localStorage.removeItem(USER_NAME_KEY);
        updateClientBadge();
        if (accountActions) accountActions.style.display = "none";
        const msg = document.getElementById("regMessage");
        if (msg) msg.textContent = "You signed out. Create or select an account to place orders.";
    });
}

updateClientBadge();
loadProducts();
renderCart();
