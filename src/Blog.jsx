import { useEffect, useRef, useState } from 'react'
import { navigate } from './Cart'

import blogMouse from './assets/images/blog-mouse.webp'
import blogHeadphone from './assets/images/blog-headphone.webp'
import blogKeyboard from './assets/images/blog-keyboard.webp'
import blogControllers from './assets/images/blog-controllers.webp'
import blogPhone from './assets/images/blog-phone.avif'

/* ------------------------------------------------------------------ */
/* Blog page  (/blogs/news)  — "Blog Left Sidebar" in the menu          */
/* ------------------------------------------------------------------ */

// "Blog Banner" photo (headphones on leather): save it as  blog-banner.webp
// (or .jpg / .png) in src/assets/images/ and it is picked up automatically.
// Until then a built-in placeholder is shown (so there is no import error).
const bannerFiles = import.meta.glob('./assets/images/blog-banner.{webp,jpg,jpeg,png,avif}', {
  eager: true,
  import: 'default',
})
const bannerImage = blogPhone || Object.values(bannerFiles)[0]

const CATEGORIES = [
  'Headphones',
  'Keyboards',
  'Mouse',
  'Accessories',
  'Gaming Controllers',
  'Wireless Headset',
  'Wireless Keyboard',
]

const TAGS = ['Computer', 'Console', 'Headphone', 'Keyboard', 'Mouse']

const EXCERPT =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus faucibus venenatis ex, et ullamcorper nisi molestie ut. Nullam accumsan id nisi vel convallis. Sed dui risus, ullamcorper vitae aliquet vitae, feugiat in neque. Praesent egestas ligula velit, sed malesuada erat interdum vitae. Aliquam pretium nisi sed turpis posuere pharetra. Suspe...'

const POSTS = [
  { title: 'Level Up Your Setup Essential Gear for Competitive Gaming', image: blogMouse },
  { title: 'Ultimate Guide to Choosing the Best Gaming Gear for Every Gamer', image: blogHeadphone },
  { title: 'The Impact of High-Quality Headsets on Your Gaming Experience', image: blogKeyboard },
  { title: 'Essential Gear for Aspiring Content Creators', image: blogControllers },
  { title: 'The Emerging Trend of Sleek and Stylish Gaming Gear Designs', image: blogKeyboard },
  { title: 'How to Choose the Perfect Gaming Mouse for Your Playstyle', image: blogMouse },
  { title: 'Wireless vs Wired Controllers Which One Wins the Game', image: blogControllers },
  { title: 'Building the Ultimate RGB Gaming Desk Setup', image: blogKeyboard },
  { title: 'Top Gaming Headsets Worth Upgrading To This Year', image: blogHeadphone },
]

const PER_PAGE = 3
const DATE = 'August 03 2024'
const AUTHOR = 'Vinova Theme'

const shorten = (t) => (t.length > 55 ? `${t.slice(0, 52)}...` : t)

/* sizes are taken from the screenshots (1917px wide): 1b = 1px there, and scales with the screen */
const b = (n) => `calc(${n} * var(--b))`

const styles = `
@import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@500;600;700;800&family=Poppins:wght@400;500;600;700&display=swap');

.gx-bp {
  --b: clamp(0.5px, 0.05216vw, 1.05px);
  width: 100%;
  background: #fff;
  font-family: 'Poppins', sans-serif;
  color: #111;
  padding-bottom: ${b(181)};
}

/* ---------- title + breadcrumb ---------- */
.gx-bp-head {
  box-sizing: border-box;
  height: ${b(431)};
  padding-top: ${b(184)};
  text-align: center;
}

.gx-bp-title {
  margin: 0;
  font-family: 'GxDisplay', 'Orbitron', sans-serif;
  font-weight: 800;
  font-size: ${b(34)};
  line-height: 1;
  text-transform: uppercase;
  color: #111;
}

.gx-bp-crumbs {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${b(13)};
  margin-top: ${b(10)};
  font-size: ${b(13.5)};
  font-weight: 500;
  line-height: ${b(21)};
}

.gx-bp-crumbs a { color: inherit; text-decoration: none; }
.gx-bp-crumbs a:hover { color: #d946ef; }
.gx-bp-crumbs i { width: ${b(6)}; height: ${b(6)}; border-radius: 50%; background: #111; }

/* ---------- two columns ---------- */
.gx-bp-wrap {
  display: flex;
  align-items: flex-start;
  gap: ${b(67)};
  width: ${b(1587)};
  margin: 0 auto;
}

.gx-bp-side { flex: 0 0 ${b(397)}; width: ${b(397)}; }
.gx-bp-main { flex: 1 1 auto; min-width: 0; }

/* ---------- sidebar: categories ---------- */
.gx-bp-cats { margin-bottom: ${b(45)}; }

.gx-bp-cats-head {
  display: flex;
  align-items: flex-start;
  box-sizing: border-box;
  height: ${b(78)};
  padding: ${b(22)} 0 0 ${b(45)};
  border-radius: ${b(14)} ${b(14)} 0 0;
  background: #1c1c1e;
  color: #fff;
}

.gx-bp-cats-head svg { width: ${b(17)}; height: ${b(17)}; margin-top: ${b(2)}; }

.gx-bp-cats-head h3 {
  margin: 0 0 0 ${b(28)};
  font-family: 'Orbitron', sans-serif;
  font-weight: 600;
  font-size: ${b(21)};
  line-height: ${b(22)};
  text-transform: uppercase;
}

.gx-bp-cats-body {
  position: relative;
  margin: ${b(-14)} 0 0;
  padding: ${b(30)} 0 ${b(31)} ${b(46)};
  border-radius: ${b(14)};
  background: #f1f1f1;
  list-style: none;
}

.gx-bp-cats-body li {
  display: flex;
  align-items: center;
  height: ${b(40.5)};
  font-family: 'Orbitron', sans-serif;
  font-weight: 500;
  font-size: ${b(14.5)};
  cursor: pointer;
  transition: color 0.2s ease;
}

.gx-bp-cats-body li:hover { color: #d946ef; }

.gx-bp-cats-body li::before {
  content: '';
  flex: 0 0 auto;
  width: ${b(8)};
  height: ${b(8)};
  margin-right: ${b(29)};
  border: 1px solid #9a9a9e;
  border-radius: 50%;
}

/* ---------- sidebar: search ---------- */
.gx-bp-search {
  margin-bottom: ${b(46)};
  padding: ${b(34)};
  border-radius: ${b(14)};
  background: #f1f1f1;
}

.gx-bp-search form {
  position: relative;
  display: flex;
  align-items: center;
  box-sizing: border-box;
  height: ${b(56)};
  border: 1.5px solid #111;
  border-radius: 999px;
  background: #fff;
}

.gx-bp-search input {
  flex: 1;
  min-width: 0;
  height: 100%;
  padding: 0 ${b(64)} 0 ${b(23)};
  border: none;
  outline: none;
  background: none;
  font-family: 'Poppins', sans-serif;
  font-size: ${b(12)};
  color: #111;
}

.gx-bp-search input::placeholder {
  font-size: ${b(11)};
  text-transform: uppercase;
  letter-spacing: 0.02em;
  color: #555;
}

.gx-bp-search button {
  position: absolute;
  top: 50%;
  right: ${b(4)};
  width: ${b(46)};
  height: ${b(46)};
  transform: translateY(-50%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  border: none;
  border-radius: 50%;
  background: #1c1c1e;
  color: #fff;
  box-shadow: 0 0 0 ${b(2.5)} #fff, 0 0 0 ${b(3.5)} #1c1c1e;
  cursor: pointer;
}

.gx-bp-search button svg { width: ${b(15)}; height: ${b(15)}; }

/* ---------- sidebar: cards ---------- */
.gx-bp-card {
  box-sizing: border-box;
  margin-bottom: ${b(46)};
  padding: 0 ${b(29)} ${b(44)};
  border: 1px solid #ececec;
  border-radius: ${b(14)};
  background: #fff;
}

.gx-bp-card-title {
  margin: 0 0 ${b(45)};
  padding: ${b(24)} 0 ${b(11)};
  border-bottom: 1px solid #ececec;
  font-family: 'Orbitron', sans-serif;
  font-weight: 500;
  font-size: ${b(22)};
  line-height: ${b(30)};
  text-transform: uppercase;
  color: #111;
}

.gx-bp-recent { display: flex; flex-direction: column; gap: ${b(45.5)}; }

.gx-bp-recent a {
  display: flex;
  align-items: flex-start;
  gap: ${b(19)};
  color: inherit;
  text-decoration: none;
}

.gx-bp-recent img {
  flex: 0 0 ${b(125)};
  width: ${b(125)};
  height: ${b(125)};
  border-radius: ${b(6)};
  object-fit: cover;
}

.gx-bp-recent-date {
  display: flex;
  align-items: center;
  gap: ${b(7)};
  margin: ${b(2)} 0 ${b(5)};
  font-size: ${b(11)};
  font-weight: 500;
  line-height: ${b(16)};
  text-transform: uppercase;
  color: #a6a6aa;
}

.gx-bp-recent-date svg { width: ${b(12)}; height: ${b(12)}; }

.gx-bp-recent-name {
  margin: 0;
  font-size: ${b(15.5)};
  font-weight: 700;
  line-height: ${b(23.5)};
  color: #000;
  transition: color 0.2s ease;
}

.gx-bp-recent a:hover .gx-bp-recent-name { color: #d946ef; }

.gx-bp-card.is-tags { padding-bottom: ${b(33)}; }

.gx-bp-tags { display: flex; flex-wrap: wrap; gap: ${b(11)} ${b(13)}; }

.gx-bp-tags button {
  height: ${b(37)};
  padding: 0 ${b(16)};
  border: none;
  border-radius: ${b(3)};
  background: #f1f1f1;
  font-family: inherit;
  font-size: ${b(13)};
  font-weight: 600;
  color: #111;
  cursor: pointer;
  transition: background 0.2s ease, color 0.2s ease;
}

.gx-bp-tags button:hover { background: #1c1c1e; color: #fff; }

.gx-bp-banner {
  display: block;
  width: 100%;
  height: ${b(508)};
  border-radius: ${b(14)};
  object-fit: cover;
}

/* ---------- posts ---------- */
.gx-bp-posts { display: flex; flex-direction: column; gap: ${b(68)}; }

.gx-bp-post { animation: gx-bp-in 0.35s ease; }

@keyframes gx-bp-in { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: none; } }

.gx-bp-post-img {
  display: block;
  width: 100%;
  height: ${b(636)};
  border-radius: ${b(16)};
  object-fit: cover;
}

.gx-bp-post-title {
  margin: ${b(23)} 0 ${b(13)};
  font-family: 'Orbitron', sans-serif;
  font-weight: 500;
  font-size: ${b(19)};
  line-height: ${b(28)};
  text-transform: uppercase;
  color: #000;
}

.gx-bp-post-title a { color: inherit; text-decoration: none; transition: color 0.2s ease; }
.gx-bp-post-title a:hover { color: #d946ef; }

.gx-bp-meta {
  display: flex;
  align-items: center;
  gap: ${b(8)};
  padding-bottom: ${b(20)};
  border-bottom: 1px solid #e8e8ea;
  font-size: ${b(12)};
  font-weight: 600;
  line-height: ${b(18)};
  text-transform: uppercase;
  color: #bdbdc1;
}

.gx-bp-meta svg { width: ${b(13)}; height: ${b(13)}; }
.gx-bp-meta i { width: 1px; height: ${b(11)}; margin: 0 ${b(5)}; background: #d8d8dc; }

.gx-bp-excerpt {
  margin: ${b(28)} 0 ${b(27)};
  font-size: ${b(15.5)};
  line-height: ${b(23.5)};
  color: #111;
}

.gx-bp-more {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: ${b(141)};
  height: ${b(57)};
  border: none;
  border-radius: 999px;
  background: #1c1c1e;
  font-family: inherit;
  font-size: ${b(16)};
  font-weight: 500;
  color: #fff;
  cursor: pointer;
  transition: background 0.25s ease;
}

.gx-bp-more:hover { background: linear-gradient(90deg, #d946ef, #ec4899); }

.gx-bp-empty {
  padding: ${b(60)} 0;
  font-size: ${b(18)};
  text-align: center;
  color: #666;
}

/* ---------- pagination ---------- */
.gx-bp-pages {
  display: flex;
  justify-content: center;
  gap: ${b(17)};
  margin-top: ${b(111)};
}

.gx-bp-pages button {
  width: ${b(52)};
  height: ${b(52)};
  padding: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1.5px solid transparent;
  border-radius: 50%;
  background: #ececee;
  font-family: inherit;
  font-size: ${b(13)};
  font-weight: 700;
  color: #111;
  cursor: pointer;
  transition: background 0.2s ease, color 0.2s ease, border-color 0.2s ease;
}

.gx-bp-pages button svg { width: ${b(14)}; height: ${b(14)}; }

.gx-bp-pages button.is-num { background: #fff; border-color: #e2e2e5; }

.gx-bp-pages button.is-num:hover,
.gx-bp-pages button.is-num.is-active {
  background: #ff4fa3;
  border-color: #ff4fa3;
  color: #fff;
}

.gx-bp-pages button.is-arrow:hover { background: #1c1c1e; color: #fff; }

/* ---------- tablet / phone ---------- */
@media (max-width: 900px) {
  .gx-bp { --b: 0.8px; }
  .gx-bp-head { height: auto; padding: 60px 0 40px; }
  .gx-bp-title { font-size: 28px; }
  .gx-bp-wrap { flex-direction: column-reverse; width: auto; padding: 0 16px; gap: 40px; }
  .gx-bp-side { flex: none; width: 100%; }
  .gx-bp-main { width: 100%; }
  .gx-bp-post-img { height: auto; aspect-ratio: 16 / 10; }
  .gx-bp-post-title { font-size: 17px; line-height: 1.4; }
  .gx-bp-excerpt { font-size: 14px; line-height: 1.6; }
  .gx-bp-more { width: 130px; height: 50px; font-size: 15px; }
  .gx-bp-pages button { width: 44px; height: 44px; font-size: 13px; }
  .gx-bp-card, .gx-bp-search, .gx-bp-cats { margin-bottom: 24px; }
}
`

/* ------------------------------------------------------------------ */
/* Icons                                                               */
/* ------------------------------------------------------------------ */

const FilterIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
    <path d="M3 6h18M3 12h12M3 18h6" />
  </svg>
)

const SearchIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
    <circle cx="10.5" cy="10.5" r="6.5" />
    <path d="m15.5 15.5 5.5 5.5" />
  </svg>
)

const CalendarIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3.5" y="4.5" width="17" height="16" rx="2" />
    <path d="M3.5 9.5h17M8 2.5v4M16 2.5v4M7.5 13.5h3" />
  </svg>
)

const UserIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <circle cx="12" cy="7.5" r="4" />
    <path d="M4 21c.5-4.4 3.6-6.6 8-6.6s7.5 2.2 8 6.6z" />
  </svg>
)

const Chevron = ({ dir }) => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d={dir === 'left' ? 'M10 3 5 8l5 5' : 'm6 3 5 5-5 5'} />
  </svg>
)

/* built-in stand-in for the "Blog Banner" photo */
const BannerPlaceholder = () => (
  <svg className="gx-bp-banner" viewBox="0 0 338 508" preserveAspectRatio="xMidYMid slice" aria-label="Blog banner">
    <defs>
      <linearGradient id="gx-bp-leather" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#a8694a" />
        <stop offset="1" stopColor="#6b3d2a" />
      </linearGradient>
    </defs>
    <rect width="338" height="508" fill="url(#gx-bp-leather)" />
    <path d="M62 300V196a107 107 0 0 1 214 0v104" fill="none" stroke="#eceff1" strokeWidth="22" strokeLinecap="round" />
    <rect x="42" y="262" width="44" height="120" rx="22" fill="#f3f4f6" />
    <rect x="252" y="262" width="44" height="120" rx="22" fill="#f3f4f6" />
    <rect x="124" y="214" width="90" height="190" rx="10" fill="#1d1f23" />
    <rect x="131" y="226" width="76" height="150" fill="#2f5d6e" />
    <path d="M169 404v70" stroke="#f3f4f6" strokeWidth="3" />
  </svg>
)

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */


const BlogPage = () => {
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState("");
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const wrapRef = useRef(null);

  const PER_PAGE = 3;

  // Fetch blogs from backend
  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch("http://localhost:5000/api/blogs");

        if (!response.ok) {
          throw new Error("Unable to fetch blogs");
        }

        const data = await response.json();

        const blogList = Array.isArray(data) ? data : [];

        const activeBlogs = blogList.filter(
          (blog) => blog.status?.toLowerCase() === "active"
        );

        setBlogs(activeBlogs);
        setPage(1);
      } catch (err) {
        console.error("Blog Fetch Error:", err);
        setError("Unable to load blogs. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  // Search blogs
  const filtered = blogs.filter((blog) =>
    blog.title?.toLowerCase().includes(query.trim().toLowerCase())
  );

  // Pagination
  const pages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const current = Math.min(page, pages);

  const visible = filtered.slice(
    (current - 1) * PER_PAGE,
    current * PER_PAGE
  );

  const goTo = (n) => {
    const nextPage = Math.min(pages, Math.max(1, n));
    setPage(nextPage);

    const top = wrapRef.current?.getBoundingClientRect().top;

    if (top !== undefined) {
      window.scrollTo({
        top: window.scrollY + top - 40,
        behavior: "smooth",
      });
    }
  };

  const formatDate = (date) => {
    if (!date) return "Recently published";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <section className="gx-bp">
      <style>{styles}</style>

      <div className="gx-bp-head">
        <h1 className="gx-bp-title">News</h1>

        <div className="gx-bp-crumbs">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigate("/");
            }}
          >
            Home
          </a>
          <i />
          <span>News</span>
        </div>
      </div>

      <div className="gx-bp-wrap" ref={wrapRef}>
        {/* Sidebar */}
        <aside className="gx-bp-side">

          <div className="gx-bp-cats">
            <div className="gx-bp-cats-head">
              <FilterIcon />
              <h3>Categories</h3>
            </div>

            <ul className="gx-bp-cats-body">
              {CATEGORIES.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>

          {/* Search */}
          <div className="gx-bp-search">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setPage(1);
              }}
            >
              <input
                type="text"
                placeholder="Search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setPage(1);
                }}
                aria-label="Search articles"
              />

              <button type="submit" aria-label="Search">
                <SearchIcon />
              </button>
            </form>
          </div>


          {/* Recent Posts */}
          <div className="gx-bp-card">
            <h3 className="gx-bp-card-title">Recent Post</h3>

            <div className="gx-bp-recent">
              {blogs.slice(0, 3).map((blog, index) => {
                const fallbackImages = [
                  blogMouse,
                  blogHeadphone,
                  blogKeyboard,
                ];

                return (
                  <a
                    href={`/blogs/news/${blog.id}`}
                    key={blog.id}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(`/blogs/news/${blog.id}`);
                    }}
                  >
                    <img
                      src={blog.image_url || fallbackImages[index]}
                      alt={blog.title}
                    />

                    <div>
                      <div className="gx-bp-recent-date">
                        <CalendarIcon />
                        {formatDate(blog.created_at)}
                      </div>

                      <h4 className="gx-bp-recent-name">
                        {shorten(blog.title || "")}
                      </h4>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Blog Tags */}
          <div className="gx-bp-card is-tags">
            <h3 className="gx-bp-card-title">Blog Tags</h3>

            <div className="gx-bp-tags">
              {TAGS.map((t) => (
                <button key={t} type="button">
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Blog Banner */}
          <div className="gx-bp-card" style={{ marginBottom: 0 }}>
            <h3 className="gx-bp-card-title">Blog Banner</h3>

            {bannerImage ? (
              <img
                className="gx-bp-banner"
                src={bannerImage}
                alt="Blog banner"
              />
            ) : (
              <BannerPlaceholder />
            )}
          </div>
        </aside>

        {/* Blog Posts */}
        <main className="gx-bp-main">
          {loading ? (
            <p className="gx-bp-empty">Loading blogs...</p>
          ) : error ? (
            <p className="gx-bp-empty">{error}</p>
          ) : (
            <>
              <div className="gx-bp-posts" key={`${current}-${query}`}>
                {visible.length === 0 && (
                  <p className="gx-bp-empty">No articles found.</p>
                )}

                {visible.map((blog) => (
                  <article className="gx-bp-post" key={blog.id}>
                    {blog.image_url && (
                      <img
                        className="gx-bp-post-img"
                        src={blog.image_url || blogKeyboard}
                        alt={blog.title}
                      />
                    )}

                    <h2 className="gx-bp-post-title">
                      <a
                        href={`/blogs/news/${blog.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          navigate(`/blogs/news/${blog.id}`);
                        }}
                      >
                        {blog.title}
                      </a>
                    </h2>

                    <div className="gx-bp-meta">
                      <CalendarIcon />
                      {formatDate(blog.created_at)}
                      <i />
                      <UserIcon />
                      Vinova Theme
                    </div>

                    <p className="gx-bp-excerpt">
                      {blog.excerpt || blog.content?.slice(0, 300)}
                    </p>

                    <button
                      className="gx-bp-more"
                      onClick={() =>
                        navigate(`/blogs/news/${blog.id}`)
                      }
                    >
                      Read More
                    </button>
                  </article>
                ))}
              </div>

              {visible.length > 0 && (
                <div className="gx-bp-pages">
                  <button
                    className="is-arrow"
                    onClick={() => goTo(current - 1)}
                    aria-label="Previous page"
                  >
                    <Chevron dir="left" />
                  </button>

                  {Array.from(
                    { length: pages },
                    (_, i) => i + 1
                  ).map((n) => (
                    <button
                      key={n}
                      className={`is-num ${n === current ? "is-active" : ""
                        }`}
                      onClick={() => goTo(n)}
                    >
                      {n}
                    </button>
                  ))}

                  <button
                    className="is-arrow"
                    onClick={() => goTo(current + 1)}
                    aria-label="Next page"
                  >
                    <Chevron dir="right" />
                  </button>
                </div>
              )}
            </>
          )}
        </main>
      </div>
    </section>
  );
};

export default BlogPage;