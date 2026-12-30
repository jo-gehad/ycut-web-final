# Y-Cuts Production

The storefront is served as Cloudflare Worker static assets. The Worker in `src/worker.js` handles account, session, and loyalty APIs; account profiles, password hashes, points, and confirmed orders are stored in the `ycut-db` D1 database.

## Deploy

The checked-in `wrangler.jsonc` binds the existing `ycut-db` database. Apply the schema migration before deploying:

```sh
npx wrangler d1 migrations apply ycut-db --remote
npx wrangler deploy
```

For persistent, high-entropy session signing, configure a secret with `npx wrangler secret put SESSION_SECRET` and provide at least 32 random characters. If it is omitted, the Worker safely creates and stores a random fallback key in the private `ycut_worker_config` D1 table; no hard-coded or guessable default is used. For local development, optionally create a private `.dev.vars` file containing `SESSION_SECRET=<random-secret>`, apply the local migration, and run:

```sh
npx wrangler d1 migrations apply ycut-db --local
npx wrangler dev
```

Do not commit `.dev.vars`. Every API request also checks/creates the `users`, `orders`, and `ycut_worker_config` tables and adds missing columns to existing tables before use. The migration creates those tables up front, adds a case-insensitive unique email index, and creates the order ledger used to prevent duplicate rewards. Legacy unsalted SHA-256 hex password hashes are upgraded to salted PBKDF2-SHA-256 the first time their owner signs in.

## Accounts and loyalty

Signup and login use same-origin Worker API routes and a signed, HTTP-only session cookie. New password hashes use PBKDF2-SHA-256 with a unique random salt and 310,000 iterations; existing bare or `sha256$`-prefixed SHA-256 hex hashes are accepted once and upgraded after successful authentication. Names, email, phone, points, and order history are backed by D1.

The Worker calculates prices from the storefront catalog instead of trusting totals supplied by the browser. It awards 10 points per 100 EGP of final order value (using the storefront's approximate rate of 1 USD = 54 EGP). Redeeming 100 points gives 10% off, capped at 10% of the order. The D1 order ledger makes point updates idempotent per account and order.

API routes include `/api/signup`, `/api/login`, `/api/logout`, `/api/account`, `/api/profile/update`, `/api/points/quote`, and `/api/points/update`. Mutating requests require a matching same-origin `Origin` header.
