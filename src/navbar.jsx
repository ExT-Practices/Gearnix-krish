import { useState } from 'react'
import logo from './assets/images/Logo_white.avif'
import featuredImage from './assets/images/whiteh.webp'
import { CartModal, useCart, openCart, cartCount, navigate, usePath } from './Cart'

const COLLECTIONS_MEGA = [
    {
        big: true,
        links: ['Best Sellers', 'New Arrival', 'Top Trending', 'Top Trending', 'Denim Collection'],
    },
    {
        title: 'Collection Page',
        links: [
            'Collection Left Sidebar',
            'Collection Right Sidebar',
            'Collection Top Sidebar',
            'Collection Without Sidebar',
            'Collection Deals',
        ],
    },
    {
        title: 'Collection Page',
        links: [
            'Collection Canvas On Left',
            'Collection Canvas On Top',
            'Collection Canvas On Bottom',
            'Collection Full Width',
        ],
    },
    {
        title: 'Collection Page',
        links: ['Numbered Pagination', 'Load More Button', 'Infinity Scroll Load More'],
    },
]

const PRODUCTS_MEGA = [
    {
        title: 'Product Detail',
        links: [
            'Product Detail Default',
            'Product Detail Thumb Left 1',
            'Product Detail Thumb Left 2',
            'Product Detail Thumb Right',
            'Product Deals Coundown',
            'Product Detail Tab Accordion V1',
            'Product Detail Tab Accordion V2',
        ],
    },
    {
        title: 'Product Detail',
        links: [
            'Product Detail Thumb Grid 1',
            'Product Detail Thumb Grid 2',
            'Product Detail Image Grid',
            'Product Detail Image Scroll',
            'Product Detail Image Slider 1',
            'Product Detail Image Slider 2',
            'Product 3D, AR Models',
        ],
    },
    {
        title: 'Product Features',
        links: [
            'Product Video',
            'Product Pre-Order',
            'Product Variant Dropbox Style',
            'Product Variant Image Swatch',
            'Product Variant Pattern',
            'Product Sticky Add To Cart',
        ],
    },
    {
        title: 'Featured Product',
        featured: { name: 'Onyx Predator', price: '$19.99', image: featuredImage },
    },
]

const PAGES_LINKS = [
    '404 Error',
    'About Us',
    'Contact Us',
    'FAQs Page',
    'Store Direction Page',
    'Store Locations Page',
    'Testimonials Page',
]

const BLOG_LINKS = [
    'Blog Left Sidebar',
    'Blog Right Sidebar',
    'Blog Without Sidebar',
    'Blog List View',
    'Blog Column View',
    'Blog Detail Left Sidebar',
    'Blog Detail Right Sidebar',
    'Blog Detail Without Sidebar',
]

// type: 'mega' = full-width panel (with page blur), 'dropdown' = small box under the link
const NAV_ITEMS = [
    { label: 'Home' },
    { label: 'Collections', type: 'mega', columns: COLLECTIONS_MEGA },
    { label: 'Products', type: 'mega', columns: PRODUCTS_MEGA },
    { label: 'Pages', type: 'dropdown', links: PAGES_LINKS },
    { label: 'Blog', type: 'dropdown', links: BLOG_LINKS },
]

/* All sizes are based on the 1905px-wide design and scale with the screen width (vw),
   so the navbar looks the same at any browser zoom / window size. */
const styles = `
@import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@500;600;700&family=Poppins:wght@400;500;600&display=swap');

.gx-header {
  position: relative;
  z-index: 100;
  width: 100%;
  font-family: 'Poppins', sans-serif;
  color: #fff;
  background: #1c1c1e;
}

/* other pages: plain black bar */
.gx-header.is-solid {
  background: #000;
}

.gx-header.is-solid::before {
  display: none;
}

/* soft purple / maroon glow along the top edge, fading out into the hero */
.gx-header::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 11vw;
  z-index: 0;
  pointer-events: none;
  background:
    radial-gradient(ellipse 24vw 10.5vw at 29% 0%, rgba(112, 55, 68, 0.85) 0%, rgba(112, 55, 68, 0) 100%),
    radial-gradient(ellipse 30vw 11vw at 50% 0%, rgba(98, 52, 104, 0.9) 0%, rgba(98, 52, 104, 0) 100%),
    radial-gradient(ellipse 20vw 9vw at 69% 0%, rgba(76, 48, 98, 0.6) 0%, rgba(76, 48, 98, 0) 100%);
}

.gx-bar {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  height: clamp(72px, 5.98vw, 114px);
  padding: 0 clamp(24px, 5.25vw, 100px) 0 clamp(24px, 4.95vw, 94px);
}

/* logo */
.gx-logo {
  display: inline-flex;
  width: fit-content;
}

.gx-logo img {
  display: block;
  width: clamp(130px, 9.82vw, 187px);
  height: auto;
}

/* nav links - the list fills the full bar height so the menu stays open
   while the mouse travels from the link down to the panel */
.gx-nav {
  align-self: stretch;
}

.gx-nav > ul {
  display: flex;
  align-items: stretch;
  gap: clamp(16px, 1.78vw, 34px);
  height: 100%;
  list-style: none;
  margin: 0;
  padding: 0;
}

.gx-nav > ul > li {
  display: flex;
  align-items: center;
}

/* small dropdowns are positioned against their own link */
.gx-nav > ul > li.has-dropdown {
  position: relative;
}

.gx-link {
  display: inline-flex;
  align-items: center;
  gap: clamp(5px, 0.42vw, 8px);
  color: #fff;
  text-decoration: none;
  font-size: clamp(14px, 1.075vw, 20.5px);
  font-weight: 400;
  padding: 10px 0;
}

.gx-link.is-active,
.gx-link.is-open {
  font-weight: 600;
}

.gx-chevron,
.gx-chevron-space {
  flex: 0 0 auto;
  width: clamp(9px, 0.63vw, 12px);
  height: clamp(9px, 0.63vw, 12px);
}

.gx-chevron {
  opacity: 0.8;
  transition: transform 0.25s ease;
}

.gx-chevron.is-open {
  transform: rotate(180deg);
}

/* icons */
.gx-icons {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: clamp(18px, 1.73vw, 33px);
}

.gx-icons button {
  position: relative;
  display: flex;
  background: none;
  border: none;
  padding: 0;
  color: #fff;
  cursor: pointer;
}

.gx-icons svg {
  display: block;
  width: clamp(20px, 1.42vw, 27px);
  height: clamp(20px, 1.42vw, 27px);
}

.gx-badge {
  position: absolute;
  top: clamp(-9px, -0.47vw, -6px);
  right: clamp(-9px, -0.47vw, -6px);
  min-width: clamp(14px, 0.95vw, 18px);
  height: clamp(14px, 0.95vw, 18px);
  border-radius: 50%;
  background: #e040fb;
  color: #fff;
  font-size: clamp(9px, 0.58vw, 11px);
  font-weight: 500;
  line-height: clamp(14px, 0.95vw, 18px);
  text-align: center;
}

/* blurred + dimmed page behind an open mega menu */
.gx-overlay {
  position: fixed;
  inset: 0;
  z-index: 90;
  background: rgba(0, 0, 0, 0.35);
  -webkit-backdrop-filter: blur(9px);
  backdrop-filter: blur(9px);
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  transition: opacity 0.3s ease, visibility 0.3s ease;
}

.gx-overlay.is-visible {
  opacity: 1;
  visibility: visible;
}

/* mega menu (full width panel) - always rendered so it can animate in and out */
.gx-mega {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  z-index: 2;
  display: grid;
  grid-template-columns: 23.65vw repeat(3, 21vw);
  padding: 2.1vw 3.94vw 3.25vw;
  background: #fffffd;
  color: #111;
  border-radius: 0 0 16px 16px;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.12);
  opacity: 0;
  visibility: hidden;
  clip-path: inset(0 0 100% 0);
  transition: opacity 0.3s ease, clip-path 0.35s ease, visibility 0.35s ease;
}

.gx-mega.is-products {
  grid-template-columns: repeat(4, 23.65vw);
}

.gx-mega.is-open {
  opacity: 1;
  visibility: visible;
  clip-path: inset(0 0 -40px 0);
}

.gx-mega-title {
  margin: 0 0 1.35vw;
  font-family: 'Orbitron', sans-serif;
  font-size: clamp(14px, 1.05vw, 20px);
  font-weight: 600;
  line-height: 1.6;
  color: #000;
}

.gx-mega-col ul {
  list-style: none;
  margin: 0;
  padding: 0;
}

.gx-mega-col li {
  margin-bottom: 0.73vw;
}

.gx-mega-col a {
  color: #111;
  text-decoration: none;
  font-size: clamp(13px, 0.93vw, 17.7px);
  line-height: clamp(22px, 1.57vw, 30px);
  transition: color 0.2s ease;
}

.gx-mega-col a:hover {
  color: #e040fb;
}

.gx-mega-col ul.is-big li {
  margin-bottom: 1.63vw;
}

.gx-mega-col ul.is-big a {
  font-family: 'Orbitron', sans-serif;
  font-size: clamp(14px, 1.05vw, 20px);
  font-weight: 600;
  color: #000;
}

/* featured product card inside the Products mega menu */
.gx-featured {
  display: block;
  width: 13.4vw;
  text-align: center;
  text-decoration: none;
  color: #111;
}

.gx-featured img {
  display: block;
  width: 100%;
  aspect-ratio: 1 / 1;
  object-fit: contain;
  background: #fff;
}

.gx-featured-name {
  display: block;
  margin-top: 1vw;
  font-size: clamp(13px, 0.8vw, 15.5px);
  font-weight: 600;
  line-height: 1.5;
  color: #000;
}

.gx-featured-price {
  display: block;
  margin-top: 0.4vw;
  font-size: clamp(13px, 0.8vw, 15.5px);
  font-weight: 600;
  line-height: 1.5;
  color: #000;
}

/* small dropdown (Pages / Blog) */
.gx-drop {
  position: absolute;
  top: 100%;
  left: -1.3vw;
  z-index: 2;
  width: 17.7vw;
  min-width: 220px;
  margin: 0;
  padding: 1.57vw 0 1.9vw;
  list-style: none;
  background: #fffffd;
  border-radius: 0 0 6px 6px;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.14);
  opacity: 0;
  visibility: hidden;
  transform: translateY(10px);
  transition: opacity 0.25s ease, transform 0.25s ease, visibility 0.25s ease;
}

.gx-drop.is-open {
  opacity: 1;
  visibility: visible;
  transform: translateY(0);
}

.gx-drop li {
  padding: 0 2.6vw;
  margin-bottom: 0.94vw;
}

.gx-drop li:last-child {
  margin-bottom: 0;
}

.gx-drop a {
  display: block;
  color: #111;
  text-decoration: none;
  font-size: clamp(13px, 0.87vw, 16.6px);
  line-height: clamp(22px, 1.36vw, 26px);
  white-space: nowrap;
  transition: color 0.2s ease;
}

.gx-drop a:hover {
  color: #e040fb;
}
`

const Chevron = ({ open }) => (
    <svg
        className={`gx-chevron ${open ? 'is-open' : ''}`}
        viewBox="0 0 12 12"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
    >
        <path d="M2.5 4.5 6 8l3.5-3.5" />
    </svg>
)

const MegaColumn = ({ col }) => (
    <div className="gx-mega-col">
        {col.title && <h4 className="gx-mega-title">{col.title}</h4>}

        {col.links && (
            <ul className={col.big ? 'is-big' : ''}>
                {col.links.map((link, j) => (
                    <li key={j}>
                        <a href="#">{link}</a>
                    </li>
                ))}
            </ul>
        )}

        {col.featured && (
            <a href="#" className="gx-featured">
                <img src={col.featured.image} alt={col.featured.name} />
                <span className="gx-featured-name">{col.featured.name}</span>
                <span className="gx-featured-price">{col.featured.price}</span>
            </a>
        )}
    </div>
)

const Navbar = () => {
    const [openMenu, setOpenMenu] = useState(null)
    const { items, wishlist } = useCart()
    const isHome = usePath() === '/'

    const megaOpen = NAV_ITEMS.some((item) => item.type === 'mega' && item.label === openMenu)

    return (
        <>
            <style>{styles}</style>

            {/* blurred page behind an open mega menu */}
            <div className={`gx-overlay ${megaOpen ? 'is-visible' : ''}`} />

            <header className={`gx-header ${isHome ? '' : 'is-solid'}`} onMouseLeave={() => setOpenMenu(null)}>
                <div className="gx-bar">
                    {/* Logo */}
                    <a
                        href="/"
                        className="gx-logo"
                        onClick={(e) => {
                            e.preventDefault()
                            navigate('/')
                        }}
                    >
                        <img src={logo} alt="Gearnix" />
                    </a>

                    {/* Nav links */}
                    <nav className="gx-nav">
                        <ul>
                            {NAV_ITEMS.map((item) => {
                                const hasMenu = Boolean(item.type)
                                const isOpen = openMenu === item.label
                                const isActive = item.label === 'Home' && isHome
                                return (
                                    <li
                                        key={item.label}
                                        className={item.type === 'dropdown' ? 'has-dropdown' : ''}
                                        onMouseEnter={() => setOpenMenu(hasMenu ? item.label : null)}
                                    >
                                        <a
                                            href="#"
                                            className={`gx-link ${isActive ? 'is-active' : ''} ${isOpen ? 'is-open' : ''}`}
                                            title={hasMenu ? item.label : undefined}
                                            onClick={(e) => {
                                                if (hasMenu || item.label === 'Home') e.preventDefault()
                                                if (item.label === 'Home') navigate('/')
                                            }}
                                        >
                                            {item.label}
                                            {hasMenu ? <Chevron open={isOpen} /> : <span className="gx-chevron-space" />}
                                        </a>

                                        {/* Small dropdown (Pages, Blog) */}
                                        {item.type === 'dropdown' && (
                                            <ul className={`gx-drop ${isOpen ? 'is-open' : ''}`}>
                                                {item.links.map((link) => (
                                                    <li key={link}>
                                                        <a
                                                            href="#"
                                                            onClick={(e) => {
                                                                e.preventDefault()
                                                                if (link === 'Blog Left Sidebar') {
                                                                    navigate('/blogs/news')
                                                                    setOpenMenu(null)
                                                                }
                                                            }}
                                                        >
                                                            {link}
                                                        </a>
                                                    </li>
                                                ))}
                                            </ul>
                                        )}

                                        {/* Full-width mega menu (Collections, Products) */}
                                        {item.type === 'mega' && (
                                            <div
                                                className={`gx-mega ${item.label === 'Products' ? 'is-products' : ''} ${isOpen ? 'is-open' : ''}`}
                                            >
                                                {item.columns.map((col, i) => (
                                                    <MegaColumn col={col} key={i} />
                                                ))}
                                            </div>
                                        )}
                                    </li>
                                )
                            })}
                        </ul>
                    </nav>

                    {/* Icons */}
                    <div className="gx-icons">
                        <button aria-label="Search">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="10.5" cy="10.5" r="7" />
                                <path d="m16 16 5.5 5.5" />
                            </svg>
                        </button>
                        <button aria-label="Account">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="12" cy="7.5" r="4.2" />
                                <path d="M3.5 21.5c.6-4.6 4-7 8.5-7s7.9 2.4 8.5 7" />
                            </svg>
                        </button>
                        <button aria-label="Wishlist" onClick={() => navigate('/wishlist')}>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="m12 2.8 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 16.8l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />
                            </svg>
                            <span className="gx-badge">{wishlist.length}</span>
                        </button>
                        <button aria-label="Cart" onClick={openCart}>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M1.5 3h3.2l2.3 12.2h12l2.3-8.6H5.6" />
                                <circle cx="9" cy="20" r="1.4" />
                                <circle cx="17.5" cy="20" r="1.4" />
                            </svg>
                            <span className="gx-badge">{cartCount(items)}</span>
                        </button>
                    </div>
                </div>
            </header>
            <CartModal />
        </>
    )
}

export default Navbar