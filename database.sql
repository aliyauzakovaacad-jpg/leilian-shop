DROP TABLE IF EXISTS reviews;
DROP TABLE IF EXISTS orders;
DROP TABLE IF EXISTS products;
DROP TABLE IF EXISTS users;
DROP TABLE IF EXISTS categories;

CREATE TABLE categories (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    description TEXT
);

CREATE TABLE products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    price INTEGER NOT NULL,
    carat_weight REAL NOT NULL,
    case_material TEXT NOT NULL,
    category_id INTEGER REFERENCES categories(id)
);

CREATE TABLE users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    full_name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL
);

CREATE TABLE orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER REFERENCES users(id),
    product_id INTEGER REFERENCES products(id),
    quantity INTEGER NOT NULL,
    order_date TEXT NOT NULL
);

CREATE TABLE reviews (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER REFERENCES users(id),
    product_id INTEGER REFERENCES products(id),
    rating INTEGER NOT NULL,
    comment TEXT
);

INSERT INTO categories (name, description) VALUES
('Royal Geneva', 'Classic diamond-bezel timepieces'),
('Celestial Tourbillon', 'High-complication pave diamond watches'),
('Nocturne Diamond', 'Evening watches in platinum and black titanium');

INSERT INTO products (name, price, carat_weight, case_material, category_id) VALUES
('Leiliansera Imperial Solitaire', 45000, 3.5, '18k White Gold', 1),
('Leiliansera Celestial Tourbillon', 120000, 8.2, 'Platinum 950', 2),
('Leiliansera Etoile Rose', 38500, 2.8, '18k Rose Gold', 1),
('Leiliansera Midnight Eclipse', 64000, 5.1, 'Black Titanium & Gold', 3),
('Leiliansera Aurelia Baguette', 89000, 6.4, '18k Yellow Gold', 2),
('Leiliansera Sovereign Diamond', 52000, 4.0, 'Platinum 950', 3);

INSERT INTO users (full_name, email, password) VALUES
('Amina Alieva', 'amina@leiliansera.com', 'diamond2026');

INSERT INTO orders (user_id, product_id, quantity, order_date) VALUES
(1, 2, 1, '2026-12-16');

INSERT INTO reviews (user_id, product_id, rating, comment) VALUES
(1, 2, 5, 'Extraordinary brilliance and craftsmanship.');
