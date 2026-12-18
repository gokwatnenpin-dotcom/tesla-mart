import { Link } from "react-router-dom";

export default function Navbar() {
  return <header style={s.header}><nav style={s.nav} className="container"><Link to="/" style={s.logo}><img src="/tesla-mark.svg" alt="" style={{ width: 24, height: 24 }} /><span>Tesla Mart</span></Link><div style={s.links}><Link to="/shop">Browse cars</Link></div></nav></header>;
}
const s = { header: { position: "sticky", top: 0, zIndex: 200, background: "rgba(10,10,10,.94)", backdropFilter: "blur(12px)", borderBottom: "1px solid #252525" }, nav: { display: "flex", minHeight: 68, alignItems: "center", justifyContent: "space-between" }, logo: { display: "flex", alignItems: "center", gap: 10, fontWeight: 800, fontSize: 19 }, links: { display: "flex", alignItems: "center", gap: 24, color: "#ccc", fontSize: 14 }, active: { color: "white" }, admin: { border: "1px solid #444", borderRadius: 7, padding: "8px 12px" } };
