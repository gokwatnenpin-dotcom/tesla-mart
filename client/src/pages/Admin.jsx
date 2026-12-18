import { useEffect, useState } from "react";
import { adminAPI } from "../services/api";
import { useAuth } from "../context/AuthContext";

const emptyCar = { make: "", model: "", year: new Date().getFullYear(), company: "", price: "", currency: "USD", image: "", galleryText: "", description: "", specsText: "" };

export default function Admin() {
  const { user, loading: authLoading, logout } = useAuth();
  const [cars, setCars] = useState([]);
  const [form, setForm] = useState(emptyCar);
  const [editing, setEditing] = useState(null);
  const [credentials, setCredentials] = useState({ email: "", password: "" });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [uploading, setUploading] = useState(false);

  async function uploadImages(files, asMainImage = false) {
    if (!files.length) return;
    setUploading(true); setError(""); setNotice("");
    try {
      const { data: sig } = await adminAPI.cloudinarySignature();
      const urls = await Promise.all(files.map(async (file) => {
        const body = new FormData();
        body.append("file", file); body.append("api_key", sig.apiKey); body.append("timestamp", sig.timestamp);
        body.append("folder", sig.folder); body.append("signature", sig.signature);
        const response = await fetch(`https://api.cloudinary.com/v1_1/${sig.cloudName}/image/upload`, { method: "POST", body });
        const result = await response.json();
        if (!response.ok) throw new Error(result.error?.message || "Cloudinary upload failed");
        return result.secure_url;
      }));
      if (asMainImage) setForm((current) => ({ ...current, image: urls[0] }));
      else setForm((current) => ({ ...current, galleryText: [current.galleryText, ...urls].filter(Boolean).join(", ") }));
      setNotice(`${urls.length} image${urls.length === 1 ? "" : "s"} uploaded.`);
    } catch (err) { setError(err.response?.data?.error || err.message || "Image upload failed"); }
    finally { setUploading(false); }
  }

  async function loadCars() {
    const { data } = await adminAPI.cars();
    setCars(data.cars);
  }
  useEffect(() => { if (user?.role === "admin") loadCars().catch((err) => setError(err.response?.data?.error || "Could not load inventory")); }, [user]);

  async function submitLogin(event) {
    event.preventDefault(); setBusy(true); setError("");
    try { const { data } = await adminAPI.login(credentials); localStorage.setItem("tm_token", data.token); window.location.reload(); }
    catch (err) { setError(err.response?.data?.error || "Sign in failed"); }
    finally { setBusy(false); }
  }

  function editCar(car) {
    setEditing(car.id);
    setForm({ make: car.make, model: car.model, year: car.year, company: car.company, price: car.price, currency: "USD", image: car.image, galleryText: (car.gallery || []).join(", "), description: car.description || "", specsText: JSON.stringify(car.specs || {}, null, 2) });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  async function saveCar(event) {
    event.preventDefault(); setBusy(true); setError(""); setNotice("");
    let specs;
    try { specs = form.specsText.trim() ? JSON.parse(form.specsText) : {}; if (!specs || Array.isArray(specs) || typeof specs !== "object") throw new Error(); }
    catch { setError("Specs must be a valid JSON object."); setBusy(false); return; }
    const payload = { ...form, specs, gallery: form.galleryText.split(",").map((url) => url.trim()).filter(Boolean) };
    try { if (editing) await adminAPI.updateCar(editing, payload); else await adminAPI.createCar(payload); await loadCars(); setForm(emptyCar); setEditing(null); setNotice(editing ? "Listing updated." : "Car listed successfully."); }
    catch (err) { setError(err.response?.data?.error || "Could not save listing"); }
    finally { setBusy(false); }
  }
  async function removeCar(car) {
    if (!window.confirm(`Remove ${car.name} from the listings?`)) return;
    try { await adminAPI.deleteCar(car.id); setCars((current) => current.filter((item) => item.id !== car.id)); setNotice("Listing removed."); }
    catch (err) { setError(err.response?.data?.error || "Could not remove listing"); }
  }
  const field = (name, label, type = "text", required = true) => <label style={s.label}>{label}<input style={s.input} type={type} required={required} value={form[name]} onChange={(e) => setForm({ ...form, [name]: e.target.value })} /></label>;

  if (authLoading) return <main style={s.page}>Loading admin…</main>;
  if (user?.role !== "admin") return <main style={s.loginPage}><form onSubmit={submitLogin} style={s.loginCard}><p style={s.kicker}>DEALER PORTAL</p><h1 style={s.heading}>Sign in to manage cars</h1><p style={s.muted}>Use the admin email and password configured on the server.</p>{error && <p style={s.error}>{error}</p>}<label style={s.label}>Email<input autoComplete="username" type="email" required style={s.input} value={credentials.email} onChange={(e) => setCredentials({ ...credentials, email: e.target.value })} /></label><label style={s.label}>Password<input autoComplete="current-password" type="password" required style={s.input} value={credentials.password} onChange={(e) => setCredentials({ ...credentials, password: e.target.value })} /></label><button style={s.primary} disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button></form></main>;

  return <main style={s.page}><div style={s.top}><div><p style={s.kicker}>DEALER PORTAL</p><h1 style={s.heading}>Car inventory</h1><p style={s.muted}>Add and manage the vehicles shown to buyers.</p></div><button style={s.secondary} onClick={() => { logout(); setCars([]); }}>Sign out</button></div>
    <section style={s.panel}><h2 style={s.subhead}>{editing ? "Edit listing" : "Add a car"}</h2><form onSubmit={saveCar} style={s.formGrid}>{field("make", "Make / manufacturer")}{field("model", "Model")}{field("year", "Year", "number")}{field("company", "Selling company")}{field("price", "Price", "number")}<p style={s.label}>Listing currency <strong>USD</strong></p><div style={{ gridColumn: "1 / -1" }}><label style={s.label}>Main car photo (upload from your device)<input style={s.input} type="file" accept="image/*" required={!form.image} disabled={uploading} onChange={(e) => uploadImages(Array.from(e.target.files || []), true)} /></label>{form.image && <img src={form.image} alt="Main car preview" style={{ width: 180, height: 110, objectFit: "cover", borderRadius: 8, marginTop: 10 }} />}</div><div style={{ gridColumn: "1 / -1" }}><label style={s.label}>Additional photos (select from your device)<input style={s.input} type="file" accept="image/*" multiple disabled={uploading} onChange={(e) => uploadImages(Array.from(e.target.files || []))} /></label><textarea rows="2" readOnly aria-label="Uploaded gallery image URLs" style={s.input} value={form.galleryText} placeholder="Uploaded photo links will appear here" /></div><label style={{ ...s.label, gridColumn: "1 / -1" }}>Description<textarea rows="3" style={s.input} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></label><label style={{ ...s.label, gridColumn: "1 / -1" }}>Specifications (JSON object)<textarea rows="4" style={s.input} placeholder={'{"Mileage": "32,000 km", "Transmission": "Automatic"}'} value={form.specsText} onChange={(e) => setForm({ ...form, specsText: e.target.value })} /></label><div style={{ gridColumn: "1 / -1", display: "flex", gap: 10 }}><button style={s.primary} disabled={busy || uploading}>{uploading ? "Uploading images…" : busy ? "Saving…" : editing ? "Save changes" : "Publish car"}</button>{editing && <button type="button" style={s.secondary} onClick={() => { setEditing(null); setForm(emptyCar); }}>Cancel</button>}</div></form>{error && <p style={s.error}>{error}</p>}{notice && <p style={s.notice}>{notice}</p>}</section>
    <section style={{ ...s.panel, marginTop: 22 }}><div style={s.inventoryHead}><h2 style={s.subhead}>Published cars</h2><span style={s.muted}>{cars.length} listing{cars.length === 1 ? "" : "s"}</span></div>{cars.length ? <div style={s.list}>{cars.map((car) => <article key={car.id} style={s.row}><img src={car.image} alt="" style={s.thumb} /><div style={{ flex: 1 }}><strong>{car.year} {car.make} {car.model}</strong><p style={s.muted}>{car.company} · {car.currency} {Number(car.price).toLocaleString()}</p></div><button style={s.secondary} onClick={() => editCar(car)}>Edit</button><button style={s.danger} onClick={() => removeCar(car)}>Remove</button></article>)}</div> : <p style={s.muted}>No cars listed yet. Add your first real vehicle above.</p>}</section>
  </main>;
}

const s = { page: { width: "min(1080px, 100% - 32px)", margin: "46px auto 80px", color: "#f5f5f5" }, loginPage: { minHeight: "75vh", display: "grid", placeItems: "center", padding: 20 }, loginCard: { width: "min(430px, 100%)", background: "#111", border: "1px solid #292929", borderRadius: 18, padding: 30, display: "grid", gap: 16 }, top: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 26 }, kicker: { color: "#a3a3a3", fontSize: 12, letterSpacing: ".18em", fontWeight: 700, marginBottom: 8 }, heading: { fontSize: "clamp(28px, 5vw, 42px)", marginBottom: 8 }, muted: { color: "#888", fontSize: 14 }, panel: { background: "#111", border: "1px solid #292929", borderRadius: 16, padding: 24 }, subhead: { fontSize: 20, marginBottom: 18 }, formGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 15 }, label: { display: "grid", gap: 7, color: "#bbb", fontSize: 13 }, input: { width: "100%", border: "1px solid #353535", background: "#090909", borderRadius: 8, padding: "11px 12px", color: "white", outlineColor: "#f5f5f5" }, primary: { border: 0, borderRadius: 8, background: "#f5f5f5", color: "#090909", padding: "12px 18px", fontWeight: 700, cursor: "pointer" }, secondary: { border: "1px solid #444", borderRadius: 8, color: "#eee", padding: "9px 13px", cursor: "pointer" }, danger: { border: "1px solid #573333", borderRadius: 8, color: "#ff9a9a", padding: "9px 13px", cursor: "pointer" }, error: { color: "#ff8e8e", fontSize: 14, marginTop: 14 }, notice: { color: "#9be3b0", fontSize: 14, marginTop: 14 }, inventoryHead: { display: "flex", justifyContent: "space-between", alignItems: "center" }, list: { display: "grid", gap: 10 }, row: { display: "flex", gap: 14, alignItems: "center", borderTop: "1px solid #292929", paddingTop: 12 }, thumb: { width: 76, height: 55, objectFit: "cover", borderRadius: 6 } };
