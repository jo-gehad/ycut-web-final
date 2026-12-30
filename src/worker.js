const SESSION_COOKIE = "ycut_session";
const ADMIN_SESSION_COOKIE = "ycut_admin_session";
const SESSION_SECONDS = 60 * 60 * 24 * 7;
const ADMIN_SESSION_SECONDS = 60 * 60;
const PASSWORD_ITERATIONS = 100_000;
const POINTS_PER_100_EGP = 10;
const POINTS_REDEEMED_PER_ORDER = 100;
const USD_TO_EGP_RATE = 54;
const encoder = new TextEncoder();
const decoder = new TextDecoder();
const databaseSchemaPromises = new WeakMap();
let databaseFallbackSessionSecret;

const schemaDefinitions = {
  users: {
    id: "TEXT",
    first_name: "TEXT NOT NULL DEFAULT ''",
    last_name: "TEXT NOT NULL DEFAULT ''",
    email: "TEXT NOT NULL DEFAULT ''",
    password_hash: "TEXT NOT NULL DEFAULT ''",
    points: "INTEGER NOT NULL DEFAULT 0 CHECK (points >= 0)",
    phone: "TEXT NOT NULL DEFAULT ''",
    created_at: "TEXT NOT NULL DEFAULT '1970-01-01T00:00:00.000Z'",
  },
  orders: {
    order_id: "TEXT NOT NULL DEFAULT ''",
    user_id: "TEXT NOT NULL DEFAULT ''",
    created_at: "TEXT NOT NULL DEFAULT '1970-01-01T00:00:00.000Z'",
    subtotal_cents: "INTEGER NOT NULL DEFAULT 0 CHECK (subtotal_cents >= 0)",
    discount_cents: "INTEGER NOT NULL DEFAULT 0 CHECK (discount_cents >= 0)",
    final_total_cents: "INTEGER NOT NULL DEFAULT 0 CHECK (final_total_cents >= 0)",
    points_redeemed: "INTEGER NOT NULL DEFAULT 0 CHECK (points_redeemed >= 0)",
    points_earned: "INTEGER NOT NULL DEFAULT 0 CHECK (points_earned >= 0)",
    items_json: "TEXT NOT NULL DEFAULT '[]'",
    status: "TEXT NOT NULL DEFAULT 'pending'",
    customer_first_name: "TEXT NOT NULL DEFAULT ''",
    customer_last_name: "TEXT NOT NULL DEFAULT ''",
    customer_email: "TEXT NOT NULL DEFAULT ''",
    customer_phone: "TEXT NOT NULL DEFAULT ''",
  },
};

const products = {
  "video-15": { name: "15-second video", price: 5 },
  "video-30": { name: "30-second video", price: 8 },
  "video-45": { name: "45-second video", price: 10 },
  "video-60": { name: "60-second video", price: 14 },
  "video-90": { name: "90-second video", price: 20 },
  "video-120": { name: "120-second video", price: 25 },
  "long-video-5": { name: "5-minute video", price: 50 },
  "long-video-10": { name: "10-minute video", price: 90 },
  "long-video-15": { name: "15-minute video", price: 125 },
  "subscription-starter": { name: "Starter monthly plan", price: 58 },
  "subscription-creator": { name: "Creator monthly plan", price: 86 },
  "subscription-studio": { name: "Studio monthly plan", price: 144 },
};

function apiError(code, status = 400) {
  const error = new Error(code);
  error.code = code;
  error.status = status;
  return error;
}

function json(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      "x-content-type-options": "nosniff",
      ...headers,
    },
  });
}

async function ensureTableColumns(db, tableName, definitions) {
  const tableInfo = await db.prepare(`PRAGMA table_info(${tableName})`).all();
  const columns = new Set((tableInfo.results || []).map((column) => column.name));
  for (const [columnName, definition] of Object.entries(definitions)) {
    if (columns.has(columnName)) continue;
    try {
      await db.prepare(`ALTER TABLE ${tableName} ADD COLUMN ${columnName} ${definition}`).run();
    } catch (error) {
      const latestTableInfo = await db.prepare(`PRAGMA table_info(${tableName})`).all();
      const latestColumns = new Set((latestTableInfo.results || []).map((column) => column.name));
      if (!latestColumns.has(columnName)) throw error;
    }
  }
}

function ensureDatabaseSchema(db) {
  let schemaPromise = databaseSchemaPromises.get(db);
  if (!schemaPromise) {
    schemaPromise = (async () => {
      await db.prepare(
        `CREATE TABLE IF NOT EXISTS users (
          id TEXT PRIMARY KEY NOT NULL,
          first_name TEXT NOT NULL,
          last_name TEXT NOT NULL,
          email TEXT NOT NULL,
          password_hash TEXT NOT NULL,
          points INTEGER NOT NULL DEFAULT 0 CHECK (points >= 0),
          phone TEXT NOT NULL DEFAULT '',
          created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
        )`,
      ).run();
      await ensureTableColumns(db, "users", schemaDefinitions.users);
      await db.prepare(
        "UPDATE users SET id = lower(hex(randomblob(16))) WHERE id IS NULL OR id = ''",
      ).run();
      await db.prepare(
        `UPDATE users SET created_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
         WHERE created_at IS NULL OR created_at = '' OR created_at = '1970-01-01T00:00:00.000Z'`,
      ).run();
      await db.prepare(
        "CREATE UNIQUE INDEX IF NOT EXISTS users_id_unique ON users (id)",
      ).run();
      await db.prepare(
        "CREATE UNIQUE INDEX IF NOT EXISTS users_email_unique ON users (email COLLATE NOCASE)",
      ).run();

      await db.prepare(
        `CREATE TABLE IF NOT EXISTS orders (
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
        )`,
      ).run();
      await ensureTableColumns(db, "orders", schemaDefinitions.orders);
      await db.prepare(
        "CREATE UNIQUE INDEX IF NOT EXISTS orders_user_order_unique ON orders (user_id, order_id)",
      ).run();
      await db.prepare(
        "CREATE INDEX IF NOT EXISTS orders_user_created_at ON orders (user_id, created_at DESC)",
      ).run();
      await db.prepare(
        "CREATE INDEX IF NOT EXISTS orders_status_created_at ON orders (status, created_at DESC)",
      ).run();
      await db.prepare(
        `CREATE TABLE IF NOT EXISTS ycut_worker_config (
          key TEXT PRIMARY KEY NOT NULL,
          value TEXT NOT NULL
        )`,
      ).run();
    })();
    databaseSchemaPromises.set(db, schemaPromise);
    schemaPromise.catch(() => databaseSchemaPromises.delete(db));
  }
  return schemaPromise;
}

function base64UrlEncode(bytes) {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function base64UrlDecode(value) {
  const normalized = value.replace(/-/g, "+").replace(/_/g, "/");
  const binary = atob(normalized + "=".repeat((4 - (normalized.length % 4)) % 4));
  return Uint8Array.from(binary, (character) => character.charCodeAt(0));
}

async function getSessionKey(env) {
  let secret = env.SESSION_SECRET;
  if (typeof secret === "string" && secret.length > 0 && secret.length < 32) {
    throw apiError("server_config", 503);
  }
  if (!secret) {
    if (databaseFallbackSessionSecret) {
      secret = databaseFallbackSessionSecret;
    } else {
      const candidate = base64UrlEncode(crypto.getRandomValues(new Uint8Array(32)));
      await env.DB.prepare(
        "INSERT OR IGNORE INTO ycut_worker_config (key, value) VALUES ('session_secret', ?)",
      ).bind(candidate).run();
      const configured = await env.DB.prepare(
        "SELECT value FROM ycut_worker_config WHERE key = 'session_secret'",
      ).first();
      if (typeof configured?.value !== "string" || configured.value.length < 32) {
        throw apiError("server_config", 503);
      }
      databaseFallbackSessionSecret = configured.value;
      secret = configured.value;
    }
  }
  return crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"],
  );
}

async function createSession(userId, env) {
  const payload = base64UrlEncode(encoder.encode(JSON.stringify({
    sub: userId,
    exp: Math.floor(Date.now() / 1000) + SESSION_SECONDS,
  })));
  const key = await getSessionKey(env);
  const signature = await crypto.subtle.sign("HMAC", key, encoder.encode(payload));
  return `${payload}.${base64UrlEncode(new Uint8Array(signature))}`;
}

function getAdminPassword(env) {
  if (typeof env.ADMIN_PASSWORD !== "string" || env.ADMIN_PASSWORD.length < 16) {
    throw apiError("admin_config", 503);
  }
  return env.ADMIN_PASSWORD;
}

async function createAdminSession(env) {
  const payload = base64UrlEncode(encoder.encode(JSON.stringify({
    role: "admin",
    exp: Math.floor(Date.now() / 1000) + ADMIN_SESSION_SECONDS,
  })));
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(getAdminPassword(env)),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign("HMAC", key, encoder.encode(payload));
  return `${payload}.${base64UrlEncode(new Uint8Array(signature))}`;
}

async function isAdminRequest(request, env) {
  const cookieHeader = request.headers.get("Cookie") || "";
  const cookie = cookieHeader.split(";").map((part) => part.trim())
    .find((part) => part.startsWith(`${ADMIN_SESSION_COOKIE}=`));
  if (!cookie) return false;
  const [payload, encodedSignature, extra] = cookie.slice(ADMIN_SESSION_COOKIE.length + 1).split(".");
  if (!payload || !encodedSignature || extra) return false;
  try {
    const key = await crypto.subtle.importKey(
      "raw",
      encoder.encode(getAdminPassword(env)),
      { name: "HMAC", hash: "SHA-256" },
      false,
      ["verify"],
    );
    const valid = await crypto.subtle.verify(
      "HMAC",
      key,
      base64UrlDecode(encodedSignature),
      encoder.encode(payload),
    );
    if (!valid) return false;
    const claims = JSON.parse(decoder.decode(base64UrlDecode(payload)));
    return claims.role === "admin"
      && Number.isInteger(claims.exp)
      && claims.exp > Math.floor(Date.now() / 1000);
  } catch (error) {
    if (error?.code === "admin_config") throw error;
    return false;
  }
}

function adminSessionCookie(request, token) {
  const secure = new URL(request.url).protocol === "https:" ? "; Secure" : "";
  return `${ADMIN_SESSION_COOKIE}=${token}; Path=/api/admin; HttpOnly; SameSite=Strict; Max-Age=${ADMIN_SESSION_SECONDS}${secure}`;
}

function clearAdminSessionCookie(request) {
  const secure = new URL(request.url).protocol === "https:" ? "; Secure" : "";
  return `${ADMIN_SESSION_COOKIE}=; Path=/api/admin; HttpOnly; SameSite=Strict; Max-Age=0${secure}`;
}

function equalBytes(left, right) {
  if (left.length !== right.length) return false;
  let difference = 0;
  for (let index = 0; index < left.length; index += 1) difference |= left[index] ^ right[index];
  return difference === 0;
}

async function verifyAdminPassword(candidate, expected) {
  const [candidateHash, expectedHash] = await Promise.all([
    crypto.subtle.digest("SHA-256", encoder.encode(candidate)),
    crypto.subtle.digest("SHA-256", encoder.encode(expected)),
  ]);
  return equalBytes(new Uint8Array(candidateHash), new Uint8Array(expectedHash));
}

async function readSession(request, env) {
  const cookieHeader = request.headers.get("Cookie") || "";
  const sessionCookie = cookieHeader.split(";").map((part) => part.trim())
    .find((part) => part.startsWith(`${SESSION_COOKIE}=`));
  if (!sessionCookie) return null;
  const token = sessionCookie.slice(SESSION_COOKIE.length + 1);
  const [payload, encodedSignature, extra] = token.split(".");
  if (!payload || !encodedSignature || extra) return null;
  try {
    const key = await getSessionKey(env);
    const valid = await crypto.subtle.verify("HMAC", key, base64UrlDecode(encodedSignature), encoder.encode(payload));
    if (!valid) return null;
    const claims = JSON.parse(decoder.decode(base64UrlDecode(payload)));
    if (typeof claims.sub !== "string" || !Number.isInteger(claims.exp)
      || claims.exp <= Math.floor(Date.now() / 1000)) return null;
    return claims.sub;
  } catch (error) {
    if (error?.code === "server_config") throw error;
    return null;
  }
}

function sessionCookie(request, token) {
  const secure = new URL(request.url).protocol === "https:" ? "; Secure" : "";
  return `${SESSION_COOKIE}=${token}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${SESSION_SECONDS}${secure}`;
}

function clearedSessionCookie(request) {
  const secure = new URL(request.url).protocol === "https:" ? "; Secure" : "";
  return `${SESSION_COOKIE}=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0${secure}`;
}

async function readJson(request) {
  const contentLength = Number(request.headers.get("Content-Length") || 0);
  if (contentLength > 16_384) throw apiError("invalid_request");
  let body;
  try {
    const text = await request.text();
    if (text.length > 16_384) throw apiError("invalid_request");
    body = JSON.parse(text);
  } catch (error) {
    if (error?.code) throw error;
    throw apiError("invalid_request");
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) throw apiError("invalid_request");
  return body;
}

function assertSameOrigin(request) {
  const origin = request.headers.get("Origin");
  if (!origin || origin !== new URL(request.url).origin) throw apiError("forbidden", 403);
}

function normalizeEmail(email) {
  return typeof email === "string" ? email.trim().toLowerCase() : "";
}

function validEmail(email) {
  return email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validateName(name) {
  return typeof name === "string" && name.trim().length > 0 && name.trim().length <= 80;
}

async function hashPassword(password, salt) {
  const key = await crypto.subtle.importKey("raw", encoder.encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({
    name: "PBKDF2",
    salt,
    iterations: PASSWORD_ITERATIONS,
    hash: "SHA-256",
  }, key, 256);
  return new Uint8Array(bits);
}

function encodeHex(bytes) {
  return [...bytes].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

function decodeHex(value) {
  if (!/^[a-f0-9]{64}$/i.test(value)) return null;
  return Uint8Array.from(value.match(/.{2}/g), (pair) => Number.parseInt(pair, 16));
}

function encodePasswordHash(salt, hash) {
  return `pbkdf2-sha256$${PASSWORD_ITERATIONS}$${encodeHex(salt)}$${encodeHex(hash)}`;
}

async function verifyPassword(password, storedHash) {
  const [algorithm, iterationsText, saltText, hashText, extra] = String(storedHash || "").split("$");
  const iterations = Number(iterationsText);
  const salt = decodeHex(saltText || "");
  const expected = decodeHex(hashText || "");
  if (algorithm === "pbkdf2-sha256" && iterations === PASSWORD_ITERATIONS && salt && expected && !extra) {
    const supplied = await hashPassword(password, salt);
    return { valid: equalBytes(supplied, expected), upgradeHash: false };
  }
  const legacyHash = String(storedHash || "").startsWith("sha256$")
    ? decodeHex(String(storedHash).slice("sha256$".length))
    : /^[a-f0-9]{64}$/i.test(String(storedHash || "")) ? decodeHex(storedHash) : null;
  if (!legacyHash) return { valid: false, upgradeHash: false };
  const supplied = new Uint8Array(await crypto.subtle.digest("SHA-256", encoder.encode(password)));
  return { valid: equalBytes(supplied, legacyHash), upgradeHash: true };
}

function profileFromRow(row) {
  return {
    id: row.id,
    firstName: row.first_name,
    lastName: row.last_name,
    email: row.email,
    phone: row.phone || "",
    points: row.points,
  };
}

async function getUserById(db, userId) {
  return db.prepare(
    "SELECT id, first_name, last_name, email, points, phone, created_at FROM users WHERE id = ?",
  ).bind(userId).first();
}

async function getUserHistory(db, userId) {
  const result = await db.prepare(
    `SELECT order_id, created_at, subtotal_cents, discount_cents, final_total_cents,
      points_redeemed, points_earned, items_json, status,
      customer_first_name, customer_last_name, customer_email, customer_phone
     FROM orders WHERE user_id = ? ORDER BY created_at DESC LIMIT 100`,
  ).bind(userId).all();
  return (result.results || []).map(rowToOrder);
}

async function sessionData(request, env) {
  const userId = await readSession(request, env);
  if (!userId) return { profile: null, history: [] };
  const user = await getUserById(env.DB, userId);
  if (!user) return { profile: null, history: [] };
  return {
    profile: profileFromRow(user),
    history: await getUserHistory(env.DB, userId),
  };
}

function validatePassword(password) {
  if (typeof password !== "string" || password.length < 8 || password.length > 128) {
    throw apiError(password?.length > 128 ? "long_password" : "short_password");
  }
}

async function signUp(request, env) {
  assertSameOrigin(request);
  const body = await readJson(request);
  const firstName = typeof body.firstName === "string" ? body.firstName.trim() : "";
  const lastName = typeof body.lastName === "string" ? body.lastName.trim() : "";
  const email = normalizeEmail(body.email);
  const phone = typeof body.phone === "string" ? body.phone.trim() : "";
  validatePassword(body.password);
  if (!validateName(firstName) || !validateName(lastName)) throw apiError("invalid_name");
  if (!validEmail(email)) throw apiError("invalid_email");
  if (phone.length > 32) throw apiError("invalid_phone");
  const existing = await env.DB.prepare("SELECT id FROM users WHERE email = ? COLLATE NOCASE")
    .bind(email).first();
  if (existing) throw apiError("duplicate_email", 409);
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const passwordHash = encodePasswordHash(salt, await hashPassword(body.password, salt));
  const userId = crypto.randomUUID();
  const token = await createSession(userId, env);
  try {
    await env.DB.prepare(
      `INSERT INTO users (id, first_name, last_name, email, password_hash, points, phone, created_at)
       VALUES (?, ?, ?, ?, ?, 0, ?, ?)`,
    ).bind(userId, firstName, lastName, email, passwordHash, phone, new Date().toISOString()).run();
  } catch (error) {
    if (/unique/i.test(error?.message || "")) throw apiError("duplicate_email", 409);
    throw error;
  }
  const user = await getUserById(env.DB, userId);
  return json({ profile: profileFromRow(user), history: [] }, 201, {
    "set-cookie": sessionCookie(request, token),
  });
}

async function login(request, env) {
  assertSameOrigin(request);
  const body = await readJson(request);
  const email = normalizeEmail(body.email);
  if (!validEmail(email) || typeof body.password !== "string" || body.password.length > 128) {
    throw apiError("credentials", 401);
  }
  const user = await env.DB.prepare(
    `SELECT id, first_name, last_name, email, password_hash, points, phone, created_at
     FROM users WHERE email = ? COLLATE NOCASE`,
  ).bind(email).first();
  const passwordResult = user ? await verifyPassword(body.password, user.password_hash) : { valid: false };
  if (!passwordResult.valid) {
    throw apiError("credentials", 401);
  }
  if (passwordResult.upgradeHash) {
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const passwordHash = encodePasswordHash(salt, await hashPassword(body.password, salt));
    await env.DB.prepare("UPDATE users SET password_hash = ? WHERE id = ?")
      .bind(passwordHash, user.id).run();
  }
  const token = await createSession(user.id, env);
  return json({
    profile: profileFromRow(user),
    history: await getUserHistory(env.DB, user.id),
  }, 200, { "set-cookie": sessionCookie(request, token) });
}

function customProduct(item) {
  const custom = item.custom;
  if (!custom || !Number.isInteger(custom.minutes) || custom.minutes < 1 || custom.minutes > 30
    || !["landscape", "vertical", "square"].includes(custom.format)
    || !["1080", "4k"].includes(custom.resolution)
    || !["clean", "cinematic", "fast"].includes(custom.style)
    || typeof custom.captions !== "boolean" || typeof custom.graphics !== "boolean"
    || typeof custom.rush !== "boolean") return null;
  const price = custom.minutes * 14 + (custom.resolution === "4k" ? 15 : 0)
    + (custom.captions ? 10 : 0) + (custom.graphics ? 20 : 0) + (custom.rush ? 25 : 0);
  return { name: `${custom.minutes}-minute custom video`, price };
}

function computeQuote(items, pointsRequested, pointsBalance) {
  if (!Array.isArray(items) || items.length < 1 || items.length > 100) throw apiError("invalid_order");
  if (pointsRequested !== 0 && pointsRequested !== POINTS_REDEEMED_PER_ORDER) {
    throw apiError("invalid_points");
  }
  if (pointsRequested > pointsBalance) throw apiError("insufficient_points", 409);
  const normalizedItems = [];
  let subtotalCents = 0;
  for (const item of items) {
    if (!item || typeof item.id !== "string" || !Number.isInteger(item.quantity)
      || item.quantity < 1 || item.quantity > 1_000) throw apiError("invalid_order");
    const product = item.id.startsWith("custom-") ? customProduct(item) : products[item.id];
    if (!product) throw apiError("invalid_order");
    subtotalCents += product.price * 100 * item.quantity;
    normalizedItems.push({ name: product.name, quantity: item.quantity });
  }
  if (!Number.isSafeInteger(subtotalCents) || subtotalCents <= 0) throw apiError("invalid_order");
  const discountCents = pointsRequested
    ? Math.min(subtotalCents, Math.round(subtotalCents * 0.1))
    : 0;
  const finalTotalCents = subtotalCents - discountCents;
  const pointsEarned = Math.floor((finalTotalCents * USD_TO_EGP_RATE) / 10_000) * POINTS_PER_100_EGP;
  return {
    subtotalCents,
    discountCents,
    finalTotalCents,
    pointsRedeemed: pointsRequested,
    pointsEarned,
    items: normalizedItems,
  };
}

async function pointsQuote(request, env) {
  assertSameOrigin(request);
  const userId = await readSession(request, env);
  if (!userId) throw apiError("sign_in_required", 401);
  const user = await getUserById(env.DB, userId);
  if (!user) throw apiError("sign_in_required", 401);
  const body = await readJson(request);
  const quote = computeQuote(body.items, body.pointsRedeemed, user.points);
  return json({
    profile: profileFromRow(user),
    quote: {
      subtotalUsd: quote.subtotalCents / 100,
      discountUsd: quote.discountCents / 100,
      finalTotalUsd: quote.finalTotalCents / 100,
      pointsRedeemed: quote.pointsRedeemed,
      pointsEarned: quote.pointsEarned,
    },
  });
}

const ORDER_COLUMNS = `order_id, user_id, created_at, subtotal_cents, discount_cents, final_total_cents,
  points_redeemed, points_earned, items_json, status,
  customer_first_name, customer_last_name, customer_email, customer_phone`;
const ADMIN_ORDER_COLUMNS = `orders.order_id, orders.user_id, orders.created_at, orders.subtotal_cents,
  orders.discount_cents, orders.final_total_cents, orders.points_redeemed, orders.points_earned,
  orders.items_json, orders.status, orders.customer_first_name, orders.customer_last_name,
  orders.customer_email, orders.customer_phone`;

async function submitPendingOrder(request, env) {
  assertSameOrigin(request);
  const userId = await readSession(request, env);
  if (!userId) throw apiError("sign_in_required", 401);
  const body = await readJson(request);
  if (typeof body.orderId !== "string" || !/^[\w-]{8,80}$/.test(body.orderId)) {
    throw apiError("invalid_order");
  }
  const existing = await env.DB.prepare(`SELECT ${ORDER_COLUMNS} FROM orders WHERE user_id = ? AND order_id = ?`)
    .bind(userId, body.orderId).first();
  if (existing) {
    const user = await getUserById(env.DB, userId);
    return json({
      profile: profileFromRow(user),
      order: rowToOrder(existing),
      alreadySubmitted: true,
    });
  }
  const current = await getUserById(env.DB, userId);
  if (!current) throw apiError("sign_in_required", 401);
  const quote = computeQuote(body.items, body.pointsRedeemed, current.points);
  const contact = body.contact;
  const firstName = typeof contact?.firstName === "string" ? contact.firstName.trim() : "";
  const lastName = typeof contact?.lastName === "string" ? contact.lastName.trim() : "";
  const email = normalizeEmail(contact?.email);
  const phone = typeof contact?.phone === "string" ? contact.phone.trim() : "";
  if (!validateName(firstName) || !validateName(lastName)) throw apiError("invalid_name");
  if (!validEmail(email)) throw apiError("invalid_email");
  if (phone.length > 32) throw apiError("invalid_phone");
  const createdAt = new Date().toISOString();
  const update = env.DB.prepare(
    `UPDATE users SET points = points - ?
     WHERE id = ? AND points >= ?
       AND NOT EXISTS (SELECT 1 FROM orders WHERE user_id = ? AND order_id = ?)`,
  ).bind(quote.pointsRedeemed, userId, quote.pointsRedeemed, userId, body.orderId);
  const insert = env.DB.prepare(
    `INSERT INTO orders (
       order_id, user_id, created_at, subtotal_cents, discount_cents, final_total_cents,
       points_redeemed, points_earned, items_json, status, customer_first_name,
       customer_last_name, customer_email, customer_phone
     ) SELECT ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending', ?, ?, ?, ? WHERE changes() = 1`,
  ).bind(
    body.orderId,
    userId,
    createdAt,
    quote.subtotalCents,
    quote.discountCents,
    quote.finalTotalCents,
    quote.pointsRedeemed,
    quote.pointsEarned,
    JSON.stringify(quote.items),
    firstName,
    lastName,
    email,
    phone,
  );
  const results = await env.DB.batch([update, insert]);
  if (!results[0]?.meta?.changes) {
    const existing = await env.DB.prepare(`SELECT ${ORDER_COLUMNS} FROM orders WHERE user_id = ? AND order_id = ?`)
      .bind(userId, body.orderId).first();
    if (!existing) throw apiError("insufficient_points", 409);
    const user = await getUserById(env.DB, userId);
    return json({
      profile: profileFromRow(user),
      order: rowToOrder(existing),
      alreadySubmitted: true,
    });
  }
  const user = await getUserById(env.DB, userId);
  const order = await env.DB.prepare(`SELECT ${ORDER_COLUMNS} FROM orders WHERE user_id = ? AND order_id = ?`)
    .bind(userId, body.orderId).first();
  return json({ profile: profileFromRow(user), order: rowToOrder(order), alreadySubmitted: false });
}

function rowToOrder(row) {
  return {
    id: row.order_id,
    userId: row.user_id,
    createdAt: row.created_at,
    originalTotalUsd: row.subtotal_cents / 100,
    discountUsd: row.discount_cents / 100,
    finalTotalUsd: row.final_total_cents / 100,
    pointsRedeemed: row.points_redeemed,
    pointsEarned: row.points_earned,
    status: row.status || "pending",
    contact: {
      firstName: row.customer_first_name || "",
      lastName: row.customer_last_name || "",
      email: row.customer_email || "",
      phone: row.customer_phone || "",
    },
    items: JSON.parse(row.items_json),
  };
}

async function requireAdmin(request, env) {
  if (!(await isAdminRequest(request, env))) throw apiError("admin_required", 401);
}

async function adminLogin(request, env) {
  assertSameOrigin(request);
  const body = await readJson(request);
  if (typeof body.password !== "string" || body.password.length > 256
    || !(await verifyAdminPassword(body.password, getAdminPassword(env)))) {
    throw apiError("admin_credentials", 401);
  }
  const token = await createAdminSession(env);
  return json({ authenticated: true }, 200, { "set-cookie": adminSessionCookie(request, token) });
}

async function listAdminOrders(request, env) {
  await requireAdmin(request, env);
  const result = await env.DB.prepare(
    `SELECT ${ADMIN_ORDER_COLUMNS}, users.first_name AS user_first_name, users.last_name AS user_last_name,
      users.email AS user_email
     FROM orders LEFT JOIN users ON users.id = orders.user_id
     ORDER BY CASE orders.status WHEN 'pending' THEN 0 ELSE 1 END, orders.created_at DESC LIMIT 500`,
  ).all();
  return json({ orders: (result.results || []).map((row) => ({
    ...rowToOrder(row),
    contact: {
      firstName: row.customer_first_name || row.user_first_name || "",
      lastName: row.customer_last_name || row.user_last_name || "",
      email: row.customer_email || row.user_email || "",
      phone: row.customer_phone || "",
    },
  })) });
}

async function updateAdminOrder(request, env, status) {
  assertSameOrigin(request);
  await requireAdmin(request, env);
  const body = await readJson(request);
  if (typeof body.userId !== "string" || typeof body.orderId !== "string") {
    throw apiError("invalid_order");
  }
  const updateOrder = env.DB.prepare(
    "UPDATE orders SET status = ? WHERE user_id = ? AND order_id = ? AND status = 'pending'",
  ).bind(status, body.userId, body.orderId);
  const updatePoints = status === "approved"
    ? env.DB.prepare(
      `UPDATE users SET points = points + (
         SELECT points_earned FROM orders WHERE user_id = ? AND order_id = ? AND status = 'approved'
       ) WHERE id = ? AND changes() = 1`,
    ).bind(body.userId, body.orderId, body.userId)
    : env.DB.prepare(
      `UPDATE users SET points = points + (
         SELECT points_redeemed FROM orders WHERE user_id = ? AND order_id = ? AND status = 'rejected'
       ) WHERE id = ? AND changes() = 1`,
    ).bind(body.userId, body.orderId, body.userId);
  await env.DB.batch([updateOrder, updatePoints]);
  const order = await env.DB.prepare(
    `SELECT ${ORDER_COLUMNS} FROM orders WHERE user_id = ? AND order_id = ?`,
  ).bind(body.userId, body.orderId).first();
  if (!order) throw apiError("order_not_found", 404);
  const user = await getUserById(env.DB, body.userId);
  return json({ order: rowToOrder(order), profile: user ? profileFromRow(user) : null });
}

async function updateProfile(request, env) {
  assertSameOrigin(request);
  const userId = await readSession(request, env);
  if (!userId) throw apiError("sign_in_required", 401);
  const body = await readJson(request);
  if (!validateName(body.firstName) || !validateName(body.lastName)) throw apiError("invalid_name");
  const phone = typeof body.phone === "string" ? body.phone.trim() : "";
  if (phone.length > 32) throw apiError("invalid_phone");
  await env.DB.prepare(
    "UPDATE users SET first_name = ?, last_name = ?, phone = ? WHERE id = ?",
  ).bind(body.firstName.trim(), body.lastName.trim(), phone, userId).run();
  const user = await getUserById(env.DB, userId);
  if (!user) throw apiError("sign_in_required", 401);
  return json({ profile: profileFromRow(user) });
}

async function routeApi(request, env) {
  const { pathname } = new URL(request.url);
  if (pathname === "/api/signup" && request.method === "POST") return signUp(request, env);
  if (pathname === "/api/login" && request.method === "POST") return login(request, env);
  if (pathname === "/api/logout" && request.method === "POST") {
    assertSameOrigin(request);
    return json({ ok: true }, 200, { "set-cookie": clearedSessionCookie(request) });
  }
  if (pathname === "/api/account" && request.method === "GET") return json(await sessionData(request, env));
  if (pathname === "/api/profile/update" && request.method === "POST") return updateProfile(request, env);
  if (pathname === "/api/points/quote" && request.method === "POST") return pointsQuote(request, env);
  if (pathname === "/api/points/update" && request.method === "POST") return submitPendingOrder(request, env);
  if (pathname === "/api/admin/login" && request.method === "POST") return adminLogin(request, env);
  if (pathname === "/api/admin/logout" && request.method === "POST") {
    assertSameOrigin(request);
    return json({ ok: true }, 200, { "set-cookie": clearAdminSessionCookie(request) });
  }
  if (pathname === "/api/admin/orders" && request.method === "GET") return listAdminOrders(request, env);
  if (pathname === "/api/admin/orders/approve" && request.method === "POST") {
    return updateAdminOrder(request, env, "approved");
  }
  if (pathname === "/api/admin/orders/reject" && request.method === "POST") {
    return updateAdminOrder(request, env, "rejected");
  }
  return json({ error: "not_found" }, 404);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/admin" || url.pathname === "/admin/") {
      return env.ASSETS.fetch(new URL("/admin.html", request.url));
    }
    if (!url.pathname.startsWith("/api/")) return env.ASSETS.fetch(request);
    try {
      await ensureDatabaseSchema(env.DB);
      return await routeApi(request, env);
    } catch (error) {
      if (!error?.status) console.error("Y-Cuts API request failed:", error);
      const status = error?.status || 500;
      const code = typeof error?.code === "string" ? error.code : "internal_error";
      const message = typeof error?.message === "string" && error.message
        ? error.message
        : "The account service encountered an unexpected error.";
      return json({ error: message, code }, status);
    }
  },
};
