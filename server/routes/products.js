const router = require("express").Router();
const pool   = require("../db/pool");

// GET /api/products  — list with optional filter/search/sort/pagination
router.get("/", async (req, res) => {
  const {
    category,
    search,
    sort    = "created_at",
    order   = "desc",
    page    = 1,
    limit   = 12,
    minPrice,
    maxPrice,
  } = req.query;

  const validSorts  = ["price", "rating", "created_at", "name", "review_count"];
  const validOrders = ["asc", "desc"];
  const safeSort    = validSorts.includes(sort)  ? sort  : "created_at";
  const safeOrder   = validOrders.includes(order) ? order : "desc";
  const safePage    = Math.max(1, parseInt(page, 10) || 1);
  const safeLimit   = Math.min(50, Math.max(1, parseInt(limit, 10) || 12));
  const offset      = (safePage - 1) * safeLimit;

  const conditions = [];
  const params     = [];
  // This application only publishes car listings.
  conditions.push("category = 'Cars'");

  if (category) {
    params.push(category);
    conditions.push(`category = $${params.length}`);
  }
  if (search) {
    params.push(`%${search}%`);
    conditions.push(`(name ILIKE $${params.length} OR description ILIKE $${params.length})`);
  }

  const min = parseFloat(minPrice);
  if (Number.isFinite(min)) {
    params.push(min);
    conditions.push(`price >= $${params.length}`);
  }

  const max = parseFloat(maxPrice);
  if (Number.isFinite(max)) {
    params.push(max);
    conditions.push(`price <= $${params.length}`);
  }

  const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";

  try {
    const countQ = await pool.query(
      `SELECT COUNT(*) FROM products ${where}`,
      params
    );
    const total = parseInt(countQ.rows[0].count);

    params.push(safeLimit, offset);
    const { rows } = await pool.query(
      `SELECT * FROM products ${where}
       ORDER BY ${safeSort} ${safeOrder}
       LIMIT $${params.length - 1} OFFSET $${params.length}`,
      params
    );

    res.json({
      products: rows.map((car) => ({ ...car, whatsapp_number: process.env.SELLER_WHATSAPP || "" })),
      total,
      page: safePage,
      pages: Math.ceil(total / safeLimit),
      whatsappNumber: process.env.SELLER_WHATSAPP || "",
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch products" });
  }
});

// GET /api/products/categories
router.get("/categories", async (_req, res) => {
  try {
    const { rows } = await pool.query(
      "SELECT DISTINCT category FROM products ORDER BY category"
    );
    res.json({ categories: rows.map((r) => r.category) });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch categories" });
  }
});

// GET /api/products/:slug
router.get("/:slug", async (req, res) => {
  try {
    const { rows } = await pool.query(
      "SELECT * FROM products WHERE slug = $1",
      [req.params.slug]
    );
    if (!rows.length) return res.status(404).json({ error: "Product not found" });
    res.json({ product: { ...rows[0], whatsapp_number: process.env.SELLER_WHATSAPP || "" } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch product" });
  }
});

module.exports = router;
