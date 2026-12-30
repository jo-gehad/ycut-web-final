# Y-Cuts Production

The storefront is served as Cloudflare Worker static assets. The Worker in `src/worker.js` handles account, session, loyalty, and order-review APIs; account profiles, password hashes, points, and order records are stored in the `ycut-db` D1 database.

## Deploy

Configure high-entropy secrets before deployment:

```sh
npx wrangler secret put SESSION_SECRET
npx wrangler secret put ADMIN_PASSWORD
npx wrangler d1 migrations apply ycut-db --remote
npx wrangler deploy
```

Use at least 32 random characters for `SESSION_SECRET` and at least 16 characters for `ADMIN_PASSWORD`. The Worker fails closed when `ADMIN_PASSWORD` is missing or too short; it does not use a public default password. If `SESSION_SECRET` is omitted, the Worker safely creates and stores a random fallback key in the private `ycut_worker_config` D1 table.

For local development, keep secrets in a private `.dev.vars` file, apply the local migration, and run Wrangler:

```ini
SESSION_SECRET=<random-secret>
ADMIN_PASSWORD=<strong-admin-password>
```

```sh
npx wrangler d1 migrations apply ycut-db --local
npx wrangler dev
```

Do not commit `.dev.vars`. Every API request checks/creates the `users`, `orders`, and `ycut_worker_config` tables and adds missing columns to existing tables before use. The migration creates those tables up front, adds a case-insensitive unique email index, and creates the order ledger used to prevent duplicate submissions and rewards. Legacy unsalted SHA-256 hex password hashes are upgraded to salted PBKDF2-SHA-256 the first time their owner signs in.

## Accounts and loyalty

Signup and login use same-origin Worker API routes and a signed, HTTP-only session cookie. New password hashes use PBKDF2-SHA-256 with a unique random salt and 100,000 iterations; existing bare or `sha256$`-prefixed SHA-256 hex hashes are accepted once and upgraded after successful authentication. Names, email, phone, points, and order history are backed by D1.

The Worker calculates prices from the storefront catalog instead of trusting totals supplied by the browser. It awards 10 points per 100 EGP of final order value (using the storefront's approximate rate of 1 USD = 54 EGP). Redeeming 100 points gives 10% off, capped at 10% of the order. Submitting through the Messenger step creates a `pending` order and deducts redeemed points only; earned points are credited only after an administrator approves payment. Rejected orders refund redeemed points. Repeated submissions and review actions are idempotent.

The private review page is available at `/admin`. Configure `ADMIN_PASSWORD` as a Cloudflare secret; its signed HttpOnly session cookie expires after one hour. Never reuse a password from source control.

API routes include `/api/signup`, `/api/login`, `/api/logout`, `/api/account`, `/api/profile/update`, `/api/points/quote`, `/api/points/update`, and the protected `/api/admin/*` routes. Mutating requests require a matching same-origin `Origin` header.
