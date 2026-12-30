CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY NOT NULL,
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  email TEXT NOT NULL,
  password_hash TEXT NOT NULL,
  points INTEGER NOT NULL DEFAULT 0 CHECK (points >= 0),
  phone TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE UNIQUE INDEX IF NOT EXISTS users_email_unique
  ON users (email COLLATE NOCASE);

CREATE TABLE IF NOT EXISTS orders (
  order_id TEXT NOT NULL,
  user_id TEXT NOT NULL REFERENCES users (id) ON DELETE CASCADE,
  created_at TEXT NOT NULL,
  subtotal_cents INTEGER NOT NULL CHECK (subtotal_cents >= 0),
  discount_cents INTEGER NOT NULL CHECK (discount_cents >= 0),
  final_total_cents INTEGER NOT NULL CHECK (final_total_cents >= 0),
  points_redeemed INTEGER NOT NULL CHECK (points_redeemed >= 0),
  points_earned INTEGER NOT NULL CHECK (points_earned >= 0),
  items_json TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending',
  customer_first_name TEXT NOT NULL DEFAULT '',
  customer_last_name TEXT NOT NULL DEFAULT '',
  customer_email TEXT NOT NULL DEFAULT '',
  customer_phone TEXT NOT NULL DEFAULT '',
  PRIMARY KEY (user_id, order_id)
);

CREATE INDEX IF NOT EXISTS orders_user_created_at
  ON orders (user_id, created_at DESC);

CREATE INDEX IF NOT EXISTS orders_status_created_at
  ON orders (status, created_at DESC);

CREATE TABLE IF NOT EXISTS ycut_worker_config (
  key TEXT PRIMARY KEY NOT NULL,
  value TEXT NOT NULL
);
