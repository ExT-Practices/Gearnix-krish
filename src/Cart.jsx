import { useEffect, useState, useSyncExternalStore } from 'react'

import sugBoard from './assets/images/board.webp'
import sugRgb from './assets/images/keyborad-2.webp'
import sugMouse3 from './assets/images/mouse-3.webp'
import sugAurora from './assets/images/lightb.webp'
import sugHeadset from './assets/images/quantum pro.webp'
import sugMouse4 from './assets/images/mouse-4.webp'
import sugController from './assets/images/vortex-reaper.webp'

/* ------------------------------------------------------------------ */
/* Cart store — shared by the Navbar, the product cards and the modal  */
/* (no provider needed: just import { addToCart } from './cart')       */
/* ------------------------------------------------------------------ */

const STORAGE_KEY = 'gearnix-cart'
const FREE_SHIPPING_AT = 900

const loadSaved = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')
    return {
      items: Array.isArray(saved.items) ? saved.items : [],
      // (older saves stored only names — keep just the full objects)
      wishlist: Array.isArray(saved.wishlist)
        ? saved.wishlist.filter((w) => w && typeof w === 'object' && w.name)
        : [],
    }
  } catch {
    return { items: [], wishlist: [] }
  }
}

let state = { ...loadSaved(), open: false, notice: null, toast: null }
const listeners = new Set()

const setState = (patch) => {
  state = { ...state, ...patch }
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ items: state.items, wishlist: state.wishlist }),
    )
  } catch {
    /* storage blocked — the cart still works for this visit */
  }
  listeners.forEach((l) => l())
}

const subscribe = (l) => {
  listeners.add(l)
  return () => listeners.delete(l)
}

const loadRazorpayScript = () =>
  new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true)
      return
    }

    const script = document.createElement('script')
    script.src = 'https://checkout.razorpay.com/v1/checkout.js'

    script.onload = () => resolve(true)
    script.onerror = () => resolve(false)

    document.body.appendChild(script)
  })

export const useCart = () => useSyncExternalStore(subscribe, () => state)

export const parsePrice = (p) =>
  typeof p === 'number' ? p : Number(String(p).replace(/[^0-9.]/g, '')) || 0

/** product = { name, price: '$192.00' | 192, image, oldPrice? } */
export const addToCart = (product) => {
  const price = parsePrice(product.price)
  const productId = product.id ?? product.product_id ?? null

  const exists = state.items.some((i) =>
    productId
      ? String(i.id) === String(productId)
      : !i.id && i.name === product.name
  )

  const items = exists
    ? state.items.map((i) =>
      (productId
        ? String(i.id) === String(productId)
        : !i.id && i.name === product.name)
        ? { ...i, qty: i.qty + 1 }
        : i
    )
    : [
      ...state.items,
      {
        id: productId,
        name: product.name,
        price,
        image: product.image,
        qty: 1,
      },
    ]

  setState({ items, open: true, notice: product.name })
}

export const setQty = (name, qty) =>
  setState({
    items: state.items.map((i) => (i.name === name ? { ...i, qty: Math.max(1, qty) } : i)),
    notice: null,
  })

export const removeFromCart = (name) =>
  setState({ items: state.items.filter((i) => i.name !== name), notice: null })

export const inWishlist = (wishlist, name) => wishlist.some((w) => w.name === name)

/** product = { name, price: '$222.00' | 222, image } — adds it, or removes it if already there */
export const toggleWishlist = (product) => {
  if (inWishlist(state.wishlist, product.name)) {
    setState({ wishlist: state.wishlist.filter((w) => w.name !== product.name) })
    return
  }
  const entry = {
    name: product.name,
    price: parsePrice(product.price),
    image: product.image,
    added: Date.now(),
  }
  setState({
    wishlist: [...state.wishlist, entry],
    toast: { id: Date.now(), name: entry.name, image: entry.image },
  })
}

export const removeFromWishlist = (name) =>
  setState({ wishlist: state.wishlist.filter((w) => w.name !== name) })

export const closeToast = () => setState({ toast: null })

export const openCart = () =>
  setState({ open: true, notice: null })

// Close cart modal
export const closeCart = () =>
  setState({ open: false, notice: null })

export const clearCart = () =>
  setState({ items: [], open: false, notice: null })

export const cartCount = (items) => items.reduce((n, i) => n + i.qty, 0)

/* ------------------------------------------------------------------ */
/* Tiny router (no library needed): navigate('/wishlist'), usePath()   */
/* ------------------------------------------------------------------ */

const PATH_EVENT = 'gx-navigate'

export const navigate = (path) => {
  if (window.location.pathname !== path) window.history.pushState({}, '', path)
  window.dispatchEvent(new Event(PATH_EVENT))
  window.scrollTo(0, 0)
}

const subscribePath = (cb) => {
  window.addEventListener('popstate', cb)
  window.addEventListener(PATH_EVENT, cb)
  return () => {
    window.removeEventListener('popstate', cb)
    window.removeEventListener(PATH_EVENT, cb)
  }
}

export const usePath = () =>
  useSyncExternalStore(subscribePath, () => window.location.pathname.replace(/\/+$/, '') || '/')

const money = (n) =>
  n.toLocaleString('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
  })

/* ------------------------------------------------------------------ */
/* "You may also like" products                                        */
/* ------------------------------------------------------------------ */

const SUGGESTIONS = [
  { name: 'Nebula Ranger', price: 170, image: sugBoard },
  { name: 'Eclipse Vortex', price: 200, image: sugRgb },
  { name: 'Zephyr Wireless Gaming', price: 215, oldPrice: 236, image: sugMouse3 },
  { name: 'Aurora Sentinel', price: 137, image: sugAurora },
  { name: 'Quantum Pro Headset', price: 245, image: sugHeadset },
  { name: 'Nova Wireless Mouse', price: 120, image: sugMouse4 },
  { name: 'Vortex Reaper Controller', price: 89, image: sugController },
]

/* ------------------------------------------------------------------ */
/* Styles — sized from the 1905px design with --u (1u = 1px at 1905)   */
/* ------------------------------------------------------------------ */

const u = (n) => `calc(${n} * var(--u))`

const styles = `
@import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@500;600;700&family=Poppins:wght@400;500;600;700&display=swap');

.gx-cart-overlay {
  position: fixed;
  inset: 0;
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.72);
  backdrop-filter: blur(5px);
  -webkit-backdrop-filter: blur(5px);
  animation: gx-cart-fade 0.25s ease;
}

@keyframes gx-cart-fade { from { opacity: 0; } to { opacity: 1; } }
@keyframes gx-cart-rise { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: none; } }

.gx-cart-modal {
  --u: clamp(0.5px, 0.05249vw, 1px);
  position: relative;
  top: ${u(-5)};
  width: ${u(1250)};
  height: ${u(829)};
  max-height: calc(100vh - 16px);
  border-radius: ${u(6)};
  background: #fff;
  color: #111;
  font-family: 'Poppins', sans-serif;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.4);
  animation: gx-cart-rise 0.3s ease;
}

.gx-cart-scroll {
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  border-radius: inherit;
  padding: ${u(40)} ${u(50)} ${u(43)};
  scrollbar-width: thin;
}

.gx-cart-close {
  position: absolute;
  top: ${u(13)};
  right: ${u(13)};
  z-index: 3;
  width: ${u(60)};
  height: ${u(60)};
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  border-radius: 50%;
  background: #fff;
  color: #111;
  cursor: pointer;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.16);
  transition: transform 0.2s ease;
}

.gx-cart-close:hover { transform: rotate(90deg); }
.gx-cart-close svg { width: ${u(24)}; height: ${u(24)}; }

.gx-cart-head {
  display: flex;
  align-items: center;
  gap: ${u(38)};
  height: ${u(30)};
  margin-bottom: ${u(27)};
}

.gx-cart-title {
  margin: 0;
  font-family: 'Orbitron', sans-serif;
  font-weight: 600;
  font-size: ${u(22)};
  letter-spacing: 0;
  line-height: 1;
  color: #111;
}

.gx-cart-count {
  font-size: ${u(14)};
  font-weight: 600;
  text-transform: uppercase;
  color: #111;
}

.gx-cart-notice {
  display: flex;
  align-items: center;
  gap: ${u(12)};
  height: ${u(44)};
  margin-bottom: ${u(22)};
  padding: 0 ${u(18)};
  border: 1px solid #c6e6c6;
  background: #eef7ee;
  font-size: ${u(15)};
  color: #19b01f;
}

.gx-cart-notice svg { flex: 0 0 auto; width: ${u(22)}; height: ${u(22)}; }
.gx-cart-notice b { font-weight: 600; }

.gx-cart-body {
  display: grid;
  grid-template-columns: ${u(678)} ${u(406)};
  column-gap: ${u(66)};
  margin-bottom: ${u(55)};
}

/* ---------- left column ---------- */
.gx-cart-items {
  box-sizing: border-box;
  min-height: ${u(221)};
  padding-bottom: ${u(28)};
  display: flex;
  flex-direction: column;
  gap: ${u(14)};
}

.gx-cart-item {
  position: relative;
  display: flex;
  align-items: center;
  height: ${u(140)};
  padding-left: ${u(38)};
  border-radius: ${u(6)};
  background: #fff;
  box-shadow: 0 1px 8px rgba(0, 0, 0, 0.16);
}

.gx-cart-item-del {
  position: absolute;
  top: 50%;
  left: ${u(-14)};
  transform: translateY(-50%);
  width: ${u(30)};
  height: ${u(30)};
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  border: none;
  border-radius: 50%;
  background: #e6e6ea;
  color: #2f55c7;
  cursor: pointer;
  transition: background 0.2s ease, color 0.2s ease;
}

.gx-cart-item-del:hover { background: #ec4899; color: #fff; }
.gx-cart-item-del svg { width: ${u(16)}; height: ${u(16)}; }

.gx-cart-item-img {
  flex: 0 0 ${u(80)};
  width: ${u(80)};
  height: ${u(84)};
  object-fit: contain;
}

.gx-cart-item-name {
  flex: 0 0 ${u(130)};
  margin: 0 0 0 ${u(33)};
  font-size: ${u(15)};
  font-weight: 600;
  line-height: ${u(22)};
  color: #111;
}

.gx-cart-item-price {
  flex: 0 0 ${u(76)};
  margin-left: ${u(66)};
  font-size: ${u(16)};
  font-weight: 600;
  color: #111;
}

.gx-cart-qty {
  display: flex;
  align-items: center;
  margin-left: ${u(12)};
}

.gx-cart-qty button {
  width: ${u(41)};
  height: ${u(41)};
  padding: 0;
  border: none;
  background: none;
  font-family: inherit;
  font-size: ${u(17)};
  color: #111;
  cursor: pointer;
}

.gx-cart-qty button:hover { color: #d946ef; }

.gx-cart-qty span {
  width: ${u(41)};
  text-align: center;
  font-size: ${u(15)};
  font-weight: 500;
}

.gx-cart-item-total {
  margin: 0 ${u(26)} 0 auto;
  font-size: ${u(20)};
  font-weight: 600;
  color: #111;
}

.gx-cart-empty {
  display: flex;
  align-items: center;
  justify-content: center;
  height: ${u(140)};
  border-radius: ${u(6)};
  background: #f6f6f8;
  font-size: ${u(16)};
  color: #777;
}

.gx-ship-text {
  margin: ${u(0)} 0 ${u(13)};
  font-size: ${u(16)};
  font-weight: 600;
  color: #111;
}

.gx-ship-text em { font-style: normal; color: #19b01f; }

.gx-ship-bar {
  position: relative;
  height: ${u(10)};
  border-radius: 999px;
  background: #ececec;
}

.gx-ship-fill {
  height: 100%;
  border-radius: 999px;
  background: #1fb92a;
  transition: width 0.4s ease;
}

.gx-ship-truck {
  position: absolute;
  top: 50%;
  width: ${u(34)};
  height: ${u(34)};
  display: flex;
  align-items: center;
  justify-content: center;
  transform: translate(-50%, -50%);
  border: 1.5px solid #1fb92a;
  border-radius: 50%;
  background: #fff;
  color: #1fb92a;
  transition: left 0.4s ease;
}

.gx-ship-truck svg { width: ${u(20)}; height: ${u(20)}; }

/* ---------- right column ---------- */
.gx-cart-total {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: ${u(22)};
  margin-bottom: ${u(33)};
}

.gx-cart-total span { font-size: ${u(15)}; font-weight: 600; }
.gx-cart-total strong { font-size: ${u(23)}; font-weight: 700; }

.gx-cart-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: ${u(62)};
  margin-bottom: ${u(13)};
  border: 1px solid #efefef;
  border-radius: 999px;
  background: #fff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12);
  font-family: inherit;
  font-size: ${u(13)};
  font-weight: 600;
  text-transform: uppercase;
  color: #111;
  cursor: pointer;
  transition: background 0.2s ease, color 0.2s ease, box-shadow 0.2s ease;
}

.gx-cart-btn:hover {
  background: linear-gradient(90deg, #d946ef, #ec4899);
  border-color: transparent;
  color: #fff;
}

.gx-cart-agree {
  display: flex;
  align-items: center;
  gap: ${u(14)};
  margin: ${u(40)} 0 ${u(27)};
  font-size: ${u(18)};
  font-weight: 500;
  color: #222;
  cursor: pointer;
  user-select: none;
}

.gx-cart-agree b { font-weight: 600; }
.gx-cart-agree input { position: absolute; opacity: 0; pointer-events: none; }

.gx-cart-box {
  flex: 0 0 auto;
  width: ${u(24)};
  height: ${u(24)};
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1.5px solid #b9b9bd;
  border-radius: ${u(3)};
  background: #fff;
  color: #fff;
  transition: background 0.2s ease, border-color 0.2s ease;
}

.gx-cart-box svg { width: ${u(14)}; height: ${u(14)}; opacity: 0; }
.gx-cart-agree input:checked + .gx-cart-box { background: #ec4899; border-color: #ec4899; }
.gx-cart-agree input:checked + .gx-cart-box svg { opacity: 1; }

.gx-cart-checkout {
  width: 100%;
  height: ${u(62)};
  margin: 0;
  border: none;
  border-radius: 999px;
  background: #f1f1f3;
  font-family: inherit;
  font-size: ${u(13)};
  font-weight: 600;
  text-transform: uppercase;
  color: #b4b4b9;
  cursor: not-allowed;
  transition: background 0.2s ease, color 0.2s ease;
}

.gx-cart-checkout.is-ready {
  background: linear-gradient(90deg, #d946ef, #ec4899);
  color: #fff;
  cursor: pointer;
}

/* ---------- you may also like ---------- */
.gx-also-title {
  margin: 0 0 ${u(29)};
  font-size: ${u(18)};
  font-weight: 600;
  line-height: ${u(27)};
  color: #111;
}

.gx-also-row {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: ${u(13)};
}

.gx-also-card {
  position: relative;
  display: flex;
  align-items: center;
  height: ${u(127)};
  padding: 0 ${u(13)} 0 ${u(12)};
  border: 1px solid #e4e4e7;
  border-radius: ${u(6)};
  background: #fff;
  animation: gx-cart-fade 0.3s ease;
}

.gx-also-img {
  flex: 0 0 ${u(100)};
  width: ${u(100)};
  height: ${u(100)};
  object-fit: contain;
}

.gx-also-info {
  flex: 0 0 ${u(150)};
  margin-left: ${u(13)};
}

.gx-also-name {
  margin: 0 0 ${u(6)};
  font-size: ${u(15)};
  font-weight: 500;
  line-height: ${u(26)};
  color: #111;
}

.gx-also-price {
  margin: 0;
  font-size: ${u(15)};
  font-weight: 600;
  line-height: ${u(24)};
  color: #111;
}

.gx-also-price s {
  margin-left: ${u(8)};
  font-weight: 500;
  color: #a5a5aa;
}

.gx-also-add {
  position: absolute;
  top: 50%;
  right: ${u(13)};
  width: ${u(50)};
  height: ${u(50)};
  transform: translateY(-50%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  border: none;
  border-radius: 50%;
  background: #f3f3f5;
  color: #111;
  cursor: pointer;
  transition: background 0.2s ease, color 0.2s ease;
}

.gx-also-add:hover { background: linear-gradient(90deg, #d946ef, #ec4899); color: #fff; }
.gx-also-add svg { width: ${u(20)}; height: ${u(20)}; }

.gx-also-dots {
  display: flex;
  justify-content: center;
  gap: ${u(16)};
  margin-top: ${u(24)};
}

.gx-also-dots button {
  width: ${u(11)};
  height: ${u(11)};
  padding: 0;
  border: none;
  border-radius: 50%;
  background: #8c8c91;
  cursor: pointer;
  transition: background 0.2s ease;
}

.gx-also-dots button.is-active { background: #ec4899; }

/* ---------- shared hover tooltip for the card buttons (data-tip="...") ---------- */
.gx-tip { position: relative; }

.gx-tip::after,
.gx-tip::before {
  position: absolute;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.gx-tip::after {
  content: attr(data-tip);
  top: 50%;
  right: calc(100% + 17px);
  display: flex;
  align-items: center;
  height: clamp(30px, 2vw, 38px);
  padding: 0 clamp(12px, 1.05vw, 20px);
  border-radius: 6px;
  background: linear-gradient(90deg, #d946ef, #ec4899);
  font-family: 'Poppins', sans-serif;
  font-size: clamp(11px, 0.7vw, 13.5px);
  font-weight: 500;
  white-space: nowrap;
  color: #fff;
  transform: translate(8px, -50%);
}

.gx-tip::before {
  content: '';
  top: 50%;
  right: calc(100% + 6px);
  border: 6px solid transparent;
  border-left-color: #ec4899;
  transform: translate(8px, -50%);
}

.gx-tip:hover::after,
.gx-tip:hover::before {
  opacity: 1;
  transform: translate(0, -50%);
}

.gx-tip:hover,
.gx-tip.is-active {
  background: linear-gradient(90deg, #d946ef, #ec4899) !important;
  color: #fff !important;
}

/* ---------- wishlist toast ---------- */
.gx-toast {
  --u: clamp(0.55px, 0.05249vw, 1px);
  position: fixed;
  right: ${u(37)};
  bottom: ${u(36)};
  z-index: 9998;
  width: ${u(475)};
  max-width: calc(100vw - 24px);
  overflow: hidden;
  background: #fff;
  font-family: 'Poppins', sans-serif;
  box-shadow: 0 6px 28px rgba(0, 0, 0, 0.35);
  animation: gx-toast-in 0.35s ease;
}

@keyframes gx-toast-in { from { opacity: 0; transform: translateX(40px); } to { opacity: 1; transform: none; } }
@keyframes gx-toast-bar { from { width: 0; } to { width: 100%; } }

.gx-toast-head {
  display: flex;
  align-items: center;
  gap: ${u(12)};
  height: ${u(43)};
  padding: 0 ${u(14)} 0 ${u(20)};
  background: linear-gradient(90deg, #f64fb0, #f94a9c);
  color: #fff;
}

.gx-toast-head svg { flex: 0 0 auto; width: ${u(20)}; height: ${u(20)}; }

.gx-toast-head span {
  flex: 1;
  font-size: ${u(12.5)};
  font-weight: 600;
  text-transform: uppercase;
}

.gx-toast-head button {
  display: flex;
  padding: ${u(4)};
  border: none;
  background: none;
  color: #fff;
  cursor: pointer;
}

.gx-toast-head button svg { width: ${u(14)}; height: ${u(14)}; }

.gx-toast-body {
  position: relative;
  display: flex;
  align-items: center;
  height: ${u(88)};
  padding: 0 ${u(13)} 0 ${u(30)};
}

.gx-toast-body img {
  width: ${u(42)};
  height: ${u(52)};
  object-fit: contain;
}

.gx-toast-name {
  flex: 1;
  margin: 0 ${u(12)} 0 ${u(38)};
  font-size: ${u(15)};
  font-weight: 600;
  line-height: ${u(23)};
  color: #111;
}

.gx-toast-go {
  flex: 0 0 auto;
  height: ${u(39)};
  padding: 0 ${u(13)};
  border: none;
  border-radius: 999px;
  background: linear-gradient(90deg, #d946ef, #ec4899);
  font-family: inherit;
  font-size: ${u(16)};
  font-weight: 500;
  color: #fff;
  cursor: pointer;
}

.gx-toast-bar {
  position: absolute;
  left: 0;
  bottom: 0;
  height: ${u(3)};
  background: #5fcf6b;
  animation: gx-toast-bar 4s linear forwards;
}

/* ---------- tablet / phone ---------- */
@media (max-width: 1000px) {
  .gx-cart-modal {
    --u: 0.95px;
    width: 94vw;
    height: auto;
    max-height: 94vh;
  }

  .gx-cart-scroll { max-height: 94vh; padding: 28px 20px 28px; }
  .gx-cart-head { flex-wrap: wrap; gap: 6px 18px; height: auto; padding-right: 56px; }
  .gx-cart-title { font-size: 20px; }
  .gx-cart-count { font-size: 12px; }
  .gx-cart-close { width: 44px; height: 44px; top: 10px; right: 10px; }
  .gx-cart-close svg { width: 18px; height: 18px; }
  .gx-cart-body { grid-template-columns: 1fr; row-gap: 26px; margin-bottom: 30px; }
  .gx-cart-items { min-height: 0; margin-bottom: 26px; }
  .gx-cart-item { height: auto; flex-wrap: wrap; gap: 10px 14px; padding: 16px 16px 16px 26px; }
  .gx-cart-item-name { flex: 1 1 120px; margin: 0; }
  .gx-cart-item-price { flex: 0 0 auto; margin: 0; }
  .gx-cart-qty { margin: 0; }
  .gx-cart-item-total { margin: 0 0 0 auto; }
  .gx-also-row { grid-template-columns: 1fr; }
  .gx-also-info { flex: 1 1 auto; margin-right: 70px; }
}
`

/* ------------------------------------------------------------------ */
/* Icons                                                               */
/* ------------------------------------------------------------------ */

const CloseIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
    <path d="M4 4l16 16M20 4 4 20" />
  </svg>
)

const BellIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 3.2a1 1 0 0 1 1 1v.7a6 6 0 0 1 5 5.9v3.4l1.6 2.4a.8.8 0 0 1-.7 1.2H5.1a.8.8 0 0 1-.7-1.2L6 13V9.8a6 6 0 0 1 5-5.9v-.7a1 1 0 0 1 1-1z" />
    <path d="M9.6 19.4h4.8a2.4 2.4 0 0 1-4.8 0z" />
    <path d="M3 9.2a9 9 0 0 1 2.6-5.6M21 9.2a9 9 0 0 0-2.6-5.6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
)

const TrashIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3.5 6h17M9 6V3.8h6V6M5.8 6l1 14.2h10.4l1-14.2M10 10v7M14 10v7" />
  </svg>
)

const TruckSmall = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 6h12v10H2zM14 9.5h4l3 3.5v3h-7" />
    <circle cx="6.5" cy="17.5" r="1.8" fill="#fff" />
    <circle cx="17.5" cy="17.5" r="1.8" fill="#fff" />
    <path d="M4.5 9h5M5.5 11.5h4" />
  </svg>
)

const CartIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M1.5 3h3.2l2.3 12.2h12l2.3-8.6H5.6" />
    <circle cx="9" cy="20" r="1.4" />
    <circle cx="17.5" cy="20" r="1.4" />
  </svg>
)

const TickIcon = () => (
  <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m2.5 7.5 3 3 6-7" />
  </svg>
)

/* ------------------------------------------------------------------ */
/* The "Your Order" modal — rendered once (inside the Navbar)          */
/* ------------------------------------------------------------------ */

const WishlistToast = () => {
  const { toast } = useCart()

  useEffect(() => {
    if (!toast) return undefined
    const t = setTimeout(closeToast, 4000)
    return () => clearTimeout(t)
  }, [toast])

  if (!toast) return null

  return (
    <div className="gx-toast" key={toast.id} role="status">
      <div className="gx-toast-head">
        <BellIcon />
        <span>This item has been added to your wishlist</span>
        <button onClick={closeToast} aria-label="Close">
          <CloseIcon />
        </button>
      </div>
      <div className="gx-toast-body">
        <img src={toast.image} alt="" />
        <h4 className="gx-toast-name">{toast.name}</h4>
        <button
          className="gx-toast-go"
          onClick={() => {
            closeToast()
            navigate('/wishlist')
          }}
        >
          Go To Wishlist
        </button>
        <div className="gx-toast-bar" />
      </div>
    </div>
  )
}

export const CartModal = () => {
  const { items, open, notice } = useCart()
  const [agree, setAgree] = useState(false)
  const [page, setPage] = useState(0)
  const [checkoutLoading, setCheckoutLoading] = useState(false)
  const [checkoutError, setCheckoutError] = useState('')


  useEffect(() => {
    if (!open) {
      setAgree(false)
      setPage(0)
      return undefined
    }
    const onKey = (e) => e.key === 'Escape' && closeCart()
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const handleCheckout = async () => {
    if (!agree || !items.length || checkoutLoading) return

    setCheckoutError('')

    // Every item must have a real database product ID.
    const invalidItem = items.find(
      (item) => !item.id || !Number.isInteger(Number(item.id))
    )

    if (invalidItem) {
      setCheckoutError(
        `${invalidItem.name} is not linked to a database product. Remove it and add the actual product from the shop.`
      )
      return
    }

    try {
      setCheckoutLoading(true)

      // Load Razorpay Checkout.
      const loaded = await loadRazorpayScript()

      if (!loaded) {
        throw new Error('Unable to load Razorpay. Please try again.')
      }

      // Create order through your backend.
      const response = await fetch(
        `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/payment/create-order`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            items: items.map((item) => ({
              productId: Number(item.id),
              qty: item.qty,
            })),
          }),
        }
      )

      const order = await response.json()

      if (!response.ok) {
        throw new Error(order.message || 'Could not create payment order.')
      }

      const options = {
        key: order.keyId,
        amount: order.amount,
        currency: 'INR',
        name: 'Gearnix',
        description: 'Purchase from Gearnix',
        order_id: order.orderId,

        handler: async function (paymentResponse) {
          try {
            const verifyResponse = await fetch(
              `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/payment/verify`,
              {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json',
                },
                body: JSON.stringify(paymentResponse),
              }
            )

            const verification = await verifyResponse.json()

            if (!verifyResponse.ok || !verification.success) {
              throw new Error(
                verification.message || 'Payment verification failed.'
              )
            }

            clearCart()
            setCheckoutError('')
            alert('Payment successful! Thank you for shopping with Gearnix.')
          } catch (error) {
            setCheckoutError(error.message || 'Payment verification failed.')
          } finally {
            setCheckoutLoading(false)
          }
        },

        theme: {
          color: '#ec4899',
        },

        modal: {
          ondismiss: () => {
            setCheckoutLoading(false)
          },
        },
      }

      const razorpay = new window.Razorpay(options)

      razorpay.on('payment.failed', (payment) => {
        setCheckoutError(
          payment.error?.description || 'Payment failed. Please try again.'
        )
        setCheckoutLoading(false)
      })

      razorpay.open()
    } catch (error) {
      setCheckoutError(error.message || 'Something went wrong.')
      setCheckoutLoading(false)
    }
  }

  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0)
  const count = cartCount(items)
  const remaining = Math.max(0, FREE_SHIPPING_AT - total)
  const pct = Math.min(100, (total / FREE_SHIPPING_AT) * 100)

  const suggestions = SUGGESTIONS.filter((s) => !items.some((i) => i.name === s.name))
  const pages = Math.max(1, Math.ceil(suggestions.length / 3))
  const current = Math.min(page, pages - 1)
  const visible = suggestions.slice(current * 3, current * 3 + 3)

  return (
    <>
      <style>{styles}</style>
      {open && (
        <div className="gx-cart-overlay" onMouseDown={(e) => e.target === e.currentTarget && closeCart()}>
          <div className="gx-cart-modal" role="dialog" aria-modal="true" aria-label="Your order">
            <button className="gx-cart-close" onClick={closeCart} aria-label="Close">
              <CloseIcon />
            </button>

            <div className="gx-cart-scroll">
              <div className="gx-cart-head">
                <h2 className="gx-cart-title">YOUR ORDER</h2>
                <span className="gx-cart-count">
                  There are {count} item(s) in your cart
                </span>
              </div>

              {notice && (
                <div className="gx-cart-notice" key={notice + count}>
                  <BellIcon />
                  <span>
                    <b>{notice}</b> – has been added to the shopping cart.
                  </span>
                </div>
              )}

              <div className="gx-cart-body">
                <div className="gx-cart-left">
                  <div className="gx-cart-items">
                    {items.length === 0 && <div className="gx-cart-empty">Your cart is empty.</div>}
                    {items.map((item) => (
                      <div className="gx-cart-item" key={item.name}>
                        <button
                          className="gx-cart-item-del"
                          onClick={() => removeFromCart(item.name)}
                          aria-label={`Remove ${item.name}`}
                        >
                          <TrashIcon />
                        </button>
                        <img className="gx-cart-item-img" src={item.image} alt={item.name} />
                        <h4 className="gx-cart-item-name">{item.name}</h4>
                        <span className="gx-cart-item-price">{money(item.price)}</span>
                        <div className="gx-cart-qty">
                          <button onClick={() => setQty(item.name, item.qty - 1)} aria-label="Decrease quantity">
                            –
                          </button>
                          <span>{item.qty}</span>
                          <button onClick={() => setQty(item.name, item.qty + 1)} aria-label="Increase quantity">
                            +
                          </button>
                        </div>
                        <span className="gx-cart-item-total">{money(item.price * item.qty)}</span>
                      </div>
                    ))}
                  </div>

                  <p className="gx-ship-text">
                    {remaining > 0 ? (
                      <>
                        Spend {money(remaining)} for <em>Free Shipping</em>
                      </>
                    ) : (
                      <>
                        Congratulations! You’ve got <em>Free Shipping</em>
                      </>
                    )}
                  </p>
                  <div className="gx-ship-bar">
                    <div className="gx-ship-fill" style={{ width: `${pct}%` }} />
                    <span
                      className="gx-ship-truck"
                      style={{ left: `clamp(${u(17)}, ${pct}%, calc(100% - ${u(17)}))` }}
                    >
                      <TruckSmall />
                    </span>
                  </div>
                </div>

                <div className="gx-cart-right">
                  <div className="gx-cart-total">
                    <span>TOTAL:</span>
                    <strong>{money(total)}</strong>
                  </div>
                  <button className="gx-cart-btn" onClick={closeCart}>
                    View Cart
                  </button>
                  <button className="gx-cart-btn" onClick={closeCart}>
                    Continue Shopping
                  </button>

                  <label className="gx-cart-agree">
                    <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
                    <span className="gx-cart-box">
                      <TickIcon />
                    </span>
                    <span>
                      I agree with the <b>Terms &amp; conditions</b>
                    </span>
                  </label>

                  <button
                    className={`gx-cart-checkout ${agree && items.length && !checkoutLoading ? 'is-ready' : ''
                      }`}
                    disabled={!agree || !items.length || checkoutLoading}
                    onClick={handleCheckout}
                  >
                    {checkoutLoading ? 'Processing...' : 'Proceed to checkout'}
                  </button>

                  {checkoutError && (
                    <p style={{ color: '#dc2626', fontSize: '13px', marginTop: '12px' }}>
                      {checkoutError}
                    </p>
                  )}
                </div>
              </div>

              <h3 className="gx-also-title">You may also like these products</h3>
              <div className="gx-also-row" key={current}>
                {visible.map((p) => (
                  <div className="gx-also-card" key={p.name}>
                    <img className="gx-also-img" src={p.image} alt={p.name} />
                    <div className="gx-also-info">
                      <h4 className="gx-also-name">{p.name}</h4>
                      <p className="gx-also-price">
                        {money(p.price)}
                        {p.oldPrice && <s>{money(p.oldPrice)}</s>}
                      </p>
                    </div>
                    <button
                      className="gx-also-add"
                      onClick={() => addToCart(p)}
                      aria-label={`Add ${p.name} to cart`}
                    >
                      <CartIcon />
                    </button>
                  </div>
                ))}
              </div>

              {pages > 1 && (
                <div className="gx-also-dots">
                  {Array.from({ length: pages }).map((_, i) => (
                    <button
                      key={i}
                      className={i === current ? 'is-active' : ''}
                      onClick={() => setPage(i)}
                      aria-label={`Show products page ${i + 1}`}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
      <WishlistToast />
    </>
  )
}

export default CartModal