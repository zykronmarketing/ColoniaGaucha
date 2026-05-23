import { useState } from "react";
import { ShoppingCart, X, Plus, Minus, MessageCircle, MapPin, Clock, UtensilsCrossed } from "lucide-react";

// ── IMAGE with fallback (works in sandbox + production) ───────────────────────
function FoodImg({ src, alt, style }) {
  const [err, setErr] = useState(false);
  if (err) {
    return (
      <div style={{
        ...style,
        background: `linear-gradient(135deg, #2E1510 0%, #49241E 100%)`,
        display: "flex", alignItems: "center", justifyContent: "center",
        flexDirection: "column", gap: 6,
      }}>
        <UtensilsCrossed size={24} color="#49241E" strokeWidth={1.5} />
        <span style={{ fontSize: "0.65rem", color: "#49241E", textAlign: "center", padding: "0 8px" }}>
          {alt}
        </span>
      </div>
    );
  }
  return (
    <img
      src={src} alt={alt}
      style={style}
      loading="lazy"
      onError={() => setErr(true)}
    />
  );
}

// ── BRAND ─────────────────────────────────────────────────────────────────────
const C = {
  bg:        "#1C0D0A",
  surface:   "#271210",
  card:      "#2E1510",
  cardHov:   "#371A13",
  border:    "#49241E",
  borderFaint:"#331610",
  rust:      "#9D502D",
  rustLight: "#B5602F",
  peach:     "#E3B393",
  peachFaint:"#C49070",
  sage:      "#96B9AE",
  olive:     "#6E6C4B",
  purple:    "#837DB7",
  cream:     "#F5EAD8",
  textBody:  "#C4906A",
  textMuted: "#7A5040",
  green:     "#3DBE6E",
  greenDark: "#2DA55A",
  white:     "#FDF6EE",
};

const WA = "5521999999999"; // ← SEU NÚMERO AQUI

// ── MENU ──────────────────────────────────────────────────────────────────────
const MENU = [
  {
    id: "almoco",
    label: "Almoço — Self-Service",
    sub: "Segunda a sábado · 11h às 15h",
    items: [
      {
        id: 1,
        name: "Buffet por Pessoa",
        desc: "Monte seu prato à vontade: 2 proteínas + acompanhamentos à escolha",
        price: 34.90,
        tag: "Mais pedido",
        img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=85",
      },
      {
        id: 2,
        name: "Frango Assado",
        desc: "Proteína do dia — frango temperado na churrasqueira, suculento",
        price: null,
        tag: "Incluso no buffet",
        img: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=600&q=85",
      },
      {
        id: 3,
        name: "Feijão, Arroz & Farofa",
        desc: "Acompanhamentos clássicos caseiros servidos no balcão",
        price: null,
        tag: "Incluso no buffet",
        img: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=600&q=85",
      },
    ],
  },
  {
    id: "pizza",
    label: "Rodízio de Pizza",
    sub: "Todos os dias · a partir das 18h",
    items: [
      {
        id: 4,
        name: "Rodízio Completo",
        desc: "Pizzas artesanais ilimitadas + petiscos variados + refil de refrigerante",
        price: 49.90,
        tag: "Destaque",
        img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&q=85",
      },
      {
        id: 5,
        name: "Pizza Calabresa",
        desc: "Molho artesanal, mussarela, calabresa fatiada e cebola",
        price: null,
        tag: "No rodízio",
        img: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=600&q=85",
      },
      {
        id: 6,
        name: "Pizza Frango c/ Catupiry",
        desc: "Frango desfiado, catupiry cremoso e molho de tomate caseiro",
        price: null,
        tag: "No rodízio",
        img: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=600&q=85",
      },
    ],
  },
  {
    id: "tipicos",
    label: "Pratos Típicos",
    sub: "Porções e pratos para delivery",
    items: [
      {
        id: 7,
        name: "Picanha Grelhada",
        desc: "300g com arroz, farofa e vinagrete — sabor de churrasco de verdade",
        price: 69.90,
        tag: null,
        img: "https://images.unsplash.com/photo-1558030006-450675393462?w=600&q=85",
      },
      {
        id: 8,
        name: "Costela na Brasa",
        desc: "Porção 400g assada lentamente, acompanha pão de alho",
        price: 62.90,
        tag: null,
        img: "https://images.unsplash.com/photo-1544025162-d76694265947?w=600&q=85",
      },
      {
        id: 9,
        name: "Linguiça Artesanal",
        desc: "4 unidades defumadas na brasa, pão e molho da casa",
        price: 38.90,
        tag: null,
        img: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=600&q=85",
      },
    ],
  },
];

// ── HELPERS ───────────────────────────────────────────────────────────────────
const fmt = (v) =>
  v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

function buildMsg(cart) {
  const lines = cart.map((i) => `• ${i.qty}x ${i.name}${i.price ? " — " + fmt(i.price * i.qty) : ""}`).join("\n");
  const total = cart.filter((i) => i.price).reduce((s, i) => s + i.price * i.qty, 0);
  const msg = `Olá, gostaria de fazer um pedido:\n\n${lines}${total > 0 ? `\n\n*Total: ${fmt(total)}*` : ""}\n\nPoderia confirmar disponibilidade? Obrigado!`;
  return `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;
}

// ── LOGO SVG ──────────────────────────────────────────────────────────────────
function Logo({ size = 40 }) {
  return (
    <svg width={size * 2.8} height={size} viewBox="0 0 168 40" fill="none" aria-label="Colônia Gaúcha">
      {/* Badge / emblem shape */}
      <path d="M4 20 L10 8 L30 4 L30 36 L10 32 Z" fill={C.rust} opacity="0.18" />
      <path d="M7 20 L12 10 L28 7 L28 33 L12 30 Z" fill="none" stroke={C.rust} strokeWidth="0.8" opacity="0.6"/>
      {/* Wheat stalk left */}
      <path d="M14 14 Q12 18 14 22 Q16 18 14 14" fill={C.peach} opacity="0.5"/>
      <path d="M18 11 Q16 15 18 20 Q20 15 18 11" fill={C.peach} opacity="0.4"/>
      {/* Text */}
      <text x="38" y="16" fontFamily="'Playfair Display', Georgia, serif" fontSize="11" fontWeight="700" fill={C.peach} letterSpacing="0.5">
        COLÔNIA
      </text>
      <text x="38" y="29" fontFamily="'Playfair Display', Georgia, serif" fontSize="14" fontWeight="900" fill={C.cream} letterSpacing="1">
        GAÚCHA
      </text>
      {/* Divider line */}
      <line x1="38" y1="19" x2="164" y2="19" stroke={C.rust} strokeWidth="0.5" opacity="0.5"/>
      {/* Sub */}
      <text x="38" y="38" fontFamily="'Nunito', sans-serif" fontSize="6.5" fill={C.textMuted} letterSpacing="1.5">
        RESTAURANTE
      </text>
    </svg>
  );
}

// ── FONTS & GLOBAL ────────────────────────────────────────────────────────────
const STYLE = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900;1,700&family=Nunito:wght@400;600;700;800&display=swap');
*,*::before,*::after{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:${C.bg};-webkit-font-smoothing:antialiased}
.blink{animation:blink 2s ease-in-out infinite}
@keyframes blink{0%,100%{opacity:1}50%{opacity:.25}}
.slide-in{animation:slideIn .3s cubic-bezier(.16,1,.3,1) both}
@keyframes slideIn{from{transform:translateX(100%);opacity:0}to{transform:translateX(0);opacity:1}}
.fade-up{animation:fadeUp .5s ease both}
@keyframes fadeUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
.card-hover{transition:transform .18s ease,box-shadow .18s ease,background .18s ease}
.card-hover:hover{transform:translateY(-4px);box-shadow:0 12px 32px rgba(0,0,0,.5)}
::-webkit-scrollbar{width:4px}
::-webkit-scrollbar-track{background:${C.surface}}
::-webkit-scrollbar-thumb{background:${C.border};border-radius:4px}
img{display:block}
`;

// ── MAIN COMPONENT ────────────────────────────────────────────────────────────
export default function ColoniaGaucha() {
  const [cart, setCart] = useState([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [flashId, setFlashId] = useState(null);

  const totalQty = cart.reduce((s, i) => s + i.qty, 0);
  const totalPrice = cart.filter((i) => i.price).reduce((s, i) => s + i.price * i.qty, 0);

  function add(item) {
    setCart((prev) => {
      const ex = prev.find((i) => i.id === item.id);
      return ex
        ? prev.map((i) => (i.id === item.id ? { ...i, qty: i.qty + 1 } : i))
        : [...prev, { ...item, qty: 1 }];
    });
    setFlashId(item.id);
    setTimeout(() => setFlashId(null), 900);
  }

  function dec(id) {
    setCart((prev) => {
      const ex = prev.find((i) => i.id === id);
      if (!ex) return prev;
      return ex.qty === 1 ? prev.filter((i) => i.id !== id) : prev.map((i) => (i.id === id ? { ...i, qty: i.qty - 1 } : i));
    });
  }

  function remove(id) {
    setCart((prev) => prev.filter((i) => i.id !== id));
  }

  return (
    <div style={{ fontFamily: "'Nunito', sans-serif", background: C.bg, color: C.white, minHeight: "100vh", paddingBottom: 96 }}>
      <style>{STYLE}</style>

      {/* ── HEADER ─────────────────────────────────────────────────────── */}
      <header style={{
        background: C.surface,
        borderBottom: `1px solid ${C.border}`,
        position: "sticky", top: 0, zIndex: 60,
        padding: "10px 20px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <Logo size={36} />

        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          {/* Open indicator */}
          <div style={{
            display: "flex", alignItems: "center", gap: 6,
            fontSize: "0.72rem", fontWeight: 700, color: C.green,
            letterSpacing: "0.04em",
          }}>
            <span className="blink" style={{ width: 7, height: 7, borderRadius: "50%", background: C.green, display: "inline-block" }} />
            Aberto
          </div>

          {/* Cart button */}
          <button
            onClick={() => setDrawerOpen(true)}
            style={{
              position: "relative", background: C.rust, border: "none",
              borderRadius: 10, padding: "8px 14px",
              display: "flex", alignItems: "center", gap: 7,
              cursor: "pointer", color: C.white, fontWeight: 700, fontSize: "0.82rem",
              fontFamily: "'Nunito', sans-serif",
              transition: "background .15s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = C.rustLight)}
            onMouseLeave={(e) => (e.currentTarget.style.background = C.rust)}
          >
            <ShoppingCart size={15} />
            {totalQty > 0 ? (
              <span>{totalQty} {totalQty === 1 ? "item" : "itens"}</span>
            ) : (
              <span>Carrinho</span>
            )}
            {totalQty > 0 && (
              <span style={{
                position: "absolute", top: -6, right: -6,
                background: C.green, color: "#000",
                borderRadius: "50%", width: 18, height: 18,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "0.65rem", fontWeight: 900,
              }}>{totalQty}</span>
            )}
          </button>
        </div>
      </header>

      {/* ── HERO ───────────────────────────────────────────────────────── */}
      <section className="fade-up" style={{
        background: `linear-gradient(160deg, ${C.surface} 0%, ${C.bg} 70%)`,
        borderBottom: `1px solid ${C.borderFaint}`,
        padding: "44px 24px 36px",
        textAlign: "center",
      }}>
        {/* Decorative divider */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12, marginBottom: 20 }}>
          <div style={{ height: 1, width: 40, background: `linear-gradient(90deg, transparent, ${C.rust})` }} />
          <span style={{ color: C.rust, fontSize: "0.65rem", letterSpacing: "0.18em", fontWeight: 700, textTransform: "uppercase" }}>
            Desde o Rio Grande
          </span>
          <div style={{ height: 1, width: 40, background: `linear-gradient(90deg, ${C.rust}, transparent)` }} />
        </div>

        <h1 style={{
          fontFamily: "'Playfair Display', serif",
          fontWeight: 900, fontSize: "clamp(2rem, 5.5vw, 3.2rem)",
          color: C.cream, lineHeight: 1.12, margin: "0 0 14px",
        }}>
          Comida caseira de<br />
          <span style={{ color: C.rust, fontStyle: "italic" }}>verdade</span>
        </h1>

        <p style={{
          color: C.textBody, fontSize: "0.97rem",
          maxWidth: 360, margin: "0 auto 28px", lineHeight: 1.6,
        }}>
          Faça seu pedido direto pelo WhatsApp.<br />
          <span style={{ color: C.peach, fontWeight: 700 }}>Sem taxas de aplicativo.</span>
        </p>

        {/* Info row */}
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 16 }}>
          {[
            { icon: <Clock size={13} />, text: "Seg–Dom · 11h às 23h" },
            { icon: <MapPin size={13} />, text: "Jacarepaguá, Rio de Janeiro" },
          ].map(({ icon, text }, i) => (
            <span key={i} style={{
              display: "flex", alignItems: "center", gap: 6,
              color: C.textMuted, fontSize: "0.78rem",
            }}>
              <span style={{ color: C.sage }}>{icon}</span>
              {text}
            </span>
          ))}
        </div>
      </section>

      {/* ── MENU SECTIONS ──────────────────────────────────────────────── */}
      {MENU.map((section, si) => (
        <section key={section.id} style={{ padding: "28px 16px 4px" }}>
          {/* Section header */}
          <div style={{ marginBottom: 18 }}>
            <h2 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "1.25rem", fontWeight: 700,
              color: C.peach, margin: "0 0 4px",
              borderLeft: `3px solid ${C.rust}`, paddingLeft: 12,
            }}>
              {section.label}
            </h2>
            <div style={{ paddingLeft: 15, color: C.textMuted, fontSize: "0.78rem" }}>
              {section.sub}
            </div>
          </div>

          {/* Cards grid */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(168px, 1fr))",
            gap: 12,
          }}>
            {section.items.map((item) => {
              const inCart = cart.find((i) => i.id === item.id);
              const flashing = flashId === item.id;
              return (
                <div
                  key={item.id}
                  className="card-hover"
                  style={{
                    background: flashing ? C.cardHov : C.card,
                    borderRadius: 12,
                    overflow: "hidden",
                    border: `1px solid ${flashing ? C.rust : C.border}`,
                    display: "flex", flexDirection: "column",
                    transition: "border-color .2s, background .2s",
                  }}
                >
                  {/* Image */}
                  <div style={{ position: "relative", height: 148, overflow: "hidden", flexShrink: 0 }}>
                    <FoodImg
                      src={item.img}
                      alt={item.name}
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                    {/* Tag pill */}
                    {item.tag && (
                      <span style={{
                        position: "absolute", top: 8, left: 8,
                        background: item.tag === "Destaque" || item.tag === "Mais pedido"
                          ? C.rust : "rgba(26,14,10,.82)",
                        border: `1px solid ${item.tag === "Destaque" || item.tag === "Mais pedido" ? C.rustLight : C.border}`,
                        color: C.cream,
                        borderRadius: 20, padding: "2px 9px",
                        fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.04em",
                        backdropFilter: "blur(4px)",
                      }}>
                        {item.tag}
                      </span>
                    )}
                    {/* In-cart overlay count */}
                    {inCart && (
                      <span style={{
                        position: "absolute", bottom: 8, right: 8,
                        background: C.rust, color: C.white,
                        borderRadius: 20, padding: "2px 9px",
                        fontSize: "0.7rem", fontWeight: 800,
                      }}>
                        {inCart.qty} no carrinho
                      </span>
                    )}
                  </div>

                  {/* Body */}
                  <div style={{ padding: "12px 12px 14px", flex: 1, display: "flex", flexDirection: "column", gap: 5 }}>
                    <div style={{ fontWeight: 800, fontSize: "0.88rem", color: C.white, lineHeight: 1.25 }}>
                      {item.name}
                    </div>
                    <div style={{ color: C.textMuted, fontSize: "0.72rem", lineHeight: 1.45, flex: 1 }}>
                      {item.desc}
                    </div>

                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 8 }}>
                      {item.price ? (
                        <span style={{
                          fontFamily: "'Playfair Display', serif",
                          color: C.peach, fontWeight: 700, fontSize: "0.98rem",
                        }}>
                          {fmt(item.price)}
                        </span>
                      ) : (
                        <span style={{ fontSize: "0.7rem", color: C.textMuted, fontStyle: "italic" }}>
                          incluído
                        </span>
                      )}

                      {item.price ? (
                        <button
                          onClick={() => add(item)}
                          style={{
                            background: flashing ? C.green : C.rust,
                            border: "none", borderRadius: 8,
                            padding: "6px 12px",
                            color: flashing ? "#000" : C.white,
                            fontWeight: 800, fontSize: "0.75rem",
                            cursor: "pointer", fontFamily: "'Nunito', sans-serif",
                            transition: "background .15s, color .15s, transform .1s",
                            transform: flashing ? "scale(1.06)" : "scale(1)",
                          }}
                          onMouseEnter={(e) => !flashing && (e.currentTarget.style.background = C.rustLight)}
                          onMouseLeave={(e) => !flashing && (e.currentTarget.style.background = C.rust)}
                        >
                          {flashing ? "Adicionado" : inCart ? `+ (${inCart.qty})` : "+ Adicionar"}
                        </button>
                      ) : (
                        <button
                          onClick={() => window.open(`https://wa.me/${WA}?text=${encodeURIComponent("Olá! Quero saber mais sobre o buffet do almoço.")}`, "_blank")}
                          style={{
                            background: "transparent",
                            border: `1px solid ${C.border}`,
                            borderRadius: 8, padding: "5px 10px",
                            color: C.textBody, fontWeight: 700, fontSize: "0.72rem",
                            cursor: "pointer", fontFamily: "'Nunito', sans-serif",
                            transition: "border-color .15s, color .15s",
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.borderColor = C.rust;
                            e.currentTarget.style.color = C.peach;
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.borderColor = C.border;
                            e.currentTarget.style.color = C.textBody;
                          }}
                        >
                          Perguntar
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      ))}

      {/* ── ADDRESS STRIP ──────────────────────────────────────────────── */}
      <div style={{
        margin: "32px 16px 0",
        background: C.surface,
        border: `1px solid ${C.borderFaint}`,
        borderRadius: 12,
        padding: "16px 20px",
        display: "flex", alignItems: "center", gap: 12,
      }}>
        <MapPin size={18} style={{ color: C.rust, flexShrink: 0 }} />
        <div>
          <div style={{ fontWeight: 700, color: C.peach, fontSize: "0.85rem" }}>Estrada Rodrigues Caldas, 2413</div>
          <div style={{ color: C.textMuted, fontSize: "0.75rem" }}>Jacarepaguá, Rio de Janeiro — RJ, 22713-375</div>
        </div>
        <button
          onClick={() => window.open("https://maps.google.com/?q=Restaurante+Colônia+Gaúcha+Jacarepaguá", "_blank")}
          style={{
            marginLeft: "auto", background: "none",
            border: `1px solid ${C.border}`, borderRadius: 8,
            padding: "6px 12px", color: C.sage, fontSize: "0.75rem",
            fontWeight: 700, cursor: "pointer", fontFamily: "'Nunito', sans-serif",
            whiteSpace: "nowrap",
          }}
        >
          Ver mapa
        </button>
      </div>

      {/* ── FOOTER ─────────────────────────────────────────────────────── */}
      <footer style={{ textAlign: "center", padding: "28px 20px 16px", color: C.textMuted, fontSize: "0.72rem", lineHeight: 1.9 }}>
        <Logo size={28} />
        <div style={{ marginTop: 12 }}>
          Restaurante Colônia Gaúcha · Jacarepaguá, RJ
        </div>
        <div style={{ color: C.borderFaint, fontSize: "0.65rem", marginTop: 4 }}>
          © 2026 — Todos os direitos reservados
        </div>
      </footer>

      {/* ── STICKY CTA ─────────────────────────────────────────────────── */}
      {!drawerOpen && (
        <div style={{
          position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 50,
          padding: "10px 16px 14px",
          background: `linear-gradient(0deg, ${C.bg} 55%, transparent 100%)`,
        }}>
          {totalQty > 0 ? (
            <button
              onClick={() => setDrawerOpen(true)}
              style={{
                width: "100%",
                background: C.green,
                border: "none", borderRadius: 14,
                padding: "15px 20px",
                fontWeight: 800, fontSize: "0.97rem",
                cursor: "pointer",
                display: "flex", alignItems: "center", justifyContent: "space-between",
                color: "#0a1f12",
                fontFamily: "'Nunito', sans-serif",
                boxShadow: "0 4px 32px rgba(61,190,110,.4)",
                transition: "filter .15s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.filter = "brightness(1.07)")}
              onMouseLeave={(e) => (e.currentTarget.style.filter = "")}
            >
              <span style={{ display: "flex", alignItems: "center", gap: 9 }}>
                <MessageCircle size={19} />
                Finalizar pelo WhatsApp
              </span>
              <span style={{
                background: "rgba(0,0,0,.15)", borderRadius: 20,
                padding: "3px 12px", fontSize: "0.82rem",
              }}>
                {totalQty} {totalQty === 1 ? "item" : "itens"} · {fmt(totalPrice)}
              </span>
            </button>
          ) : (
            <button
              onClick={() => window.open(`https://wa.me/${WA}?text=${encodeURIComponent("Olá! Gostaria de fazer um pedido.")}`, "_blank")}
              style={{
                width: "100%",
                background: C.rust,
                border: "none", borderRadius: 14,
                padding: "15px 20px",
                fontWeight: 800, fontSize: "0.97rem",
                cursor: "pointer",
                display: "flex", alignItems: "center", justifyContent: "center",
                gap: 10, color: C.white,
                fontFamily: "'Nunito', sans-serif",
                boxShadow: "0 4px 28px rgba(157,80,45,.4)",
                transition: "filter .15s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.filter = "brightness(1.1)")}
              onMouseLeave={(e) => (e.currentTarget.style.filter = "")}
            >
              <MessageCircle size={19} />
              Falar no WhatsApp
            </button>
          )}
        </div>
      )}

      {/* ── CART DRAWER ────────────────────────────────────────────────── */}
      {drawerOpen && (
        <div
          style={{
            position: "fixed", inset: 0,
            background: "rgba(0,0,0,.7)", zIndex: 200,
            display: "flex", justifyContent: "flex-end",
          }}
          onClick={(e) => e.target === e.currentTarget && setDrawerOpen(false)}
        >
          <div
            className="slide-in"
            style={{
              background: C.surface,
              width: "min(400px, 100vw)", height: "100%",
              display: "flex", flexDirection: "column",
              borderLeft: `1px solid ${C.border}`,
            }}
          >
            {/* Drawer header */}
            <div style={{
              padding: "18px 20px",
              borderBottom: `1px solid ${C.border}`,
              display: "flex", alignItems: "center", justifyContent: "space-between",
            }}>
              <span style={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 700, color: C.peach, fontSize: "1.1rem",
              }}>
                Seu Pedido
              </span>
              <button
                onClick={() => setDrawerOpen(false)}
                style={{
                  background: "none", border: `1px solid ${C.border}`,
                  borderRadius: "50%", width: 30, height: 30,
                  color: C.textMuted, cursor: "pointer",
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}
              >
                <X size={14} />
              </button>
            </div>

            {/* Items */}
            <div style={{ flex: 1, overflowY: "auto", padding: 16 }}>
              {cart.length === 0 ? (
                <div style={{ textAlign: "center", padding: "56px 20px", color: C.textMuted }}>
                  <ShoppingCart size={36} style={{ opacity: 0.25, margin: "0 auto 12px", display: "block" }} />
                  <div style={{ fontWeight: 700, marginBottom: 4 }}>Carrinho vazio</div>
                  <div style={{ fontSize: "0.8rem" }}>Adicione itens do cardápio</div>
                </div>
              ) : (
                cart.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      display: "flex", gap: 12,
                      padding: "12px 0",
                      borderBottom: `1px solid ${C.borderFaint}`,
                    }}
                  >
                    <FoodImg
                      src={item.img} alt={item.name}
                      style={{ width: 58, height: 58, borderRadius: 8, objectFit: "cover", flexShrink: 0 }}
                    />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontWeight: 700, fontSize: "0.86rem", color: C.white, marginBottom: 2 }}>
                        {item.name}
                      </div>
                      {item.price && (
                        <div style={{ color: C.peach, fontWeight: 700, fontSize: "0.88rem", marginBottom: 8 }}>
                          {fmt(item.price)}
                        </div>
                      )}
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <button
                          onClick={() => dec(item.id)}
                          style={{
                            background: C.card, border: `1px solid ${C.border}`,
                            borderRadius: 6, width: 26, height: 26,
                            color: C.white, cursor: "pointer",
                            display: "flex", alignItems: "center", justifyContent: "center",
                          }}
                        >
                          <Minus size={11} />
                        </button>
                        <span style={{ fontWeight: 800, minWidth: 18, textAlign: "center", fontSize: "0.9rem" }}>
                          {item.qty}
                        </span>
                        <button
                          onClick={() => add(item)}
                          style={{
                            background: C.card, border: `1px solid ${C.border}`,
                            borderRadius: 6, width: 26, height: 26,
                            color: C.white, cursor: "pointer",
                            display: "flex", alignItems: "center", justifyContent: "center",
                          }}
                        >
                          <Plus size={11} />
                        </button>
                        <button
                          onClick={() => remove(item.id)}
                          style={{
                            marginLeft: "auto", background: "none", border: "none",
                            color: C.textMuted, cursor: "pointer", padding: 4,
                            display: "flex", alignItems: "center",
                          }}
                        >
                          <X size={13} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div style={{ padding: 20, borderTop: `1px solid ${C.border}` }}>
                {totalPrice > 0 && (
                  <div style={{
                    display: "flex", justifyContent: "space-between",
                    marginBottom: 16, fontWeight: 700,
                  }}>
                    <span style={{ color: C.textMuted }}>Total</span>
                    <span style={{
                      fontFamily: "'Playfair Display', serif",
                      color: C.peach, fontSize: "1.1rem",
                    }}>
                      {fmt(totalPrice)}
                    </span>
                  </div>
                )}

                <button
                  onClick={() => window.open(buildMsg(cart), "_blank")}
                  style={{
                    width: "100%",
                    background: C.green,
                    border: "none", borderRadius: 12,
                    padding: "15px",
                    fontWeight: 800, fontSize: "0.97rem",
                    cursor: "pointer",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    gap: 10, color: "#0a1f12",
                    fontFamily: "'Nunito', sans-serif",
                    transition: "filter .15s",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.filter = "brightness(1.1)")}
                  onMouseLeave={(e) => (e.currentTarget.style.filter = "")}
                >
                  <MessageCircle size={18} />
                  Enviar pedido pelo WhatsApp
                </button>

                <div style={{
                  textAlign: "center", marginTop: 10,
                  fontSize: "0.7rem", color: C.textMuted, lineHeight: 1.5,
                }}>
                  Você será redirecionado ao WhatsApp.
                  <br />Sem taxas ou intermediários.
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
