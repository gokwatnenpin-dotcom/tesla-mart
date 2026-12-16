import { Link } from "react-router-dom";

export default function Footer() {
  return <footer style={s.footer}><div className="container" style={s.inner}><Link to="/" style={s.logo}>MotorMarket</Link><p>Browse car listings and contact sellers directly on WhatsApp.</p><span>© {new Date().getFullYear()} MotorMarket</span></div></footer>;
}
const s = { footer: { marginTop: "auto", borderTop: "1px solid #252525", padding: "28px 0", background: "#090909" }, inner: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, flexWrap: "wrap", color: "#858585", fontSize: 13 }, logo: { fontSize: 15, fontWeight: 800, color: "#eee" } };
