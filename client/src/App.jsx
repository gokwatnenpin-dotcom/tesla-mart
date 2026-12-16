import { Routes, Route, Navigate, Link, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import ProductDetail from "./pages/ProductDetail";
import Admin from "./pages/Admin";

export default function App() {
  const isAdminRoute = useLocation().pathname.startsWith("/api/admin");
  return <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh", background: "#0a0a0a" }}>{!isAdminRoute && <Navbar />}<main style={{ flex: 1 }}><Routes><Route path="/" element={<Home />} /><Route path="/shop" element={<Shop />} /><Route path="/cars/:slug" element={<ProductDetail />} /><Route path="/api/admin" element={<Admin />} /><Route path="/api/admin/*" element={<Navigate to="/api/admin" replace />} /><Route path="/admin" element={<Navigate to="/api/admin" replace />} /><Route path="*" element={<div style={{ padding: "6rem 1.5rem", textAlign: "center" }}><h1>404</h1><Link to="/">Go home</Link></div>} /></Routes></main>{!isAdminRoute && <Footer />}</div>;
}
