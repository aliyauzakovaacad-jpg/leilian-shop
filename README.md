# Leiliansera – My Online Shop
Student code: 1/ Aliya Uzakova     My shop sells: Luxury diamond watches and diamond timepieces

## 1. My files
| File | Part | What it does |
| :--- | :--- | :--- |
| `index.html` | Frontend | Main boutique page where visitors browse the 6 diamond watches, filter them by carat weight, see product photos, and click to reserve a timepiece. |
| `css/style.css` | Frontend | Controls the visual design of the boutique: clean white background, soft pink accents, product grid cards, color swatches, and responsive layout for desktop and mobile. |
| `js/shop-api.js` | Frontend | Handles the interactive logic on the page: fetches watches from `server.py` (with a built-in fallback catalog for static preview), filters watches by carat weight, registers new users, and sends reservation requests. |
| `register.html` | Frontend | Dedicated registration page where visitors enter their name, email, and password to join the Leiliansera Private Club. |
| `server.py` | Backend | Python HTTP server that runs the project locally on `localhost:8000`, creates `shop.db` from `database.sql` if needed, and handles `/api/products`, `/api/register`, and `/api/orders`. |
| `database.sql` | Database | SQL setup script that builds all 5 relational tables (`categories`, `products`, `users`, `orders`, `reviews`) and fills them with 3 watch collections, 6 watches, and starter records. |
| `shop.db` | Database | The live SQLite database file where all watch models, collections, registered clients, watch reservations, and reviews are permanently saved. |

## 2. Diagram
![Architecture Diagram](images/diagram.png)

**My diagram in words:**
My shop is split into three connected layers so the browser never talks to the database directly:
1. **Request:** When a visitor opens `index.html` or submits `register.html`, `js/shop-api.js` sends an HTTP request (`GET /api/products`, `POST /api/register`, or `POST /api/orders`) to `server.py`.
2. **SQL query:** The Python backend (`server.py`) receives that request, checks the data, and runs a matching SQL command (`SELECT` or `INSERT`) on `shop.db`.
3. **Rows:** SQLite searches or updates the tables in `shop.db` and returns the matching rows (such as the list of 6 diamond watches or the new client's ID) back to `server.py`.
4. **Response:** `server.py` packs those rows into JSON format and sends an HTTP response (`200 OK` or `201 Created`) back to `js/shop-api.js`, which updates the cards or shows a confirmation message on screen.

## 3. Database
![Database Schema](images/database.png)

**1. What does each table store?**
* `categories`: Stores the 3 watch collections in the boutique (`Royal Geneva`, `Celestial Tourbillon`, and `Nocturne Diamond`), including each collection's `id`, `name`, and short `description`.
* `products`: Stores the 6 diamond watches available in the shop (`id`, `name`, `price` in USD, `carat_weight` in carats, `case_material` such as Platinum 950 or 18k Rose Gold, and `category_id` linking each watch to its collection).
* `users`: Stores registered clients (`id`, `full_name`, unique `email`, and `password`) so customers can have their own account in the Private Club.
* `orders`: Stores watch reservations (`id`, `user_id`, `product_id`, `quantity`, and `order_date`), recording every reservation made on the website.
* `reviews`: Stores customer feedback (`id`, `user_id`, `product_id`, `rating` from 1 to 5, and `comment`) for specific watch models.

**2. What is a primary key? Example from your tables.**
A primary key is a unique identification number (`id`) assigned automatically to every row in a table so the database can tell every record apart, even if two items share similar details. For example, in the `products` table, `id` is the primary key: `id = 1` uniquely identifies *Leiliansera Imperial Solitaire*, while `id = 2` uniquely identifies *Leiliansera Celestial Tourbillon*.

**3. How does the table orders connect users and products?**
The `orders` table acts as a link between `users` and `products` by holding two foreign keys: `user_id` (which points to `users.id`) and `product_id` (which points to `products.id`). Instead of copying a user's name and watch price into every order row, `orders` simply stores the two IDs — for example, `user_id = 1` (Amina Alieva) and `product_id = 2` (*Leiliansera Celestial Tourbillon*) — keeping the database clean and avoiding duplicate data.

## 4. SQL queries
| Task | SQL query |
| :--- | :--- |
| Show all products | `SELECT * FROM products;` |
| Show products cheaper than 60000 | `SELECT * FROM products WHERE price < 60000;` |
| Show products from cheap to expensive | `SELECT * FROM products ORDER BY price ASC;` |
| Add a new user | `INSERT INTO users (full_name, email, password) VALUES ('Sezim Kadyrova', 'sezim@leiliansera.com', 'luxury2026');` |
| Show all orders of user 1 | `SELECT * FROM orders WHERE user_id = 1;` |

## 5. In my words
**1. What does the frontend of my shop do?**
The frontend (`index.html`, `register.html`, `css/style.css`, and `js
