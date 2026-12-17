import { Link } from "react-router-dom";

export function carPrice(car) {
  return `${car.currency || "NGN"} ${Number(car.price).toLocaleString()}`;
}

export function whatsappLink(car) {
  const phone = String(car.whatsapp_number || "").replace(/\D/g, "");
  const message = `Hi, I would like to make an enquiry about the ${car.year} ${car.make} ${car.model}. Is it still available?`;
  return phone ? `https://wa.me/${phone}?text=${encodeURIComponent(message)}` : "";
}

export default function ProductCard({ product: car }) {
  const contact = whatsappLink(car);
  return <article style={s.card}><Link to={`/cars/${car.slug}`} style={s.photo}><img src={car.image} alt={`${car.year} ${car.make} ${car.model}`} loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover", position: "absolute", inset: 0 }} /><span>{car.year}</span></Link><div style={s.body}><p style={s.company}>{car.company}</p><Link to={`/cars/${car.slug}`}><h2 style={s.title}>{car.year} {car.make} {car.model}</h2></Link><div style={s.meta}>{Object.entries(car.specs || {}).slice(0, 2).map(([key, value]) => <span key={key}>{key}: {String(value)}</span>)}</div><div style={s.bottom}><strong>{carPrice(car)}</strong>{contact ? <a href={contact} target="_blank" rel="noreferrer" style={s.button}>Enquire on WhatsApp</a> : <span style={s.missing}>Seller contact unavailable</span>}</div></div></article>;
}

const s = { card: { overflow: "hidden", border: "1px solid #252525", borderRadius: 14, background: "#111" }, photo: { display: "block", height: 230, position: "relative", background: "#1b1b1b" }, body: { padding: 18 }, company: { color: "#929292", fontSize: 13 }, title: { fontSize: 20, margin: "4px 0 12px" }, meta: { display: "flex", gap: 12, flexWrap: "wrap", minHeight: 24, color: "#aaa", fontSize: 12 }, bottom: { display: "flex", justifyContent: "space-between", gap: 10, alignItems: "center", flexWrap: "wrap", marginTop: 16 }, button: { borderRadius: 7, padding: "9px 12px", background: "#e7f5eb", color: "#13351c", fontSize: 13, fontWeight: 700 }, missing: { color: "#858585", fontSize: 12 } };
