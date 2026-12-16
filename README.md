# Leiliansera – My Online Shop
Student code: 1/ Aliya Uzakova     My shop sells: Luxury diamond watches

## 1. My files
| File | Part | What it does |
| :--- | :--- | :--- |
| `index.html` | Frontend | The main page of my shop where customers can see all diamond watches, filter them by carat weight, and reserve a watch. |
| `css/style.css` | Frontend | Makes the shop look clean and pretty — white background, soft pink buttons, product cards, and a nice grid layout. |
| `js/shop-api.js` | Frontend | Connects the page to the Python server, filters watches by carats, handles registration, and sends orders. |
| `register.html` | Frontend | A separate page where a new customer can type their name, email, and password to create an account. |
| `server.py` | Backend | A Python server that runs my website locally, creates `shop.db`, and saves new users and watch orders. |
| `database.sql` | Database | The SQL code that creates my 5 tables and adds the starter watches and collections. |
| `shop.db` | Database | The SQLite database file where all watches, users, orders, and reviews are saved. |

## 2. Diagram
![Architecture Diagram](images/diagram.png)

**My diagram in words:**
1. **Request:** When a customer opens `index.html` or fills out `register.html`, `js/shop-api.js` sends a request to `server.py`.
2. **SQL query:** `server.py` receives the request and runs an SQL query on `shop.db` to get or save data.
3. **Rows:** `shop.db` finds the needed rows (like the list of watches) and gives them back to `server.py`.
4. **Response:** `server.py` sends that data back to `js/shop-api.js` as a response, so the user sees the watches or a confirmation message on the screen.

## 3. Database
![Database Schema](images/database.png)

**1. What does each table store?**
* `categories`: Stores the 3 watch collections (`Royal Geneva`, `Celestial Tourbillon`, `Nocturne Diamond`) and their descriptions.
* `products`: Stores the 6 diamond watches — their name, price, diamond carat weight (`carat_weight`), case material, and collection ID.
* `users`: Stores registered customers — their ID, full name, email, and password.
* `orders`: Stores watch reservations — which user ordered which watch, the quantity, and the date.
* `reviews`: Stores customer ratings (1 to 5) and comments for the watches.

**2. What is a primary key? Example from your tables.**
A primary key is a unique number (`id`) for every row in a table so the database never mixes two records up. For example, in my `products` table, `id = 1` is *Leiliansera Imperial Solitaire* and `id = 2` is *Leiliansera Celestial Tourbillon*.

**3. How does the table orders connect users and products?**
The `orders` table has two link columns: `user_id` (connected to `users.id`) and `product_id` (connected to `products.id`). Instead of writing the user's name and watch price again, `orders` just saves their IDs so we know who bought which watch.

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
The frontend is everything the customer sees and clicks in the browser (`index.html`, `register.html`, `css/style.css`, and `js/shop-api.js`). I designed it like a light, cozy Pinterest boutique with soft pink buttons where people can browse diamond watches, filter them by carats, register, and click Reserve.

**2. What does the backend of my shop do?**
The backend is `server.py`. It works as a helper between the browser and the database — it listens to requests from the website, runs SQL commands on `shop.db`, and sends the result back to the page.

**3. Why does my shop need a database?**
Without a database, all registered users and orders would disappear when you refresh or close the browser. `shop.db` keeps all watches, users, orders, and reviews saved in neat tables so nothing gets lost.

**4. What happens when a user clicks "Register"? Write the steps.**
1. The user types their name, email, and password on `register.html` and clicks **Create Account**.
2. `js/shop-api.js` sends this information to `server.py` (`POST /api/register`).
3. `server.py` adds the new user into the `users` table in `shop.db`.
4. `shop.db` gives the new user a unique `id`, and `server.py` sends it back to the browser.
5. The page shows a welcome message with their new Client ID and remembers it for future watch reservations.

**5. What was the most difficult part? How did I solve it?**
The hardest part for me was connecting all parts of the project together — organizing the folders on GitHub, making the database diagram, and linking the frontend with `server.py` and `shop.db`, since I am still learning coding. I solved it step by step by testing each file separately, fixing small errors one by one, and keeping the design simple and clear.
