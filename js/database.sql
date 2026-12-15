-- LEILIANSHOP Relational Database Schema (5 Tables)

CREATE TABLE IF NOT EXISTS users (
    user_id INTEGER PRIMARY KEY AUTOINCREMENT,
    full_name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS categories (
    category_id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT UNIQUE NOT NULL,
    description TEXT
);

CREATE TABLE IF NOT EXISTS products (
    product_id INTEGER PRIMARY KEY AUTOINCREMENT,
    category_id INTEGER NOT NULL,
    name TEXT NOT NULL,
    price REAL NOT NULL,
    diamond_carats REAL NOT NULL,
    stock_qty INTEGER NOT NULL DEFAULT 1,
    description TEXT,
    image_url TEXT,
    FOREIGN KEY (category_id) REFERENCES categories(category_id)
);

CREATE TABLE IF NOT EXISTS orders (
    order_id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    order_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    status TEXT DEFAULT 'Reserved',
    total_amount REAL NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(user_id)
);

CREATE TABLE IF NOT EXISTS order_items (
    order_item_id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_id INTEGER NOT NULL,
    product_id INTEGER NOT NULL,
    quantity INTEGER NOT NULL,
    unit_price REAL NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(order_id),
    FOREIGN KEY (product_id) REFERENCES products(product_id)
);

-- Seed Categories
INSERT INTO categories (category_id, name, description) VALUES
(1, 'Royal Pavé', 'Full-pavé diamond cases and bracelets set by master jewelers.'),
(2, 'Grand Chronograph', 'High-precision mechanical chronographs with diamond bezels.'),
(3, 'Nocturne Skeleton', 'Openworked tourbillon movements framed in baguette diamonds.'),
(4, 'Haute Joaillerie', 'Rare one-of-a-kind high-jewelry statement timepieces.');

-- Seed 6 Signature Diamond Watches
INSERT INTO products (product_id, category_id, name, price, diamond_carats, stock_qty, description, image_url) VALUES
(1, 1, 'Leilian Sovereign Pavé 41mm', 48500, 4.2, 4, '18k white gold case fully pavé-set with 312 VVS1 brilliant-cut diamonds.', 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=800&q=80'),
(2, 2, 'Leilian Aurelia Rose Chronograph', 62000, 3.6, 3, '18k rose gold bezel with baguette-cut diamond hour markers and obsidian dial.', 'https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=800&q=80'),
(3, 3, 'Leilian Astral Tourbillon', 94000, 5.8, 2, 'Openworked Swiss tourbillon framed by 48 invisible-set baguette diamonds.', 'https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?auto=format&fit=crop&w=800&q=80'),
(4, 4, 'Leilian Celeste Marquise', 78500, 6.4, 2, 'Platinum bracelet watch alternating marquise and pear-shaped natural diamonds.', 'https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?auto=format&fit=crop&w=800&q=80'),
(5, 1, 'Leilian Midnight Eclipse 38mm', 39000, 2.9, 5, 'Black DLC titanium case contrasted with a double-row diamond halo bezel.', 'https://images.unsplash.com/photo-1539874754764-5a96559165b0?auto=format&fit=crop&w=800&q=80'),
(6, 2, 'Leilian Imperial Emerald & Diamond', 115000, 7.1, 1, 'Limited edition 1-of-15 platinum chronograph with emerald-cut diamond bezel.', 'https://images.unsplash.com/photo-1622434641406-a158123450f9?auto=format&fit=crop&w=800&q=80');

-- Seed Sample Client & Order
INSERT INTO users (user_id, full_name, email, password_hash) VALUES
(1, 'Leila Almazova', 'leila@leilianshop.com', 'ef92b778bafe771e89245b89ecbc08a44a4e166c06659911881f383d4473e94f');

INSERT INTO orders (order_id, user_id, status, total_amount) VALUES
(1, 1, 'Confirmed', 48500);

INSERT INTO order_items (order_item_id, order_id, product_id, quantity, unit_price) VALUES
(1, 1, 1, 1, 48500);
