import hashlib
import json
import os
import sqlite3
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

DB_FILE = "leilianshop.db"
SQL_FILE = "database.sql"
PORT = 8000


def init_db():
    if not os.path.exists(DB_FILE):
        conn = sqlite3.connect(DB_FILE)
        with open(SQL_FILE, "r", encoding="utf-8") as f:
            conn.executescript(f.read())
        conn.commit()
        conn.close()
        print("Initialized leilianshop.db from database.sql")


def hash_password(password: str) -> str:
    return hashlib.sha256(password.encode("utf-8")).hexdigest()


class LeilianShopHandler(SimpleHTTPRequestHandler):
    def send_json(self, status_code: int, payload):
        body = json.dumps(payload).encode("utf-8")
        self.send_response(status_code)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        if self.path == "/api/products":
            conn = sqlite3.connect(DB_FILE)
            conn.row_factory = sqlite3.Row
            rows = conn.execute("""
                SELECT p.product_id, c.name AS category, p.name, p.price,
                       p.diamond_carats, p.stock_qty, p.description, p.image_url
                FROM products p
                JOIN categories c ON p.category_id = c.category_id
                ORDER BY p.product_id ASC
            """).fetchall()
            conn.close()
            self.send_json(200, [dict(row) for row in rows])
        else:
            super().do_GET()

    def do_POST(self):
        content_length = int(self.headers.get("Content-Length", 0))
        raw_data = self.rfile.read(content_length).decode("utf-8")
        data = json.loads(raw_data) if raw_data else {}

        if self.path == "/api/register":
            full_name = data.get("full_name", "").strip()
            email = data.get("email", "").strip().lower()
            password = data.get("password", "")

            if not full_name or not email or len(password) < 6:
                self.send_json(400, {"error": "Provide full name, valid email, and password (6+ chars)."})
                return

            try:
                conn = sqlite3.connect(DB_FILE)
                cursor = conn.cursor()
                cursor.execute(
                    "INSERT INTO users (full_name, email, password_hash) VALUES (?, ?, ?)",
                    (full_name, email, hash_password(password)),
                )
                conn.commit()
                user_id = cursor.lastrowid
                conn.close()
                self.send_json(201, {"user_id": user_id, "full_name": full_name, "email": email})
            except sqlite3.IntegrityError:
                self.send_json(409, {"error": "This email is already registered in LEILIANSHOP."})

        elif self.path == "/api/orders":
            email = data.get("email", "").strip().lower()
            items = data.get("items", [])

            if not email or not items:
                self.send_json(400, {"error": "Email and at least one watch are required."})
                return

            conn = sqlite3.connect(DB_FILE)
            cursor = conn.cursor()
            user = cursor.execute("SELECT user_id FROM users WHERE email = ?", (email,)).fetchone()

            if not user:
                conn.close()
                self.send_json(404, {"error": "Email not found. Please register on register.html first."})
                return

            total_amount = sum(item["unit_price"] * item["quantity"] for item in items)
            cursor.execute(
                "INSERT INTO orders (user_id, status, total_amount) VALUES (?, 'Reserved', ?)",
                (user[0], total_amount),
            )
            order_id = cursor.lastrowid

            for item in items:
                cursor.execute(
                    "INSERT INTO order_items (order_id, product_id, quantity, unit_price) VALUES (?, ?, ?, ?)",
                    (order_id, item["product_id"], item["quantity"], item["unit_price"]),
                )

            conn.commit()
            conn.close()
            self.send_json(201, {"order_id": order_id, "total_amount": total_amount})
        else:
            self.send_json(404, {"error": "Endpoint not found"})


if __name__ == "__main__":
    init_db()
    server = ThreadingHTTPServer(("127.0.0.1", PORT), LeilianShopHandler)
    print(f"LEILIANSHOP running at http://127.0.0.1:{PORT}")
    server.serve_forever()
