let allWatches = [];

async function loadProducts() {
    const grid = document.getElementById("productsGrid");
    if (!grid) return;

    const response = await fetch("/api/products");
    allWatches = await response.json();
    renderWatches(allWatches);
}

function renderWatches(watches) {
    const grid = document.getElementById("productsGrid");
    grid.innerHTML = watches.map(w => `
        <div class="card">
            <span class="category-tag">${w.category_name}</span>
            <h3>${w.name}</h3>
            <p class="specs">Diamonds: <strong>${w.carat_weight} ct</strong> • ${w.case_material}</p>
            <div class="price">$${w.price.toLocaleString()}</div>
            <button class="btn-gold" onclick="buyWatch(${w.id}, '${w.name}')">Reserve Timepiece</button>
        </div>
    `).join("");
}

const filterSelect = document.getElementById("caratFilter");
if (filterSelect) {
    filterSelect.addEventListener("change", (e) => {
        const val = e.target.value;
        if (val === "high") {
            renderWatches(allWatches.filter(w => w.carat_weight >= 5.0));
        } else if (val === "classic") {
            renderWatches(allWatches.filter(w => w.carat_weight < 5.0));
        } else {
            renderWatches(allWatches);
        }
    });
}

async function buyWatch(productId, watchName) {
    const userId = localStorage.getItem("leiliansera_user_id") || 1;
    const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user_id: Number(userId), product_id: productId, quantity: 1 })
    });
    const data = await res.json();
    alert(`${watchName}: ${data.message}`);
}

const regForm = document.getElementById("registerForm");
if (regForm) {
    regForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const payload = {
            full_name: document.getElementById("fullName").value,
            email: document.getElementById("email").value,
            password: document.getElementById("password").value
        };
        const res = await fetch("/api/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
        });
        const data = await res.json();
        const msg = document.getElementById("regMessage");
        if (res.ok) {
            localStorage.setItem("leiliansera_user_id", data.user_id);
            msg.textContent = `${data.message} Your Client ID is #${data.user_id}.`;
            regForm.reset();
        } else {
            msg.textContent = data.error;
        }
    });
}

const badge = document.getElementById("clientBadge");
if (badge && localStorage.getItem("leiliansera_user_id")) {
    badge.textContent = `VIP Member (ID: ${localStorage.getItem("leiliansera_user_id")})`;
}

loadProducts();
