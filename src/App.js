import { useState, useEffect } from "react";
import React from "react";

const PRODUCTS = [
  { id: 1, name: "Oversized Linen Blazer", price: 89.99, originalPrice: 149.99, category: "Outerwear", sizes: ["XS","S","M","L","XL"], colors: ["Ivory","Camel","Slate"], rating: 4.8, reviews: 124, badge: "BESTSELLER", img: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80" },
  { id: 2, name: "Silk Slip Midi Dress", price: 67.99, originalPrice: 110.00, category: "Dresses", sizes: ["XS","S","M","L"], colors: ["Champagne","Black","Dusty Rose"], rating: 4.9, reviews: 89, badge: "NEW", img: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=600&q=80" },
  { id: 3, name: "Wide-Leg Tailored Trousers", price: 54.99, originalPrice: 85.00, category: "Bottoms", sizes: ["XS","S","M","L","XL","XXL"], colors: ["Charcoal","Cream","Navy"], rating: 4.7, reviews: 201, badge: "SALE", img: "https://images.unsplash.com/photo-1594938298603-c8148c4b4873?w=600&q=80" },
  { id: 4, name: "Cotton Ribbed Crop Top", price: 24.99, originalPrice: 38.00, category: "Tops", sizes: ["XS","S","M","L"], colors: ["White","Black","Sage","Terracotta"], rating: 4.6, reviews: 342, badge: null, img: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=600&q=80" },
  { id: 5, name: "Structured Leather Tote", price: 119.99, originalPrice: 180.00, category: "Bags", sizes: ["One Size"], colors: ["Tan","Black","Burgundy"], rating: 4.9, reviews: 67, badge: "LIMITED", img: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80" },
  { id: 6, name: "Knit Cardigan Set", price: 72.99, originalPrice: 115.00, category: "Knitwear", sizes: ["S","M","L","XL"], colors: ["Oat","Mocha","Forest"], rating: 4.8, reviews: 156, badge: "NEW", img: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&q=80" },
];

const CATEGORIES = ["All", "Outerwear", "Dresses", "Bottoms", "Tops", "Bags", "Knitwear"];
const BADGE_COLORS = { "BESTSELLER": "#c8a96e", "NEW": "#7eb89a", "SALE": "#e07070", "LIMITED": "#9b7ec8" };
const MEME_TEMPLATES = ["Drake Pointing", "Distracted Boyfriend", "This Is Fine", "NPC Meme"];

function StarRating({ rating }) {
  return (
    <span style={{ color: "#c8a96e", fontSize: 13 }}>
      {"★".repeat(Math.floor(rating))}{"☆".repeat(5 - Math.floor(rating))}
      <span style={{ color: "#999", marginLeft: 5, fontSize: 11 }}>{rating}</span>
    </span>
  );
}

function Toast({ msg, onDone }) {
  useEffect(() => { const t = setTimeout(onDone, 2000); return () => clearTimeout(t); }, []);
  return (
    <div style={{
      position: "fixed", bottom: 32, left: "50%", transform: "translateX(-50%)",
      background: "#1a1a1a", color: "#f5f0e8", padding: "14px 28px",
      borderRadius: 12, fontSize: 14, zIndex: 9999,
      boxShadow: "0 8px 32px rgba(0,0,0,0.25)",
    }}>{msg}</div>
  );
}

function ProductCard({ product, onAddToCart, onView }) {
  const [hovered, setHovered] = useState(false);
  const discount = Math.round((1 - product.price / product.originalPrice) * 100);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "#fff", borderRadius: 4, overflow: "hidden", cursor: "pointer",
        transition: "transform 0.3s ease, box-shadow 0.3s ease",
        transform: hovered ? "translateY(-6px)" : "none",
        boxShadow: hovered ? "0 20px 60px rgba(0,0,0,0.12)" : "0 2px 12px rgba(0,0,0,0.05)",
        position: "relative",
      }}
    >
      <div style={{ position: "relative", overflow: "hidden", aspectRatio: "3/4" }}>
        <img src={product.img} alt={product.name} onClick={() => onView(product)}
          style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.5s ease", transform: hovered ? "scale(1.06)" : "scale(1)" }} />
        {product.badge && (
          <div style={{ position: "absolute", top: 14, left: 14, background: BADGE_COLORS[product.badge], color: "#fff", fontSize: 10, fontWeight: 700, letterSpacing: 2, padding: "4px 10px", borderRadius: 2 }}>{product.badge}</div>
        )}
        <div style={{ position: "absolute", top: 14, right: 14, background: "#e07070", color: "#fff", fontSize: 10, fontWeight: 700, padding: "4px 8px", borderRadius: 2 }}>-{discount}%</div>
        <div style={{
          position: "absolute", bottom: 0, left: 0, right: 0, background: "rgba(26,26,26,0.9)",
          color: "#f5f0e8", textAlign: "center", padding: "14px", fontSize: 12, letterSpacing: 3, fontWeight: 600,
          transform: hovered ? "translateY(0)" : "translateY(100%)", transition: "transform 0.3s ease",
        }} onClick={() => onAddToCart(product)}>+ ADD TO BAG</div>
      </div>
      <div style={{ padding: "16px 18px 18px" }} onClick={() => onView(product)}>
        <div style={{ fontSize: 10, color: "#aaa", letterSpacing: 2, textTransform: "uppercase", marginBottom: 5 }}>{product.category}</div>
        <div style={{ fontSize: 15, color: "#1a1a1a", fontWeight: 600, marginBottom: 6 }}>{product.name}</div>
        <StarRating rating={product.rating} />
        <div style={{ fontSize: 11, color: "#bbb", marginBottom: 8 }}>{product.reviews} reviews</div>
        <div style={{ display: "flex", gap: 10, alignItems: "baseline" }}>
          <span style={{ fontSize: 16, fontWeight: 700, color: "#1a1a1a" }}>${product.price}</span>
          <span style={{ fontSize: 13, color: "#bbb", textDecoration: "line-through" }}>${product.originalPrice}</span>
        </div>
      </div>
    </div>
  );
}

function Cart({ cart, onClose, onUpdateQty, onRemove, onCheckout }) {
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 1000 }}>
      <div onClick={onClose} style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.4)" }} />
      <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: 420, background: "#faf9f6", display: "flex", flexDirection: "column" }}>
        <div style={{ padding: "28px 28px 20px", borderBottom: "1px solid #eee", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ fontSize: 22, color: "#1a1a1a" }}>Your Bag ({cart.reduce((s,i) => s+i.qty, 0)})</div>
          <button onClick={onClose} style={{ background: "none", border: "none", fontSize: 22, cursor: "pointer", color: "#999" }}>x</button>
        </div>
        <div style={{ flex: 1, overflowY: "auto", padding: "20px 28px" }}>
          {cart.length === 0 ? (
            <div style={{ textAlign: "center", color: "#bbb", marginTop: 60, fontSize: 18 }}>Your bag is empty</div>
          ) : cart.map(item => (
            <div key={item.cartId} style={{ display: "flex", gap: 16, marginBottom: 24, paddingBottom: 24, borderBottom: "1px solid #eee" }}>
              <img src={item.img} alt={item.name} style={{ width: 80, height: 100, objectFit: "cover", borderRadius: 3 }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 15, color: "#1a1a1a", fontWeight: 600, marginBottom: 4 }}>{item.name}</div>
                <div style={{ fontSize: 11, color: "#aaa", marginBottom: 2 }}>Size: {item.size} - {item.color}</div>
                <div style={{ fontSize: 14, color: "#1a1a1a", fontWeight: 700, marginBottom: 10 }}>${item.price}</div>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ display: "flex", alignItems: "center", border: "1px solid #ddd", borderRadius: 3 }}>
                    <button onClick={() => onUpdateQty(item.cartId, item.qty - 1)} style={{ background: "none", border: "none", padding: "4px 10px", cursor: "pointer", fontSize: 16 }}>-</button>
                    <span style={{ padding: "4px 8px", fontSize: 13 }}>{item.qty}</span>
                    <button onClick={() => onUpdateQty(item.cartId, item.qty + 1)} style={{ background: "none", border: "none", padding: "4px 10px", cursor: "pointer", fontSize: 16 }}>+</button>
                  </div>
                  <button onClick={() => onRemove(item.cartId)} style={{ background: "none", border: "none", fontSize: 11, color: "#bbb", cursor: "pointer", textDecoration: "underline" }}>Remove</button>
                </div>
              </div>
            </div>
          ))}
        </div>
        {cart.length > 0 && (
          <div style={{ padding: "20px 28px 32px", borderTop: "1px solid #eee" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
              <span style={{ color: "#888", fontSize: 13 }}>Subtotal</span>
              <span style={{ fontSize: 13 }}>${total.toFixed(2)}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20, paddingTop: 12, borderTop: "1px solid #eee" }}>
              <span style={{ fontWeight: 700, fontSize: 16 }}>Total</span>
              <span style={{ fontWeight: 700, fontSize: 16 }}>${total.toFixed(2)}</span>
            </div>
            <button onClick={onCheckout} style={{ width: "100%", background: "#1a1a1a", color: "#f5f0e8", border: "none", padding: "16px", fontSize: 15, letterSpacing: 3, cursor: "pointer", borderRadius: 3 }}>
              PROCEED TO CHECKOUT
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function ProductModal({ product, onClose, onAddToCart }) {
  const [size, setSize] = useState(product.sizes[1] || product.sizes[0]);
  const [color, setColor] = useState(product.colors[0]);
  const [added, setAdded] = useState(false);
  const handleAdd = () => { onAddToCart(product, size, color); setAdded(true); setTimeout(() => setAdded(false), 2000); };
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div onClick={onClose} style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.5)" }} />
      <div style={{ position: "relative", background: "#faf9f6", borderRadius: 6, width: "min(880px, 95vw)", maxHeight: "90vh", overflow: "auto", display: "flex", flexWrap: "wrap" }}>
        <button onClick={onClose} style={{ position: "absolute", top: 16, right: 16, background: "none", border: "none", fontSize: 24, cursor: "pointer", color: "#999", zIndex: 1 }}>x</button>
        <img src={product.img} alt={product.name} style={{ width: "min(400px, 100%)", objectFit: "cover", borderRadius: "6px 0 0 6px" }} />
        <div style={{ flex: 1, minWidth: 280, padding: "40px 36px" }}>
          <div style={{ fontSize: 10, color: "#aaa", letterSpacing: 3, textTransform: "uppercase", marginBottom: 10 }}>{product.category}</div>
          <h2 style={{ fontSize: 28, color: "#1a1a1a", marginBottom: 12 }}>{product.name}</h2>
          <StarRating rating={product.rating} />
          <div style={{ fontSize: 11, color: "#bbb", marginBottom: 16 }}>{product.reviews} reviews</div>
          <div style={{ display: "flex", gap: 12, alignItems: "baseline", marginBottom: 28 }}>
            <span style={{ fontSize: 24, fontWeight: 700 }}>${product.price}</span>
            <span style={{ fontSize: 16, color: "#bbb", textDecoration: "line-through" }}>${product.originalPrice}</span>
          </div>
          <div style={{ marginBottom: 20 }}>
            <div style={{ fontSize: 11, letterSpacing: 2, color: "#888", textTransform: "uppercase", marginBottom: 10 }}>Color: {color}</div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {product.colors.map(c => (
                <button key={c} onClick={() => setColor(c)} style={{ padding: "7px 16px", border: color === c ? "2px solid #1a1a1a" : "1px solid #ddd", background: "none", cursor: "pointer", fontSize: 12, borderRadius: 3 }}>{c}</button>
              ))}
            </div>
          </div>
          <div style={{ marginBottom: 28 }}>
            <div style={{ fontSize: 11, letterSpacing: 2, color: "#888", textTransform: "uppercase", marginBottom: 10 }}>Size</div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {product.sizes.map(s => (
                <button key={s} onClick={() => setSize(s)} style={{ width: 44, height: 44, border: size === s ? "2px solid #1a1a1a" : "1px solid #ddd", background: size === s ? "#1a1a1a" : "none", color: size === s ? "#f5f0e8" : "#888", cursor: "pointer", fontSize: 12, borderRadius: 3 }}>{s}</button>
              ))}
            </div>
          </div>
          <button onClick={handleAdd} style={{ width: "100%", background: added ? "#7eb89a" : "#1a1a1a", color: "#f5f0e8", border: "none", padding: "16px", fontSize: 16, letterSpacing: 3, cursor: "pointer", borderRadius: 3, transition: "background 0.3s" }}>
            {added ? "ADDED TO BAG" : "ADD TO BAG"}
          </button>
        </div>
      </div>
    </div>
  );
}

function Checkout({ cart, onClose, onSuccess }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ name:"", email:"", address:"", city:"", zip:"", country:"", card:"", expiry:"", cvv:"" });
  const total = cart.reduce((s,i) => s + i.price * i.qty, 0);
  const update = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const inputStyle = { width: "100%", padding: "11px 14px", border: "1px solid #ddd", borderRadius: 3, fontSize: 13, background: "#fff", outline: "none", boxSizing: "border-box" };
  const labelStyle = { fontSize: 10, letterSpacing: 2, color: "#888", textTransform: "uppercase", display: "block", marginBottom: 6 };
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 1000, background: "#faf9f6", overflowY: "auto" }}>
      <div style={{ maxWidth: 1000, margin: "0 auto", padding: "40px 24px", display: "flex", gap: 48, flexWrap: "wrap" }}>
        <div style={{ flex: 1, minWidth: 300 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 36 }}>
            <button onClick={onClose} style={{ background: "none", border: "none", fontSize: 13, color: "#888", cursor: "pointer" }}>Back</button>
            <div style={{ fontSize: 26, color: "#1a1a1a" }}>Checkout</div>
          </div>
          {step === 1 && (
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div><label style={labelStyle}>Full Name</label><input style={inputStyle} value={form.name} onChange={e => update("name", e.target.value)} placeholder="Jane Smith" /></div>
              <div><label style={labelStyle}>Email</label><input style={inputStyle} value={form.email} onChange={e => update("email", e.target.value)} placeholder="jane@example.com" /></div>
              <div><label style={labelStyle}>Address</label><input style={inputStyle} value={form.address} onChange={e => update("address", e.target.value)} placeholder="123 Main St" /></div>
              <div style={{ display: "flex", gap: 12 }}>
                <div style={{ flex: 1 }}><label style={labelStyle}>City</label><input style={inputStyle} value={form.city} onChange={e => update("city", e.target.value)} placeholder="New York" /></div>
                <div style={{ width: 100 }}><label style={labelStyle}>ZIP</label><input style={inputStyle} value={form.zip} onChange={e => update("zip", e.target.value)} placeholder="10001" /></div>
              </div>
              <button onClick={() => setStep(2)} disabled={!form.name || !form.email} style={{ background: "#1a1a1a", color: "#f5f0e8", border: "none", padding: "16px", fontSize: 15, letterSpacing: 3, cursor: "pointer", borderRadius: 3, opacity: (!form.name || !form.email) ? 0.4 : 1 }}>CONTINUE TO PAYMENT</button>
            </div>
          )}
          {step === 2 && (
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div><label style={labelStyle}>Card Number</label><input style={inputStyle} value={form.card} onChange={e => update("card", e.target.value)} placeholder="4242 4242 4242 4242" /></div>
              <div style={{ display: "flex", gap: 12 }}>
                <div style={{ flex: 1 }}><label style={labelStyle}>Expiry</label><input style={inputStyle} value={form.expiry} onChange={e => update("expiry", e.target.value)} placeholder="MM/YY" /></div>
                <div style={{ width: 100 }}><label style={labelStyle}>CVV</label><input style={inputStyle} value={form.cvv} onChange={e => update("cvv", e.target.value)} placeholder="123" /></div>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <button onClick={() => setStep(1)} style={{ flex: 1, background: "none", border: "1px solid #ddd", padding: "14px", cursor: "pointer", borderRadius: 3 }}>Back</button>
                <button onClick={() => setStep(3)} disabled={!form.card} style={{ flex: 2, background: "#1a1a1a", color: "#f5f0e8", border: "none", padding: "14px", fontSize: 15, letterSpacing: 3, cursor: "pointer", borderRadius: 3, opacity: !form.card ? 0.4 : 1 }}>REVIEW ORDER</button>
              </div>
            </div>
          )}
          {step === 3 && (
            <div>
              <div style={{ background: "#fff", border: "1px solid #eee", borderRadius: 4, padding: 20, marginBottom: 20 }}>
                <div style={{ fontSize: 12, color: "#888", marginBottom: 14 }}>Shipping to</div>
                <div style={{ fontSize: 14, color: "#1a1a1a", lineHeight: 1.8 }}>{form.name}<br/>{form.address}, {form.city}<br/>{form.country}</div>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <button onClick={() => setStep(2)} style={{ flex: 1, background: "none", border: "1px solid #ddd", padding: "14px", cursor: "pointer", borderRadius: 3 }}>Back</button>
                <button onClick={onSuccess} style={{ flex: 2, background: "#c8a96e", color: "#fff", border: "none", padding: "14px", fontSize: 15, letterSpacing: 3, cursor: "pointer", borderRadius: 3 }}>PLACE ORDER - ${total.toFixed(2)}</button>
              </div>
            </div>
          )}
        </div>
        <div style={{ width: 300 }}>
          <div style={{ fontSize: 18, marginBottom: 20 }}>Order Summary</div>
          {cart.map(item => (
            <div key={item.cartId} style={{ display: "flex", gap: 12, marginBottom: 16 }}>
              <img src={item.img} style={{ width: 56, height: 70, objectFit: "cover", borderRadius: 3 }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, color: "#1a1a1a", marginBottom: 2 }}>{item.name}</div>
                <div style={{ fontSize: 11, color: "#aaa" }}>{item.size} - {item.color}</div>
              </div>
              <div style={{ fontSize: 13, fontWeight: 600 }}>${(item.price * item.qty).toFixed(2)}</div>
            </div>
          ))}
          <div style={{ borderTop: "1px solid #eee", paddingTop: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 16, fontWeight: 700 }}>
              <span>Total</span><span>${total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function FashionStore() {
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [viewProduct, setViewProduct] = useState(null);
  const [toast, setToast] = useState(null);
  const [orderDone, setOrderDone] = useState(false);

  const filtered = category === "All" ? PRODUCTS : PRODUCTS.filter(p => p.category === category);

  const addToCart = (product, size, color) => {
    const sz = size || product.sizes[1] || product.sizes[0];
    const cl = color || product.colors[0];
    setCart(c => [...c, { ...product, size: sz, color: cl, qty: 1, cartId: Date.now() + Math.random() }]);
    setToast(product.name + " added to bag");
    if (viewProduct) setViewProduct(null);
  };

  const updateQty = (cartId, qty) => { if (qty < 1) return removeItem(cartId); setCart(c => c.map(i => i.cartId === cartId ? { ...i, qty } : i)); };
  const removeItem = (cartId) => setCart(c => c.filter(i => i.cartId !== cartId));
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  if (orderDone) return (
    <div style={{ minHeight: "100vh", background: "#faf9f6", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: 40 }}>
      <div style={{ fontSize: 64, marginBottom: 24 }}>✓</div>
      <h1 style={{ fontSize: 42, color: "#1a1a1a", marginBottom: 16 }}>Order Placed!</h1>
      <p style={{ fontSize: 18, color: "#888", marginBottom: 40 }}>Thank you! You will receive a confirmation email shortly.</p>
      <button onClick={() => { setOrderDone(false); setCart([]); }} style={{ background: "#1a1a1a", color: "#f5f0e8", border: "none", padding: "16px 40px", fontSize: 14, letterSpacing: 3, cursor: "pointer", borderRadius: 3 }}>CONTINUE SHOPPING</button>
    </div>
  );

  return (
    <div style={{ fontFamily: "Georgia, serif", background: "#faf9f6", minHeight: "100vh" }}>
      <div style={{ background: "#1a1a1a", color: "#c8a96e", textAlign: "center", padding: "10px", fontSize: 11, letterSpacing: 3 }}>
        FREE WORLDWIDE SHIPPING ON ALL ORDERS
      </div>
      <nav style={{ background: "#faf9f6", borderBottom: "1px solid #e8e3d8", padding: "0 48px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 72, position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ display: "flex", gap: 32 }}>
          {["New In","Women","Men","Sale"].map(n => (
            <button key={n} style={{ background: "none", border: "none", fontSize: 12, letterSpacing: 2, color: "#666", cursor: "pointer", textTransform: "uppercase" }}>{n}</button>
          ))}
        </div>
        <div style={{ fontSize: 30, letterSpacing: 8, color: "#1a1a1a" }}>MAISON</div>
        <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
          <button onClick={() => setShowCart(true)} style={{ background: "none", border: "none", cursor: "pointer", position: "relative", fontSize: 18 }}>
            Bag
            {cartCount > 0 && <span style={{ position: "absolute", top: -6, right: -8, background: "#c8a96e", color: "#fff", borderRadius: "50%", width: 18, height: 18, fontSize: 10, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700 }}>{cartCount}</span>}
          </button>
        </div>
      </nav>

      <div style={{ position: "relative", height: 480, overflow: "hidden", display: "flex", alignItems: "center" }}>
        <img src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1600&q=80" alt="hero" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, rgba(26,26,26,0.65) 0%, transparent 100%)" }} />
        <div style={{ position: "relative", padding: "0 72px", color: "#f5f0e8" }}>
          <div style={{ fontSize: 11, letterSpacing: 5, textTransform: "uppercase", marginBottom: 16, color: "#c8a96e" }}>New Collection</div>
          <h1 style={{ fontSize: 72, fontWeight: 300, lineHeight: 1.1, marginBottom: 24 }}>Effortless<br />Elegance</h1>
          <p style={{ fontSize: 14, color: "rgba(245,240,232,0.75)", marginBottom: 32, maxWidth: 340, lineHeight: 1.7 }}>Timeless pieces for the modern wardrobe.</p>
          <button onClick={() => document.getElementById("products").scrollIntoView({ behavior: "smooth" })} style={{ background: "#c8a96e", color: "#fff", border: "none", padding: "14px 36px", fontSize: 11, letterSpacing: 4, fontWeight: 600, cursor: "pointer", borderRadius: 2 }}>SHOP NOW</button>
        </div>
      </div>

      <div id="products" style={{ maxWidth: 1280, margin: "0 auto", padding: "56px 24px" }}>
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <div style={{ fontSize: 36, color: "#1a1a1a", marginBottom: 24 }}>Our Collection</div>
          <div style={{ display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap" }}>
            {CATEGORIES.map(c => (
              <button key={c} onClick={() => setCategory(c)} style={{ padding: "8px 20px", border: category === c ? "1px solid #1a1a1a" : "1px solid #ddd", background: category === c ? "#1a1a1a" : "none", color: category === c ? "#f5f0e8" : "#888", fontSize: 11, letterSpacing: 2, textTransform: "uppercase", cursor: "pointer", borderRadius: 2, transition: "all 0.2s" }}>{c}</button>
            ))}
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 24 }}>
          {filtered.map(p => <ProductCard key={p.id} product={p} onAddToCart={p => addToCart(p)} onView={setViewProduct} />)}
        </div>
      </div>

      <footer style={{ background: "#1a1a1a", color: "#888", padding: "48px", textAlign: "center" }}>
        <div style={{ fontSize: 24, color: "#f5f0e8", letterSpacing: 6, marginBottom: 16 }}>MAISON</div>
        <div style={{ fontSize: 11 }}>2026 Maison. All rights reserved.</div>
      </footer>

      {showCart && <Cart cart={cart} onClose={() => setShowCart(false)} onUpdateQty={updateQty} onRemove={removeItem} onCheckout={() => { setShowCart(false); setShowCheckout(true); }} />}
      {showCheckout && <Checkout cart={cart} onClose={() => setShowCheckout(false)} onSuccess={() => { setShowCheckout(false); setOrderDone(true); }} />}
      {viewProduct && <ProductModal product={viewProduct} onClose={() => setViewProduct(null)} onAddToCart={addToCart} />}
      {toast && <Toast msg={toast} onDone={() => setToast(null)} />}
    </div>
  );
}