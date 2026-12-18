import { navigate, removeFromWishlist, useCart } from './Cart'

/* Wishlist page — sizes come from the 1905px design (1u = 1px at 1905) */

const u = (n) => `calc(${n} * var(--u))`

const styles = `
@import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@500;600;700;800&family=Poppins:wght@400;500;600&display=swap');

.gx-wl {
  --u: clamp(0.55px, 0.05249vw, 1px);
  width: 100%;
  min-height: 60vh;
  padding-bottom: ${u(120)};
  background: #fff;
  font-family: 'Poppins', sans-serif;
  color: #111;
}

.gx-wl-head {
  box-sizing: border-box;
  height: ${u(478)};
  padding-top: ${u(204)};
  text-align: center;
}

.gx-wl-title {
  margin: 0;
  font-family: 'GxDisplay', 'Orbitron', sans-serif;
  font-weight: 800;
  font-size: ${u(40)};
  line-height: 1;
  text-transform: uppercase;
  color: #111;
}

.gx-wl-crumbs {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${u(14)};
  margin-top: ${u(12)};
  font-size: ${u(14)};
  font-weight: 500;
  color: #111;
}

.gx-wl-crumbs a { color: inherit; text-decoration: none; }
.gx-wl-crumbs a:hover { color: #d946ef; }
.gx-wl-crumbs i { width: ${u(6)}; height: ${u(6)}; border-radius: 50%; background: #111; }

.gx-wl-list {
  display: flex;
  flex-direction: column;
  gap: ${u(20)};
  padding: 0 ${u(70)};
}

.gx-wl-row {
  position: relative;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  height: ${u(176)};
  padding-left: ${u(102)};
  border: 1px solid #e9e9ec;
  border-radius: ${u(14)};
  background: #fff;
  animation: gx-wl-in 0.3s ease;
}

@keyframes gx-wl-in { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }

.gx-wl-del {
  position: absolute;
  top: 50%;
  left: ${u(13)};
  transform: translateY(-50%);
  width: ${u(32)};
  height: ${u(32)};
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  border: none;
  border-radius: 50%;
  background: #e8e8ec;
  color: #333;
  cursor: pointer;
  transition: background 0.2s ease, color 0.2s ease;
}

.gx-wl-del:hover { background: #ec4899; color: #fff; }
.gx-wl-del svg { width: ${u(16)}; height: ${u(16)}; }

.gx-wl-img {
  flex: 0 0 ${u(48)};
  width: ${u(48)};
  height: ${u(80)};
  object-fit: contain;
}

.gx-wl-info { margin-left: ${u(57)}; }

.gx-wl-name {
  margin: 0;
  font-size: ${u(16)};
  font-weight: 600;
  line-height: ${u(24)};
  color: #000;
}

.gx-wl-price {
  margin: ${u(18)} 0 ${u(4)};
  font-size: ${u(18)};
  font-weight: 600;
  line-height: ${u(26)};
  color: #000;
}

.gx-wl-date {
  display: flex;
  align-items: center;
  gap: ${u(8)};
  font-size: ${u(13)};
  text-transform: uppercase;
  color: #6b6b70;
}

.gx-wl-date svg { width: ${u(13)}; height: ${u(13)}; }

.gx-wl-view {
  position: absolute;
  top: 50%;
  right: ${u(26)};
  transform: translateY(-50%);
  width: ${u(156)};
  height: ${u(64)};
  border: none;
  border-radius: 999px;
  background: #1c1c1e;
  font-family: inherit;
  font-size: ${u(18)};
  font-weight: 500;
  color: #fff;
  cursor: pointer;
  transition: background 0.2s ease;
}

.gx-wl-view:hover { background: linear-gradient(90deg, #d946ef, #ec4899); }

.gx-wl-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${u(24)};
  padding: ${u(40)} 0 ${u(20)};
  font-size: ${u(20)};
  text-align: center;
}

.gx-wl-empty button {
  height: ${u(60)};
  padding: 0 ${u(34)};
  border: none;
  border-radius: 999px;
  background: linear-gradient(90deg, #d946ef, #ec4899);
  font-family: inherit;
  font-size: ${u(16)};
  font-weight: 500;
  color: #fff;
  cursor: pointer;
}

@media (max-width: 800px) {
  .gx-wl { --u: 0.9px; }
  .gx-wl-head { height: auto; padding: 70px 0 50px; }
  .gx-wl-title { font-size: 28px; }
  .gx-wl-list { padding: 0 16px; }
  .gx-wl-row { height: auto; flex-wrap: wrap; gap: 14px; padding: 20px 16px 20px 56px; }
  .gx-wl-info { margin-left: 0; }
  .gx-wl-view { position: static; transform: none; width: 140px; height: 50px; margin-left: auto; }
}
`

const money = (n) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD' })

const formatDate = (ts) =>
  new Date(ts)
    .toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    .toUpperCase()

const TrashIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3.5 6h17M9 6V3.8h6V6M5.8 6l1 14.2h10.4l1-14.2M10 10v7M14 10v7" />
  </svg>
)

const CalendarIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3.5" y="4.5" width="17" height="16" rx="2" />
    <path d="M3.5 9.5h17M8 2.5v4M16 2.5v4" />
  </svg>
)

const Wishlist = () => {
  const { wishlist } = useCart()

  return (
    <section className="gx-wl">
      <style>{styles}</style>

      <div className="gx-wl-head">
        <h1 className="gx-wl-title">Page Wishlist</h1>
        <div className="gx-wl-crumbs">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault()
              navigate('/')
            }}
          >
            Home
          </a>
          <i />
          <span>Page Wishlist</span>
        </div>
      </div>

      <div className="gx-wl-list">
        {wishlist.length === 0 && (
          <div className="gx-wl-empty">
            <p>No products added to the wishlist.</p>
            <button onClick={() => navigate('/')}>Return to shop</button>
          </div>
        )}

        {wishlist.map((item) => (
          <div className="gx-wl-row" key={item.name}>
            <button
              className="gx-wl-del"
              onClick={() => removeFromWishlist(item.name)}
              aria-label={`Remove ${item.name} from wishlist`}
            >
              <TrashIcon />
            </button>
            <img className="gx-wl-img" src={item.image} alt={item.name} />
            <div className="gx-wl-info">
              <h3 className="gx-wl-name">{item.name}</h3>
              <p className="gx-wl-price">{money(item.price)}</p>
              <div className="gx-wl-date">
                <CalendarIcon />
                {formatDate(item.added)}
              </div>
            </div>
            <button className="gx-wl-view">Quick View</button>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Wishlist