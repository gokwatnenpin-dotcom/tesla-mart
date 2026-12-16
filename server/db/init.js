const fs = require("fs");
const path = require("path");
const pool = require("./pool");

const REQUIRED_TABLES = ["users", "products", "carts", "cart_items", "orders", "order_items"];
const LOCK_ID = 728274;

async function initDb() {
  const client = await pool.connect();

  try {
    // Advisory locks are session-scoped, so all lock operations use this client.
    await client.query("SELECT pg_advisory_lock($1)", [LOCK_ID]);

    const { rows } = await client.query(
      "SELECT tablename FROM pg_tables WHERE schemaname = 'public'"
    );
    const existing = new Set(rows.map((row) => row.tablename));
    const missing = REQUIRED_TABLES.filter((table) => !existing.has(table));

    if (missing.length === REQUIRED_TABLES.length) {
      console.log("Empty database detected — applying schema...");
      const schema = fs.readFileSync(path.join(__dirname, "schema.sql"), "utf8");
      await client.query(schema);
    } else if (missing.length) {
      throw new Error(
        `Database is partially initialized (missing: ${missing.join(", ")}). ` +
          "Run server/db/schema.sql manually before starting the API."
      );
    }

    // Upgrade the old sample shop catalog to a real car inventory. Existing demo
    // products are cleared once, when the car-specific columns are first added.
    const { rows: productColumns } = await client.query(
      "SELECT column_name FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'products'"
    );
    const hadCarFields = productColumns.some((row) => row.column_name === "make");
    await client.query("ALTER TABLE products ADD COLUMN IF NOT EXISTS make VARCHAR(100) NOT NULL DEFAULT ''");
    await client.query("ALTER TABLE products ADD COLUMN IF NOT EXISTS model VARCHAR(120) NOT NULL DEFAULT ''");
    await client.query("ALTER TABLE products ADD COLUMN IF NOT EXISTS year INT");
    await client.query("ALTER TABLE products ADD COLUMN IF NOT EXISTS company VARCHAR(160) NOT NULL DEFAULT ''");
    await client.query("ALTER TABLE products ADD COLUMN IF NOT EXISTS currency VARCHAR(3) NOT NULL DEFAULT 'NGN'");
    if (!hadCarFields) {
      await client.query("DELETE FROM products");
    }

    // Non-destructive migrations for databases created before these fields existed.
    await client.query("ALTER TABLE users ADD COLUMN IF NOT EXISTS role VARCHAR(20) NOT NULL DEFAULT 'customer'");
    await client.query("ALTER TABLE orders ADD COLUMN IF NOT EXISTS gift_card_code VARCHAR(80)");
    const adminEmails = (process.env.ADMIN_EMAILS || "").split(",").map((email) => email.trim().toLowerCase()).filter(Boolean);
    if (adminEmails.length) {
      await client.query("UPDATE users SET role = 'admin' WHERE lower(email) = ANY($1::text[])", [adminEmails]);
    }

    console.log("Database ready");
  } finally {
    try {
      await client.query("SELECT pg_advisory_unlock($1)", [LOCK_ID]);
    } catch {
      // Ignore unlock errors — the lock is released when the connection closes.
    }
    client.release();
  }
}

if (require.main === module) {
  initDb()
    .then(() => pool.end())
    .catch(async (err) => {
      console.error("Database initialization failed:", err);
      await pool.end().catch(() => {});
      process.exit(1);
    });
}

module.exports = initDb;
