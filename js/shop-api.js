// Fallback catalog in case index.html is opened statically without server.py running
const FALLBACK_WATCHES = [
  {
    product_id: 1,
    category: "Royal Pavé",
    name: "Leilian Sovereign Pavé 41mm",
    price: 48500,
    diamond_carats: 4.2,
    description: "18k white gold case fully pavé-set with 312 VVS1 brilliant-cut diamonds.",
    image_url: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=800&q=80"
  },
  {
    product_id: 2,
    category: "Grand Chronograph",
    name: "Leilian Aurelia Rose Chronograph",
    price: 62000,
    diamond_carats: 3.6,
    description: "18k rose gold bezel with baguette-cut diamond hour markers and obsidian dial.",
    image_url: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=800&q=80"
  },
  {
    product_id: 3,
    category: "Nocturne Skeleton",
    name: "Leilian Astral Tourbillon",
    price: 94000,
    diamond_carats: 5.8,
    description: "Openworked Swiss tourbillon framed by 48 invisible-set baguette diamonds.",
    image_url: "https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?auto=format&fit=crop&w=800&q=80"
  },
  {
    product_id: 4,
    category: "Haute Joaillerie",
    name: "Leilian Celeste Marquise",
    price: 78500,
    diamond_carats: 6.4,
    description: "Platinum bracelet watch alternating marquise and pear-shaped natural diamonds.",
    image_url: "https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?auto=format&fit=crop&w=800&q=80"
  },
  {
    product_id: 5,
    category: "Royal Pavé",
    name: "Leilian Midnight Eclipse 38mm",
    price: 39000,
    diamond_carats: 2.9,
    description: "Black DLC titanium case contrasted with a double-row diamond halo bezel.",
    image_url: "https://images.unsplash.com/photo-1539874754764-5a96559165b0?auto=format&fit=crop&w=800&q=80"
  },
  {
    product_id: 6,
    category: "Grand Chronograph",
    name: "Leilian Imperial Emerald & Diamond",
    price: 115000,
    diamond_carats: 7.1,
    description: "Limited edition 1-of-15 platinum chronograph with emerald-cut diamond bezel.",
    image_url: "https://images.unsplash.com/photo-1622434641406-a158123450f9?auto=format&fit=crop&w=800&q=80"
  }
];

let allWatches = [];
let bag = [];

// Load products from Python backend (/api/products) with graceful fallback
async function loadWatches() {
  const grid = document.getElementById("product-grid");
  if (!grid) return;

  try {
    const response = await fetch("/api/products");
    if (!response.ok) throw new Error("Backend offline");
    allWatches = await response.json();
  } catch (err) {
    allWatches = FALLBACK_WATCHES;
  }
  renderWatches(allWatches);
}

function renderWatches(watches) {
  const grid = document.getElementById("product-grid");
  if (!grid) return;

  grid.innerHTML = watches.map(watch => `
    <article class="watch-card">
      <div class="watch-visual">
        <img src="${watch.image_url}" alt="${watch.name}" />
        <span class="carat-badge">${watch.diamond_carats} ct VVS1</span>
      </div>
      <div class="watch-body">
        <span class="watch-category">${watch.category}</span>
        <h3>${watch.name}</h3>
        <p class="watch-desc">${watch.description}</p>
        <div class="watch-footer">
          <span class="watch-price">$${Number(watch.price).toLocaleString()}</span>
          <button class="btn-outline" onclick="addToBag(${watch.product_id})">Add to Bag</button>
        </div>
      </div>
    </article>
  `).join("");
}

function applyFilters() {
  const category = document.getElementById("category-filter").value;
  const sort = document.getElementById("sort-filter").value;

  let filtered = category === "all"
    ? [...allWatches]
    : allWatches.filter(w => w.category === category);

  if (sort === "asc") filtered.sort((a, b) => a.price - b.price);
  if (sort === "desc") filtered.sort((a, b) => b.price - a.price);

  renderWatches(filtered);
}

function addToBag(productId) {
  const watch = allWatches.find(w => w.product_id === productId);
  if (!watch) return;

  const existing = bag.find(item => item.product_id === productId);
  if (existing) {
    existing.quantity += 1;
  } else {
    bag.push({ ...watch, quantity: 1 });
  }
  updateBagUI();
  document.getElementById("bag-drawer").classList.remove("hidden");
}

function updateBagUI() {
  const countEl = document.getElementById("bag-count");
  const itemsEl = document.getElementById("bag-items");
  const totalEl = document.getElementById("bag-total");
  if (!countEl || !itemsEl || !totalEl) return;

  const totalCount = bag.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = bag.reduce((sum, item) => sum + item.price * item.quantity, 0);

  countEl.textContent = totalCount;
  totalEl.textContent = `$${totalPrice.toLocaleString()}`;

  itemsEl.innerHTML = bag.length === 0
    ? `<p style="color:#9b9ca6;">Your private selection bag is empty.</p>`
    : bag.map(item => `
        <div class="bag-item">
          <div>
            <strong>${item.name}</strong>
            <div style="font-size:0.82rem;color:#9b9ca6;">Qty: ${item.quantity} &times; $${Number(item.price).toLocaleString()}</div>
          </div>
          <span style="color:#f1d77e;">$${(item.price * item.quantity).toLocaleString()}</span>
        </div>
      `).join("");
}

async function submitOrder() {
  const email = document.getElementById("order-email").value.trim();
  const statusEl = document.getElementById("order-status");

  if (bag.length === 0) {
    statusEl.textContent = "Please select at least one timepiece first.";
    return;
  }
  if (!email) {
    statusEl.textContent = "Enter your registered client email to confirm.";
    return;
  }

  try {
    const res = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email,
        items: bag.map(i => ({ product_id: i.product_id, quantity: i.quantity, unit_price: i.price }))
      })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Order failed");
    statusEl.textContent = `Order #${data.order_id} reserved! Our concierge will contact you.`;
    bag = [];
    updateBagUI();
  } catch (err) {
    statusEl.textContent = err.message;
  }
}

async function handleRegistration(event) {
  event.preventDefault();
  const full_name = document.getElementById("full_name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const statusEl = document.getElementById("register-status");

  try {
    const res = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ full_name, email, password })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Registration error");
    statusEl.textContent = `Welcome to LEILIANSHOP, ${data.full_name}. Your collector account is active.`;
    event.target.reset();
  } catch (err) {
    statusEl.textContent = err.message;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  loadWatches();

  const catFilter = document.getElementById("category-filter");
  const sortFilter = document.getElementById("sort-filter");
  if (catFilter) catFilter.addEventListener("change", applyFilters);
  if (sortFilter) sortFilter.addEventListener("change", applyFilters);

  const bagToggle = document.getElementById("bag-toggle");
  const bagClose = document.getElementById("bag-close");
  const checkoutBtn = document.getElementById("checkout-btn");
  if (bagToggle) bagToggle.addEventListener("click", () => document.getElementById("bag-drawer").classList.remove("hidden"));
  if (bagClose) bagClose.addEventListener("click", () => document.getElementById("bag-drawer").classList.add("hidden"));
  if (checkoutBtn) checkoutBtn.addEventListener("click", submitOrder);

  const regForm = document.getElementById("register-form");
  if (regForm) regForm.addEventListener("submit", handleRegistration);
});
