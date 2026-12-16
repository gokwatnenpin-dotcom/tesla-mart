import { Link, useLocation } from "react-router-dom";
import { Icons } from "./Icons";

export default function Navbar() {
  const location = useLocation();
  return <header style={s.header}><nav style={s.nav} className="container"><Link to="/" style={s.logo}><Icons.Car size={24} /><span>MotorMarket</span></Link><div style={s.links}><Link to="/shop" style={location.pathname === "/shop" ? s.active : undefined}>Browse cars</Link><Link to="/api/admin" style={s.admin}>Dealer sign in</Link></div></nav></header>;
}
const s = { header: { position: "sticky", top: 0, zIndex: 200, background: "rgba(10,10,10,.94)", backdropFilter: "blur(12px)", borderBottom: "1px solid #252525" }, nav: { display: "flex", minHeight: 68, alignItems: "center", justifyContent: "space-between" }, logo: { display: "flex", alignItems: "center", gap: 10, fontWeight: 800, fontSize: 19 }, links: { display: "flex", alignItems: "center", gap: 24, color: "#ccc", fontSize: 14 }, active: { color: "white" }, admin: { border: "1px solid #444", borderRadius: 7, padding: "8px 12px" } };
