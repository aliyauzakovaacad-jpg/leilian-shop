import json
import os
import sqlite3
from datetime import date
from http.server import HTTPServer, SimpleHTTPRequestHandler

DB_FILE = "shop.db"
SQL_FILE = "database.sql"


def init_db():
    if not os.path.exists(DB_FILE):
        conn = sqlite3.connect(DB_FILE)
        with open(SQL_FILE, "r", encoding="utf-8") as f:
            conn.executescript(f.read())
        conn.commit()
        conn.close()


class ShopHandler(SimpleHTTPRequestHandler):

    def send_json(self, status, data):
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.end_headers()
        self.wfile.write(json.dumps(data).encode("utf-8"))

    def do_GET(self):
        if self.path == "/api/products":
            conn = sqlite3.connect(DB_FILE)
            conn.row_factory = sqlite3.Row
            rows = conn.execute("""
                SELECT p.*, c.name AS category_name
                FROM products p
                LEFT JOIN categories c ON p.category_id = c.id
            """).fetchall()
            conn.close()
            self.send_json(200, [dict(r) for r in rows])
        else:
            super().do_GET()

    def do_POST(self):
        length = int(self.headers.get("Content-Length", 0))
        body = json.loads(self.rfile.read(length).decode("utf-8"))

        if self.path == "/api/register":
            try:
                conn = sqlite3.connect(DB_FILE)
                cur = conn.cursor()
                cur.execute(
                    "INSERT INTO users (full_name, email, password) VALUES"
                    " (?, ?, ?)",
                    (body["full_name"], body["email"], body["password"]),
                )
                user_id = cur.lastrowid
                conn.commit()
                conn.close()
                self.send_json(
                    201,
                    {
                        "message": "Welcome to Leiliansera Private Club!",
                        "user_id": user_id,
                    },
                )
            except sqlite3.IntegrityError:
                self.send_json(400, {"error": "This email is already registered."})

        elif self.path == "/api/orders":
            conn = sqlite3.connect(DB_FILE)
            conn.execute(
                "INSERT INTO orders (user_id, product_id, quantity, order_date)"
                " VALUES (?, ?, ?, ?)",
                (
                    body.get("user_id", 1),
                    body["product_id"],
                    body.get("quantity", 1),
                    str(date.today()),
                ),
            )
            conn.commit()
            conn.close()
            self.send_json(
                201, {"message": "Order reserved! Concierge will contact you."}
            )


if __name__ == "__main__":
    init_db()
    print("Leiliansera server running at http://localhost:8000")
    HTTPServer(("localhost", 8000), ShopHandler).serve_forever()
