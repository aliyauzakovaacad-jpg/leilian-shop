# leilian-shop
# Leiliansera – My Online Shop
Student code: ____________     My shop sells: Luxury diamond watches and haute horlogerie timepieces

## 1. My files
| File | Part | What it does |
| :--- | :--- | :--- |
| `index.html` | Frontend | Displays the Leiliansera luxury diamond watch catalog and the diamond carat weight filter. |
| `css/style.css` | Frontend | Styles the boutique with a dark emerald-black background, gold accents, responsive grid cards, and hover effects. |
| `js/shop-api.js` | Frontend | Fetches watch data from the backend API, filters watches by carat weight, sends registration data, and creates orders. |
| `register.html` | Frontend | Provides a private client registration form to create an account in Leiliansera. |
| `server.py` | Backend | Runs the Python HTTP server, initializes `shop.db`, and handles `/api/products`, `/api/register`, and `/api/orders`. |
| `database.sql` | Database | Contains the SQL schema for 5 relational tables (`categories`, `products`, `users`, `orders`, `reviews`) and 6 diamond watches. |
| `shop.db` | Database | The live SQLite database file storing Leiliansera watches, collections, registered users, orders, and reviews. |

## 2. Diagram
![Architecture Diagram](images/diagram.png)

**My diagram in words:**
When a client opens `index.html` or submits `register.html`, `js/shop-api.js` sends an HTTP **request** (such as `GET /api/products` or `POST /api/register`) to `server.py`. The Python backend executes an **SQL query** on `shop.db` (created from `database.sql`), receives the matching database **rows** (like watch prices, carat weights, or new user IDs), and sends a JSON **response** back to the frontend to display on the page.

## 3. Database
![Database Schema](images/database.png)

**1. What does each table store?**
* `categories`: Stores the 3 watch collections of Leiliansera (`Royal Geneva`, `Celestial Tourbillon`, `Nocturne Diamond`) and their descriptions.
* `products`: Stores the 6 diamond watches for sale, including their name, price in USD, diamond weight in carats (`carat_weight`), case material, and `category_id`.
* `users`: Stores registered private clients (`id`, `full_name`, `email`, and `password`).
* `orders`: Stores customer watch reservations, recording which user bought which watch, the quantity, and the order date.
* `reviews`: Stores client ratings (1–5) and comments for specific diamond watches.

**2. What is a primary key? Example from your tables.**
A primary key is a unique identification number assigned to every single row in a table so that no two records can ever be confused. For example, in `products`, `id` is the primary key (`1` for *Leiliansera Imperial Solitaire*, `2` for *Leiliansera Celestial Tourbillon*).

**3. How does the table orders connect users and products?**
The `orders` table acts as a bridge using two foreign keys: `user_id` (linked to `users.id`) and `product_id` (linked to `products.id`). For example, row `1` in `orders` links `user_id = 1` (Amina Alieva) to `product_id = 2` (Leiliansera Celestial Tourbillon).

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
The frontend (`index.html`, `register.html`, `css/style.css`, and `js/shop-api.js`) is the visual luxury storefront of Leiliansera that customers see and interact with in their browser. It renders the 6 diamond watches in a dark-and-gold grid, lets users filter timepieces by diamond carat weight (`5.0+ Carats` or `Under 5.0 Carats`), register as a VIP client, and click "Reserve Timepiece" to place an order.

**2. What does the backend of my shop do?**
The backend (`server.py`) acts as the secure middleman between the browser and the database. When the frontend asks for watches or submits a form, `server.py` receives the HTTP request, translates it into safe SQL commands for `shop.db`, and sends back structured JSON responses so the browser never touches the database directly.

**3. Why does my shop need a database?**
Leiliansera needs a database (`shop.db`) so that luxury watch inventory, customer accounts, orders, and reviews are stored permanently instead of disappearing when the page refreshes. Using 5 relational tables also prevents duplicate data and lets us connect each order to a specific client and watch model.

**4. What happens when a user clicks "Register"? Write the steps.**
1. The user fills out their name, email, and password in `register.html` and clicks "Create Account".
2. JavaScript (`shop-api.js`) intercepts the form submission and sends a `POST` request with the user's JSON data to `/api/register` on `server.py`.
3. `server.py` runs an `INSERT INTO users` SQL query to save the new client into `shop.db` and generates a unique `user_id`.
4. The server sends back a `201` JSON response with the new `user_id`, and `shop-api.js` saves it in `localStorage` and displays a confirmation message on the screen.

**5. What was the most difficult part? How did I solve it?**
The most difficult part was connecting all three layers (Frontend JavaScript, Python `server.py`, and the 5-table SQLite database) so that real watches loaded dynamically and registration/orders saved properly without errors. I solved it by testing each API endpoint (`/api/products`, `/api/register`, `/api/orders`) step by step, checking `shop.db` tables with SQL queries, and adding a diamond carat weight filter in `shop-api.js` to make the catalog interactive.
