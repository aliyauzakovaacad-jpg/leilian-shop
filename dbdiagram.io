Table users {
  user_id integer [primary key, increment]
  full_name varchar [not null]
  email varchar [unique, not null]
  password_hash varchar [not null]
  created_at timestamp
}

Table categories {
  category_id integer [primary key, increment]
  name varchar [unique, not null]
  description text
}

Table products {
  product_id integer [primary key, increment]
  category_id integer [not null, ref: > categories.category_id]
  name varchar [not null]
  price decimal [not null]
  diamond_carats decimal [not null]
  stock_qty integer [not null]
  description text
  image_url varchar
}

Table orders {
  order_id integer [primary key, increment]
  user_id integer [not null, ref: > users.user_id]
  order_date timestamp
  status varchar
  total_amount decimal [not null]
}

Table order_items {
  order_item_id integer [primary key, increment]
  order_id integer [not null, ref: > orders.order_id]
  product_id integer [not null, ref: > products.product_id]
  quantity integer [not null]
  unit_price decimal [not null]
}
