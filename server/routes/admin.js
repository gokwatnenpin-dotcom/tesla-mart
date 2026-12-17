const router = require("express").Router();
const crypto = require("crypto");
const jwt = require("jsonwebtoken");
const pool = require("../db/pool");
const requireAuth = require("../middleware/auth");
const { requireAdmin } = require("../middleware/auth");

router.post("/login", (req, res) => {
  const email = String(req.body?.email || "").trim().toLowerCase();
  const password = req.body?.password;
  const expectedEmail = String(process.env.ADMIN_EMAIL || "").trim().toLowerCase();
  const expectedPassword = process.env.ADMIN_PASSWORD || "";
  if (!expectedEmail || !expectedPassword) {
    return res.status(503).json({ error: "Admin login is not configured on the server" });
  }
  const emailOK = email === expectedEmail;
  const passwordOK = typeof password === "string" && Buffer.byteLength(password) === Buffer.byteLength(expectedPassword)
    && crypto.timingSafeEqual(Buffer.from(password), Buffer.from(expectedPassword));
  if (!emailOK || !passwordOK) return res.status(401).json({ error: "Incorrect email or password" });
  const user = { id: "env-admin", name: "Administrator", email: expectedEmail, role: "admin", envAdmin: true };
  const token = jwt.sign(user, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || "7d" });
  res.json({ token, user });
});

router.get("/contact", (_req, res) => res.json({ whatsappNumber: process.env.SELLER_WHATSAPP || "" }));
router.use(requireAuth, requireAdmin);

router.get("/cars", async (_req, res) => {
  try {
    const { rows } = await pool.query("SELECT * FROM products ORDER BY created_at DESC");
    res.json({ cars: rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Could not load inventory" });
  }
});

router.post("/cloudinary/signature", (req, res) => {
  const { CLOUDINARY_CLOUD_NAME: cloudName, CLOUDINARY_API_KEY: apiKey, CLOUDINARY_API_SECRET: secret } = process.env;
  if (!cloudName || !apiKey || !secret) return res.status(503).json({ error: "Cloudinary is not configured on the server" });
  const timestamp = Math.floor(Date.now() / 1000);
  const folder = "motormarket/cars";
  const signature = crypto.createHash("sha1").update(`folder=${folder}&timestamp=${timestamp}${secret}`).digest("hex");
  res.json({ cloudName, apiKey, timestamp, folder, signature });
});

router.post("/cars", async (req, res) => {
  const car = normalizeCar(req.body);
  if (car.error) return res.status(400).json({ error: car.error });
  const { name, make, model, year, company, price, currency, image, gallery, description, specs } = car;
  const slug = `${slugify(`${year}-${make}-${model}`)}-${crypto.randomBytes(3).toString("hex")}`;
  try {
    const { rows } = await pool.query(
      `INSERT INTO products (name, make, model, year, company, currency, slug, category, price, image, gallery, description, specs, features, stock)
       VALUES ($1,$2,$3,$4,$5,$6,$7,'Cars',$8,$9,$10,$11,$12,'{}',1) RETURNING *`,
      [name, make, model, year, company, currency, slug, price, image, gallery, description, specs]
    );
    res.status(201).json({ car: rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Could not save car" });
  }
});

router.put("/cars/:id", async (req, res) => {
  const car = normalizeCar(req.body);
  if (car.error) return res.status(400).json({ error: car.error });
  const { name, make, model, year, company, price, currency, image, gallery, description, specs } = car;
  try {
    const { rows } = await pool.query(
      `UPDATE products SET name=$1, make=$2, model=$3, year=$4, company=$5, currency=$6, price=$7, image=$8,
       gallery=$9, description=$10, specs=$11 WHERE id=$12 RETURNING *`,
      [name, make, model, year, company, currency, price, image, gallery, description, specs, req.params.id]
    );
    if (!rows.length) return res.status(404).json({ error: "Car not found" });
    res.json({ car: rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Could not update car" });
  }
});

router.delete("/cars/:id", async (req, res) => {
  try {
    const { rowCount } = await pool.query("DELETE FROM products WHERE id=$1", [req.params.id]);
    if (!rowCount) return res.status(404).json({ error: "Car not found" });
    res.status(204).end();
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Could not delete car" });
  }
});

function normalizeCar(body = {}) {
  const make = String(body.make || "").trim();
  const model = String(body.model || "").trim();
  const company = String(body.company || "").trim();
  const year = Number(body.year);
  const price = Number(body.price);
  const image = String(body.image || "").trim();
  if (!make || !model || !company || !image || !Number.isInteger(year) || year < 1886 || year > new Date().getFullYear() + 2 || !Number.isFinite(price) || price <= 0) {
    return { error: "Make, model, valid year, company, positive price and image URL are required" };
  }
  const gallery = Array.isArray(body.gallery) ? body.gallery.map(String).map((v) => v.trim()).filter(Boolean).slice(0, 12) : [];
  const specs = body.specs && typeof body.specs === "object" && !Array.isArray(body.specs) ? body.specs : {};
  return { name: `${year} ${make} ${model}`, make, model, year, company, price, currency: String(body.currency || "NGN").toUpperCase().slice(0, 3), image, gallery, description: String(body.description || "").trim(), specs };
}

function slugify(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 170) || "car";
}

module.exports = router;
