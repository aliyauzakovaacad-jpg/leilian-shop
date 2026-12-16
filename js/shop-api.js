const FALLBACK_WATCHES = [
    {
        id: 1,
        name: "Leiliansera Imperial Solitaire",
        price: 45000,
        carat_weight: 3.5,
        case_material: "18k White Gold",
        category_name: "Royal Geneva"
    },
    {
        id: 2,
        name: "Leiliansera Celestial Tourbillon",
        price: 120000,
        carat_weight: 8.2,
        case_material: "Platinum 950",
        category_name: "Celestial Tourbillon"
    },
    {
        id: 3,
        name: "Leiliansera Etoile Rose",
        price: 38500,
        carat_weight: 2.8,
        case_material: "18k Rose Gold",
        category_name: "Royal Geneva"
    },
    {
        id: 4,
        name: "Leiliansera Midnight Eclipse",
        price: 64000,
        carat_weight: 5.1,
        case_material: "Black Titanium & Gold",
        category_name: "Nocturne Diamond"
    },
    {
        id: 5,
        name: "Leiliansera Aurelia Baguette",
        price: 89000,
        carat_weight: 6.4,
        case_material: "18k Yellow Gold",
        category_name: "Celestial Tourbillon"
    },
    {
        id: 6,
        name: "Leiliansera Sovereign Diamond",
        price: 52000,
        carat_weight: 4.0,
        case_material: "Platinum 950",
        category_name: "Nocturne Diamond"
    }
];

let allWatches = [];

async function loadProducts() {
    const grid = document.getElementById("productsGrid");
    if (!grid) return;

    try {
        const response = await fetch("/api/products");
        if (!response.ok) throw new Error("API unavailable");
        allWatches = await response.json();
    } catch {
        allWatches = FALLBACK_WATCHES;
    }

    renderWatches(allWatches);
}

function renderWatches(watches) {
    const grid = document.getElementById("productsGrid");
    if (!grid) return;

    grid.innerHTML = watches.map(w => `
        <article class="card">
            <div>
                <div class="card-top">
                    <span class="category-tag">${w.category_name}</span>
                    <span class="carat-pill">${w.carat_weight} ct</span>
                </div>
                <h3>${w.name}</h3>
                <p class="specs">${w.case_material} &bull; Hand-finished setting</p>
            </div>
            <div>
                <div class="price-row">
                    <span class="price">$${Number(w.price).toLocaleString()}</span>
                    <span class="cert">GIA Certified</span>
                </div>
                <button class="btn-rose" onclick="buyWatch(${w.id}, '${w.name.replace(/'/g, "\\'")}')">
                    Reserve Timepiece
                </button>
            </div>
        </article>
    `).join("");
}

const filterSelect = document.getElementById("caratFilter");
if (filterSelect) {
    filterSelect.addEventListener("change", (e) => {
        const val = e.target.value;
        if (val === "high") {
            renderWatches(allWatches.filter(w => Number(w.carat_weight) >= 5.0));
        } else if (val === "classic") {
            renderWatches(allWatches.filter(w => Number(w.carat_weight) < 5.0));
        } else {
            renderWatches(allWatches);
        }
    });
}

async function buyWatch(productId, watchName) {
    const userId = localStorage.getItem("leiliansera_user_id") || 1;
    try {
        const res = await fetch("/api/orders", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ user_id: Number(userId), product_id: productId, quantity: 1 })
        });
        if (!res.ok) throw new Error("Offline mode");
        const data = await res.json();
        alert(`${watchName}: ${data.message}`);
    } catch {
        alert(`${watchName}: Reservation previewed (run server.py to save directly to shop.db).`);
    }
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
        try {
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
                msg.textContent = data.error || "Registration error.";
            }
        } catch {
            document.getElementById("regMessage").textContent =
                "Preview mode: start server.py locally to save new clients into shop.db.";
        }
    });
}

const badge = document.getElementById("clientBadge");
if (badge && localStorage.getItem("leiliansera_user_id")) {
    badge.textContent = `VIP Member (ID: ${localStorage.getItem("leiliansera_user_id")})`;
}

loadProducts();
