import { useEffect, useState } from 'react'
import axios from "axios";
import { addToCart, toggleWishlist, inWishlist, useCart, usePath } from './Cart'
import Wishlist from './Wishlist'
import BlogPage from './blog'

import storyImage from './assets/images/headphone-1.webp'
import categoryKeyboards from './assets/images/keyboards.webp'
import categoryMouse from './assets/images/mouse.webp'
import categoryHeadphones from './assets/images/headphone-2.webp'
import categoryControllers from './assets/images/controllers.webp'

import bannerController from './assets/images/vortex-reaper.webp'
import bannerHeadphones from './assets/images/quantum pro.webp'

import productPulsar from './assets/images/board.webp'
import productPhantom from './assets/images/mouse-2.webp'
import productGalaxy from './assets/images/keyborad-2.webp'
import productAurora from './assets/images/lightb.webp'

import dealsHeadphone from './assets/images/whiteh.webp'

import headphone from './assets/images/navbar-headphone.webp'

import arrivalMouse1 from './assets/images/mouse-2.webp'
import arrivalMouse2 from './assets/images/mouse-5.webp'
import arrivalMouse3 from './assets/images/mouse-3.webp'
import arrivalMouse4 from './assets/images/mouse-4.webp'

import brand1 from './assets/images/m1.webp'
import brand2 from './assets/images/m2.webp'
import brand3 from './assets/images/m3.webp'
import brand4 from './assets/images/m4.webp'
import brand5 from './assets/images/m5.webp'
import brand6 from './assets/images/m6.webp'
import brand7 from './assets/images/m7.webp'
import brand8 from './assets/images/m8.webp'
import brand9 from './assets/images/m9.webp'

import review1 from './assets/images/CR-1.webp'
import review2 from './assets/images/CR-2.webp'
import review3 from './assets/images/CR-3.webp'
import review4 from './assets/images/CR-4.webp'
import review5 from './assets/images/CR-5.webp'
import controllerImage from './assets/images/Controller.webp'
import blogMouse from './assets/images/blog-mouse.webp'
import blogHeadphone from './assets/images/blog-headphone.webp'
import blogKeyboard from './assets/images/blog-keyboard.webp'
import blogControllers from './assets/images/blog-controllers.webp'

const imgUrl = (url) =>
  !url ? "" : url.startsWith("http") ? url : `http://localhost:5000${url}`;

const SLIDES = [
  {
    title: ['Elevate Your Experience', 'With Top-Tier Gaming Gear'],
    text: 'Discover the Cutting-Edge Gear That Will Revolutionize Your Gaming Journey',
    cta: 'Shop The Collection',
    watermark: 'HEADPHONES',
    image: headphone,
  },
  {
    title: ['Elevate Your Experience', 'With Top-Tier Gaming Gear'],
    text: 'Discover the Cutting-Edge Gear That Will Revolutionize Your Gaming Journey',
    cta: 'Shop The Collection',
    watermark: 'HEADPHONES',
    image: headphone,
  },
  {
    title: ['Elevate Your Experience', 'With Top-Tier Gaming Gear'],
    text: 'Discover the Cutting-Edge Gear That Will Revolutionize Your Gaming Journey',
    cta: 'Shop The Collection',
    watermark: 'HEADPHONES',
    image: headphone,
  },
]

const styles = `
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600&display=swap');

@font-face {
  font-family: 'GxDisplay';
  font-weight: 400 900;
  font-display: swap;
}

/* sizes are based on the 1905px-wide design and scale with the screen width (vw) */
.gx-hero {
  position: relative;
  width: 100%;
  height: 100vh;
  min-height: 36.7vw;
  overflow: hidden;
  background: #1c1c1e;
  color: #fff;
  font-family: 'Poppins', sans-serif;
}

.gx-hero-slide {
  position: absolute;
  inset: 0;
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.6s ease, visibility 0.6s ease;
}

.gx-hero-slide.is-active {
  opacity: 1;
  visibility: visible;
}

.gx-hero-watermark {
  position: absolute;
  top: 51.5%;
  left: 49%;
  transform: translateY(-50%);
  font-family: 'GxDisplay', 'Orbitron', sans-serif;
  font-weight: 700;
  font-size: 14.4vw;
  line-height: 1;
  letter-spacing: 0;
  white-space: nowrap;
  color: #2b2b2d;
  user-select: none;
  pointer-events: none;
}

.gx-hero-image {
  position: absolute;
  top: 49.6%;
  left: 74.8%;
  height: 79%;
  width: auto;
  transform: translate(-50%, -50%);
  object-fit: contain;
}

.gx-hero-content {
  position: absolute;
  top: 50%;
  left: 9.4vw;
  transform: translateY(-46%);
  max-width: 41vw;
}

.gx-hero-title {
  margin: 0 0 1.15vw;
  font-family: 'GxDisplay', 'Orbitron', sans-serif;
  font-weight: 500;
  font-size: 2.645vw;
  line-height: 3.94vw;
  color: #fff;
}

.gx-hero-title span {
  display: block;
}

.gx-hero-text {
  margin: 0 0 1.68vw;
  font-size: 0.985vw;
  font-weight: 400;
  line-height: 1.5;
  color: #fff;
}

.gx-hero-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.68vw;
  height: 3.36vw;
  padding: 0 1.2vw;
  border: none;
  border-radius: 40px;
  background: linear-gradient(90deg, #d946ef 0%, #ec4899 100%);
  color: #fff;
  font-family: 'Poppins', sans-serif;
  font-size: 0.924vw;
  font-weight: 500;
  cursor: pointer;
  text-decoration: none;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.gx-hero-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(217, 70, 239, 0.35);
}

.gx-hero-controls {
  position: absolute;
  left: 5vw;
  bottom: 1vw;
  display: flex;
  align-items: center;
  gap: 24px;
}

.gx-hero-arrow {
  display: flex;
  background: none;
  border: none;
  padding: 0;
  color: #fff;
  cursor: pointer;
}

.gx-hero-dots {
  display: flex;
  align-items: center;
  gap: 13px;
}

.gx-hero-dot {
  width: 10px;
  height: 10px;
  padding: 0;
  border: none;
  border-radius: 50%;
  background: #fff;
  cursor: pointer;
  transition: background 0.2s ease;
}

.gx-hero-dot.is-active {
  background: #ec4899;
}
`

const Hero = () => {
  const [current, setCurrent] = useState(0)
  const total = SLIDES.length

  const next = () => setCurrent((c) => (c + 1) % total)
  const prev = () => setCurrent((c) => (c - 1 + total) % total)

  useEffect(() => {
    const id = setInterval(() => {
      setCurrent((c) => (c + 1) % total)
    }, 5000)

    return () => clearInterval(id)
  }, [total])

  return (
    <section className="gx-hero">
      <style>{styles}</style>

      {SLIDES.map((slide, i) => (
        <div key={i} className={`gx-hero-slide ${i === current ? 'is-active' : ''}`}>
          <span className="gx-hero-watermark">{slide.watermark}</span>
          <img className="gx-hero-image" src={slide.image} alt="" />

          <div className="gx-hero-content">
            <h1 className="gx-hero-title">
              {slide.title.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </h1>
            <p className="gx-hero-text">{slide.text}</p>
            <a href="#" className="gx-hero-btn">
              {slide.cta}
              <svg width="20" height="14" viewBox="0 0 20 14" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
                <path d="M1 7h17M12 1l6 6-6 6" />
              </svg>
            </a>
          </div>
        </div>
      ))}

      <div className="gx-hero-controls">
        <button className="gx-hero-arrow" onClick={prev} aria-label="Previous slide">
          <svg width="16" height="26" viewBox="0 0 16 26" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
            <path d="M13 2 3 13l10 11" />
          </svg>
        </button>
        <div className="gx-hero-dots">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              className={`gx-hero-dot ${i === current ? 'is-active' : ''}`}
              onClick={() => setCurrent(i)}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
        <button className="gx-hero-arrow" onClick={next} aria-label="Next slide">
          <svg width="16" height="26" viewBox="0 0 16 26" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
            <path d="m3 2 10 11L3 24" />
          </svg>
        </button>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Features section (sits under the hero)                              */
/* ------------------------------------------------------------------ */

const iconStroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.4,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

const TruckIcon = () => (
  <svg width="68" height="68" viewBox="0 0 68 68" {...iconStroke}>
    <rect x="3" y="17" width="38" height="28" />
    <path d="M41 25h11l9 10v10H41" />
    <path d="M3 36h38" />
    <path d="M44 28h6l5 6h-11z" />
    <circle cx="14" cy="48" r="4.5" />
    <circle cx="52" cy="48" r="4.5" />
    <path d="M18.5 48H47.5" />
    <text x="22" y="31" fontSize="8.5" fill="currentColor" stroke="none" textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight="500" letterSpacing="1">
      FREE
    </text>
  </svg>
)

const ReturnIcon = () => (
  <svg width="68" height="68" viewBox="0 0 68 68" {...iconStroke}>
    <path d="M60 36a26 26 0 0 1-26 26" />
    <path d="M34 62A26 26 0 0 1 8 36" />
    <path d="M8 36A26 26 0 0 1 28 10.6" />
    <path d="M45 11.5A26 26 0 0 1 59 28" />
    <path d="M45 6l5 6-7 3" />
    <path d="M8 54l5-5-7-3" />
    <path d="M34 20 50 28.5v17L34 54 18 45.5v-17z" />
    <path d="M18 28.5 34 37l16-8.5" />
    <path d="M34 37v17" />
    <path d="M26 24.3 42 33" />
  </svg>
)

const PiggyIcon = () => (
  <svg width="68" height="68" viewBox="0 0 68 68" {...iconStroke}>
    <circle cx="34" cy="14" r="9" />
    <text x="34" y="18" fontSize="11" fill="currentColor" stroke="none" textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight="500">
      $
    </text>
    <path d="M22 32c-5 2-8 7-8 12 0 6 4 10 9 12v5h6v-3h10v3h6v-5c3-1 6-3 7-6h4v-9h-4c-1-3-3-5-6-6" />
    <path d="M22 32c3-2 7-3 12-3 6 0 10 2 13 5" />
    <path d="M43 28l2-6 6 4" />
    <path d="M52 40h5v7h-5" />
    <circle cx="46" cy="38" r="1" fill="currentColor" />
    <path d="M14 42c-4 0-6-3-5-6 1 3 4 3 6 2" />
    <path d="M26 40c2 2 8 2 11 0" />
  </svg>
)

const SupportIcon = () => (
  <svg width="68" height="68" viewBox="0 0 68 68" {...iconStroke}>
    <path d="M17 36V30a17 17 0 0 1 34 0v6" />
    <rect x="12" y="34" width="9" height="16" rx="4.5" />
    <rect x="47" y="34" width="9" height="16" rx="4.5" />
    <path d="M51.5 50c0 6-4 9-12 9" />
    <circle cx="36" cy="59" r="3.2" />
  </svg>
)

const FEATURES = [
  {
    Icon: TruckIcon,
    title: 'Free Shipping',
    text: 'Free Shipping to Make Your Shopping Experience Seamless.',
  },
  {
    Icon: ReturnIcon,
    title: 'Return Policy',
    text: 'Flexible Returns to Ensure a Positive Shopping Experience.',
  },
  {
    Icon: PiggyIcon,
    title: 'Save Money',
    text: 'Shop Smarter and Save Big with Our Money-Saving Solutions.',
  },
  {
    Icon: SupportIcon,
    title: 'Support 24/7',
    text: 'Unparalleled Support, Tailored to Your Needs 24 Hours a Day.',
  },
]

const featuresStyles = `
.gx-features {
  width: 100%;
  padding: 100px 0;
  background: #1f1f21;
  font-family: 'Poppins', sans-serif;
  color: #fff;
}

.gx-features-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  align-items: start;
  max-width: 1920px;
  margin: 0 auto;
  padding: 0 clamp(24px, 5vw, 94px);
}

.gx-feature {
  display: flex;
  align-items: flex-start;
  justify-content: center;
  gap: clamp(16px, 1.62vw, 31px);
}

.gx-feature-icon {
  flex: 0 0 auto;
  width: clamp(88px, 6.52vw, 125px);
  height: clamp(88px, 6.52vw, 125px);
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: #1c1c1e;
  color: #d946ef;
  box-shadow:
    0 0 28px 6px rgba(217, 70, 239, 0.16),
    0 0 60px 14px rgba(236, 72, 153, 0.1);
}

.gx-feature-icon svg {
  width: 54%;
  height: 54%;
}

/* body starts slightly above the circle so the 3-line text block is centred on it */
.gx-feature-body {
  flex: 0 1 245px;
  min-width: 0;
  margin-top: clamp(-11px, -0.57vw, -6px);
}

.gx-feature-title {
  margin: 0 0 clamp(10px, 0.94vw, 18px);
  font-size: clamp(19px, 1.3vw, 25px);
  font-weight: 500;
  line-height: 1.4;
  color: #fff;
}

.gx-feature-text {
  margin: 0;
  font-size: clamp(15px, 1.04vw, 20px);
  font-weight: 400;
  line-height: 1.5;
  color: #fff;
}

@media (max-width: 1100px) {
  .gx-features-grid {
    grid-template-columns: repeat(2, 1fr);
    row-gap: 56px;
  }
}

@media (max-width: 640px) {
  .gx-features {
    padding: 64px 0;
  }
  .gx-features-grid {
    grid-template-columns: 1fr;
  }
}
`

const Features = () => (
  <section className="gx-features">
    <style>{featuresStyles}</style>
    <div className="gx-features-grid">
      {FEATURES.map(({ Icon, title, text }) => (
        <div className="gx-feature" key={title}>
          <div className="gx-feature-icon">
            <Icon />
          </div>
          <div className="gx-feature-body">
            <h3 className="gx-feature-title">{title}</h3>
            <p className="gx-feature-text">{text}</p>
          </div>
        </div>
      ))}
    </div>
  </section>
)

/* ------------------------------------------------------------------ */
/* Our Story section (sits under the features)                         */
/* ------------------------------------------------------------------ */

const storyStyles = `
@import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@500;600;700&family=Poppins:wght@400;500;600&display=swap');

.gx-story {
  width: 100%;
  padding: 90px 0 130px;
  background: #1f1f21;
  font-family: 'Poppins', sans-serif;
  color: #fff;
}

.gx-story-grid {
  display: grid;
  grid-template-columns: 984fr 692fr;
  gap: clamp(20px, 1.95vw, 37px);
  max-width: 1920px;
  margin: 0 auto;
  padding: 0 clamp(24px, 4.95vw, 94px);
}

.gx-story-media {
  position: relative;
  aspect-ratio: 984 / 502;
  border-radius: 30px;
  overflow: hidden;
  background: #0d0d14;
}

.gx-story-media img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.gx-story-play {
  position: absolute;
  top: 50%;
  left: 50%;
  width: clamp(64px, 4.3vw, 82px);
  height: clamp(64px, 4.3vw, 82px);
  transform: translate(-50%, -50%);
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  border-radius: 50%;
  background: #fff;
  color: #ec4899;
  cursor: pointer;
  box-shadow: 0 0 0 14px rgba(255, 255, 255, 0.28);
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.gx-story-play:hover {
  transform: translate(-50%, -50%) scale(1.06);
  box-shadow: 0 0 0 18px rgba(255, 255, 255, 0.32);
}

.gx-story-card {
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 40px clamp(28px, 3.3vw, 62px);
  border-radius: 30px;
  background:
    radial-gradient(ellipse 60% 70% at 8% 100%, #2352c9 0%, rgba(35, 82, 201, 0) 100%),
    radial-gradient(ellipse 55% 65% at 100% 100%, #7a0a9c 0%, rgba(122, 10, 156, 0) 100%),
    radial-gradient(ellipse 60% 70% at 100% 0%, #e5007d 0%, rgba(229, 0, 125, 0) 100%),
    linear-gradient(115deg, #260a8c 0%, #3a0a96 35%, #8a0a96 70%, #b4078a 100%);
}

.gx-story-title {
  margin: 0 0 clamp(18px, 1.6vw, 30px);
  font-family: 'GxDisplay', 'Orbitron', sans-serif;
  font-weight: 600;
  font-size: clamp(36px, 2.85vw, 54px);
  line-height: 1.2;
  color: #fff;
}

.gx-story-text {
  max-width: 560px;
  margin: 0 0 clamp(24px, 2vw, 38px);
  font-size: clamp(16px, 1.1vw, 21px);
  font-weight: 400;
  line-height: 1.43;
  color: #fff;
}

.gx-story-link {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  width: fit-content;
  color: #fff;
  font-size: clamp(16px, 0.95vw, 18px);
  font-weight: 500;
  text-decoration: none;
}

.gx-story-link svg {
  transition: transform 0.2s ease;
}

.gx-story-link:hover svg {
  transform: translate(2px, -2px);
}

.gx-top-btn {
  position: fixed;
  right: 21px;
  bottom: 85px;
  z-index: 50;
  width: 46px;
  height: 46px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid #fff;
  border-radius: 50%;
  background: transparent;
  color: #fff;
  cursor: pointer;
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.25s ease, visibility 0.25s ease;
}

.gx-top-btn.is-visible {
  opacity: 1;
  visibility: visible;
}

@media (max-width: 1000px) {
  .gx-story {
    padding: 64px 0 90px;
  }
  .gx-story-grid {
    grid-template-columns: 1fr;
  }
  .gx-story-card {
    padding: 48px 32px;
  }
}
`

const OurStory = () => (
  <section className="gx-story">
    <style>{storyStyles}</style>
    <div className="gx-story-grid">
      <div className="gx-story-media">
        <img src={storyImage} alt="Gaming setup" />
        <button className="gx-story-play" aria-label="Play video">
          <svg width="22" height="24" viewBox="0 0 22 24" fill="currentColor">
            <path d="M3 2.6v18.8a1 1 0 0 0 1.5.9l15.7-9.4a1 1 0 0 0 0-1.7L4.5 1.7A1 1 0 0 0 3 2.6z" />
          </svg>
        </button>
      </div>

      <div className="gx-story-card">
        <h2 className="gx-story-title">Our Story</h2>
        <p className="gx-story-text">
          Driven by gaming passion, we craft the finest gear to empower players. Our unwavering
          innovation and user focus make us an integral part of the global gaming community.
        </p>
        <a href="#" className="gx-story-link">
          Read More
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M2 12 12 2M4.5 2H12v7.5" />
          </svg>
        </a>
      </div>
    </div>
  </section>
)

const ScrollToTop = () => {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 300)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <button
      className={`gx-top-btn ${show ? 'is-visible' : ''}`}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll to top"
    >
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m2.5 9 4.5-4.5L11.5 9" />
      </svg>
    </button>
  )
}

/* ------------------------------------------------------------------ */
/* Categories section (sits under Our Story)                           */
/* ------------------------------------------------------------------ */

// Images live in src/images/
const CATEGORIES = [
  {
    title: 'Keyboards',
    image: categoryKeyboards,
  },
  {
    title: 'Gaming Mouse',
    image: categoryMouse,
  },
  {
    title: 'Headphones',
    image: categoryHeadphones,
  },
  {
    title: 'Gaming Controllers',
    image: categoryControllers,
  },
]

const categoriesStyles = `
@import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@500;600;700&family=Poppins:wght@400;500;600&display=swap');

.gx-cats {
  width: 100%;
  padding: 40px 0 120px;
  background: #1f1f21;
  font-family: 'Poppins', sans-serif;
  color: #fff;
}

.gx-cats-title {
  margin: 0 0 clamp(40px, 4.45vw, 85px);
  text-align: center;
  text-transform: uppercase;
  font-family: 'GxDisplay', 'Orbitron', sans-serif;
  font-weight: 600;
  font-size: clamp(32px, 2.73vw, 52px);
  line-height: 1.2;
  color: #fff;
}

.gx-cats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: clamp(16px, 2vw, 38px);
  max-width: 1920px;
  margin: 0 auto;
  padding: 0 clamp(24px, 4.95vw, 94px);
}

.gx-cat {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  aspect-ratio: 401 / 305;
  padding: 0 clamp(20px, 1.95vw, 37px) clamp(22px, 1.9vw, 36px);
  border-radius: clamp(20px, 1.6vw, 30px);
  overflow: hidden;
  background: #1a1a1f;
  color: #fff;
  text-decoration: none;
  isolation: isolate;
}

.gx-cat img {
  position: absolute;
  inset: 0;
  z-index: -1;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.gx-cat:hover img {
  transform: scale(1.05);
}

.gx-cat-name {
  margin: 0 0 clamp(12px, 1.15vw, 22px);
  font-family: 'GxDisplay', 'Orbitron', sans-serif;
  font-weight: 500;
  font-size: clamp(18px, 1.3vw, 25px);
  line-height: 1.45;
  color: #fff;
}

.gx-cat-link {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  width: fit-content;
  font-size: clamp(15px, 1.02vw, 19px);
  font-weight: 400;
  line-height: 30px;
  color: #e052f0;
}

.gx-cat-link svg {
  transition: transform 0.2s ease;
}

.gx-cat:hover .gx-cat-link svg {
  transform: translateX(4px);
}

@media (max-width: 1000px) {
  .gx-cats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 560px) {
  .gx-cats-grid {
    grid-template-columns: 1fr;
  }
}
`

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  const categoryImages = {
    keyboard: categoryKeyboards,
    mouse: categoryMouse,
    headphone: categoryHeadphones,
    controller: categoryControllers,
  };

  const getCategoryImage = (name = "") => {
    const value = name.toLowerCase();

    if (value.includes("keyboard")) return categoryImages.keyboard;
    if (value.includes("mouse")) return categoryImages.mouse;
    if (value.includes("headphone") || value.includes("headset")) {
      return categoryImages.headphone;
    }
    if (value.includes("controller")) return categoryImages.controller;

    return categoryKeyboards;
  };

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const { data } = await axios.get(
          "http://localhost:5000/api/categories"
        );

        setCategories(
          (Array.isArray(data) ? data : []).filter(
            (category) => category.status?.toLowerCase() === "active"
          )
        );
      } catch (error) {
        console.error("Failed to load categories:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  return (
    <section className="gx-cats">
      <style>{categoriesStyles}</style>

      <h2 className="gx-cats-title">Categories</h2>

      <div className="gx-cats-grid">
        {loading ? (
          <p>Loading categories...</p>
        ) : categories.length === 0 ? (
          <p>No categories available.</p>
        ) : (
          categories.map((category) => (
            <a
              href="#"
              className="gx-cat"
              key={category.id}
              onClick={(e) => e.preventDefault()}
            >
              <img
                src={getCategoryImage(category.name)}
                alt={category.name}
              />

              <h3 className="gx-cat-name">{category.name}</h3>

              <span className="gx-cat-link">
                Shop Now
                <svg
                  width="15"
                  height="12"
                  viewBox="0 0 15 12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M1 6h12.5M9 1.5 13.5 6 9 10.5" />
                </svg>
              </span>
            </a>
          ))
        )}
      </div>
    </section>
  );
};

/* ------------------------------------------------------------------ */
/* Banners section (sits under Categories)                             */
/* ------------------------------------------------------------------ */

// Images live in src/images/
const BANNERS = [
  {
    title: 'Vortex Reaper',
    text: 'Unparalleled Precision and Control for the Ultimate Gaming Edge',
    cta: 'Buy Now',
    image: bannerController,
  },
  {
    title: 'Quantum Pro',
    text: 'The Quantum Pro Redefines Immersive Gaming Audio',
    cta: 'Buy Now',
    image: bannerHeadphones,
  },
]

const bannersStyles = `
@import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@500;600;700&family=Poppins:wght@400;500;600&display=swap');

.gx-banners {
  width: 100%;
  padding: 55px 0 120px;
  background: #1f1f21;
  font-family: 'Poppins', sans-serif;
  color: #fff;
}

.gx-banners-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: clamp(20px, 1.95vw, 37px);
  max-width: 1920px;
  margin: 0 auto;
  padding: 0 clamp(24px, 4.95vw, 94px);
}

.gx-banner {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  aspect-ratio: 838 / 520;
  padding: 0 clamp(24px, 2.6vw, 50px) clamp(24px, 2.1vw, 40px);
  border-radius: clamp(20px, 1.6vw, 30px);
  overflow: hidden;
  background: #0d1117;
  color: #fff;
  text-decoration: none;
  isolation: isolate;
}

.gx-banner img {
  position: absolute;
  inset: 0;
  z-index: -2;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s ease;
}

.gx-banner:hover img {
  transform: scale(1.04);
}

/* soft shade so the text stays readable */
.gx-banner::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.5) 0%, rgba(0, 0, 0, 0) 55%);
  pointer-events: none;
}

.gx-banner-title {
  margin: 0 0 clamp(8px, 1vw, 19px);
  font-family: 'GxDisplay', 'Orbitron', sans-serif;
  font-weight: 500;
  font-size: clamp(30px, 2.84vw, 54px);
  line-height: 1.3;
  color: #fff;
}

.gx-banner-text {
  margin: 0 0 clamp(8px, 0.9vw, 17px);
  font-size: clamp(14px, 0.9vw, 17px);
  font-weight: 500;
  line-height: 30px;
  color: #fff;
}

.gx-banner-cta {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  width: fit-content;
  font-size: clamp(14px, 0.9vw, 17px);
  font-weight: 500;
  line-height: 30px;
  color: #fff;
  transition: color 0.2s ease;
}

.gx-banner-cta svg {
  transition: transform 0.2s ease;
}

.gx-banner:hover .gx-banner-cta {
  color: #e052f0;
}

.gx-banner:hover .gx-banner-cta svg {
  transform: translateX(4px);
}

@media (max-width: 900px) {
  .gx-banners-grid {
    grid-template-columns: 1fr;
  }
}
`

const Banners = () => (
  <section className="gx-banners">
    <style>{bannersStyles}</style>
    <div className="gx-banners-grid">
      {BANNERS.map(({ title, text, cta, image }) => (
        <a href="#" className="gx-banner" key={title}>
          <img src={image} alt="" />
          <h3 className="gx-banner-title">{title}</h3>
          <p className="gx-banner-text">{text}</p>
          <span className="gx-banner-cta">
            {cta}
            <svg width="15" height="12" viewBox="0 0 15 12" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
              <path d="M1 6h12.5M9 1.5 13.5 6 9 10.5" />
            </svg>
          </span>
        </a>
      ))}
    </div>
  </section>
)

/* ------------------------------------------------------------------ */
/* Top Rated Products section (sits under Banners)                     */
/* ------------------------------------------------------------------ */

const StarIcon = ({ filled }) => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill={filled ? '#fbbf24' : '#9a9aa0'}>
    <path d="m12 1.8 3 6.6 7.2.8-5.4 4.9 1.5 7.1L12 17.5 5.7 21.2l1.5-7.1L1.8 9.2 9 8.4z" />
  </svg>
)

const actionIconProps = {
  width: 22,
  height: 22,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

const topRatedStyles = `
@import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@500;600;700&family=Poppins:wght@400;500;600&display=swap');

.gx-top {
  width: 100%;
  padding: 20px 0 120px;
  background: #1f1f21;
  font-family: 'Poppins', sans-serif;
  color: #fff;
  text-align: center;
}

.gx-top-title {
  margin: 0 0 clamp(12px, 1.1vw, 22px);
  font-family: 'GxDisplay', 'Orbitron', sans-serif;
  font-weight: 600;
  font-size: clamp(30px, 2.62vw, 50px);
  line-height: 1.25;
  color: #fff;
}

.gx-top-sub {
  margin: 0 0 clamp(40px, 3.9vw, 75px);
  font-size: clamp(15px, 1.1vw, 21px);
  font-weight: 400;
  line-height: 1.5;
  color: #fff;
}

.gx-top-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: clamp(16px, 2vw, 38px);
  max-width: 1920px;
  margin: 0 auto;
  padding: 0 clamp(24px, 4.95vw, 94px);
}

.gx-prod {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 12px 12px clamp(36px, 3.5vw, 68px);
  border-radius: clamp(20px, 1.6vw, 30px);
  background: #262529;
  border: 1px solid transparent;
  transition: border-color 0.3s ease, box-shadow 0.3s ease;
}

.gx-prod:hover {
  border-color: rgba(217, 70, 239, 0.35);
  box-shadow: 0 0 34px rgba(217, 70, 239, 0.22), 0 0 60px rgba(236, 72, 153, 0.12);
}

.gx-prod-img {
  width: 100%;
  aspect-ratio: 1 / 1;
  object-fit: contain;
  margin-bottom: clamp(6px, 0.7vw, 12px);
}

.gx-prod-name {
  margin: 0 0 clamp(12px, 1.2vw, 22px);
  font-size: clamp(16px, 1.26vw, 24px);
  font-weight: 500;
  line-height: 1.5;
  color: #fff;
}

.gx-prod-stars {
  display: flex;
  gap: 9px;
  margin-bottom: clamp(10px, 1.1vw, 21px);
}

.gx-prod-price {
  margin: 0;
  font-size: clamp(22px, 1.58vw, 30px);
  font-weight: 600;
  line-height: 1.5;
  color: #fff;
}

.gx-prod-actions {
  position: absolute;
  top: clamp(18px, 1.7vw, 33px);
  right: clamp(18px, 1.7vw, 32px);
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.gx-prod-actions button {
  width: clamp(40px, 2.64vw, 50px);
  height: clamp(40px, 2.64vw, 50px);
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  border-radius: 12px;
  background: #fff;
  color: #1f1f21;
  cursor: pointer;
  opacity: 0;
  transform: translateX(12px);
  transition: opacity 0.3s ease, transform 0.3s ease, background 0.2s ease, color 0.2s ease;
}

.gx-prod:hover .gx-prod-actions button {
  opacity: 1;
  transform: translateX(0);
}

.gx-prod:hover .gx-prod-actions button:nth-child(2) {
  transition-delay: 0.05s;
}

.gx-prod:hover .gx-prod-actions button:nth-child(3) {
  transition-delay: 0.1s;
}

.gx-prod-actions button:hover {
  background: linear-gradient(90deg, #d946ef, #ec4899);
  color: #fff;
}

@media (max-width: 1100px) {
  .gx-top-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 560px) {
  .gx-top-grid {
    grid-template-columns: 1fr;
  }
}
`

const TopRated = () => {
  const { wishlist } = useCart();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await axios.get("http://localhost:5000/api/products");
        setProducts(
          (Array.isArray(data) ? data : []).filter(
            (product) => product.status?.toLowerCase() === "active"
          )
        );
      } catch (error) {
        console.error("Failed to load products:", error);
      }
    };

    fetchProducts();
  }, []);

  return (
    <section className="gx-top">
      <style>{topRatedStyles}</style>
      <h2 className="gx-top-title">Top Rated Product’s</h2>
      <p className="gx-top-sub">
        Master Your Battleground Elevate Your Game with Our Elite-Reviewed Gear
      </p>

      <div className="gx-top-grid">
        {products.map((product) => {
          const name = product.name;
          const price = `$${Number(product.price).toFixed(2)}`;
          const image = imgUrl(product.image_url);
          const rating = Number(product.rating ?? 0);

          return (
            <div className="gx-prod" key={product.id}>
              <img
                className="gx-prod-img"
                src={image}
                alt={name}
              />

              <h3 className="gx-prod-name">{name}</h3>

              <div
                className="gx-prod-stars"
                aria-label={`${rating} out of 5 stars`}
              >
                {[1, 2, 3, 4, 5].map((n) => (
                  <StarIcon key={n} filled={n <= rating} />
                ))}
              </div>

              <p className="gx-prod-price">{price}</p>

              <div className="gx-prod-actions">
                <button
                  className={`gx-tip ${inWishlist(wishlist, name) ? "is-active" : ""
                    }`}
                  data-tip={
                    inWishlist(wishlist, name)
                      ? "Remove Wishlist"
                      : "Add To Wishlist"
                  }
                  aria-label="Add to wishlist"
                  onClick={() => toggleWishlist({ name, price, image })}
                >
                  <svg {...actionIconProps}>
                    <path d="m12 2.8 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 16.8l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />
                  </svg>
                </button>

                <button
                  className="gx-tip"
                  data-tip="Add To Cart"
                  aria-label="Add to cart"
                  onClick={() => addToCart({
                    id: product.id,
                    name,
                    price,
                    image
                  })}
                >
                  <svg {...actionIconProps}>
                    <path d="M1.5 3h3.2l2.3 12.2h12l2.3-8.6H5.6" />
                    <circle cx="9" cy="20" r="1.4" />
                    <circle cx="17.5" cy="20" r="1.4" />
                  </svg>
                </button>

                <button
                  className="gx-tip"
                  data-tip="Quick View"
                  aria-label="Quick view"
                >
                  <svg {...actionIconProps}>
                    <path d="M1.5 12S5.5 5 12 5s10.5 7 10.5 7-4 7-10.5 7S1.5 12 1.5 12z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

/* ------------------------------------------------------------------ */
/* Weekly Deals section (sits under Top Rated)                         */
/* ------------------------------------------------------------------ */

// The deal ends at the end of the current week (Sunday 23:59:59).
// To use a fixed date instead, return e.g. new Date('2026-11-15T23:59:59').getTime()
const getDealEnd = () => {
  const now = new Date()
  const end = new Date(now)
  end.setDate(now.getDate() + ((7 - now.getDay()) % 7))
  end.setHours(23, 59, 59, 999)
  return end.getTime()
}

const pad = (n) => String(n).padStart(2, '0')

const getTimeLeft = (end) => {
  const diff = Math.max(0, end - Date.now())
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    mins: Math.floor((diff / 60000) % 60),
    secs: Math.floor((diff / 1000) % 60),
  }
}

const dealsStyles = `
@import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@500;600;700&family=Poppins:wght@400;500;600&display=swap');

.gx-deals {
  position: relative;
  width: 100%;
  height: clamp(560px, 45.6vw, 880px);
  background: #1c1c1e;
  font-family: 'Poppins', sans-serif;
  color: #fff;
  overflow: hidden;
}

/* the purple / maroon glow band behind the content */
.gx-deals-band {
  position: absolute;
  left: 0;
  right: 0;
  top: 22.9%;
  height: 56.2%;
  background:
    linear-gradient(to bottom, rgba(28, 28, 30, 0) 0%, rgba(28, 28, 30, 0.35) 45%, #1c1c1e 100%),
    linear-gradient(90deg,
      #1c1c1e 0%,
      #4d2a34 14%,
      #5a2d3a 24%,
      #4c2b4e 58%,
      #4f2b57 80%,
      #1c1c1e 96%);
}

.gx-deals-inner {
  position: absolute;
  left: 0;
  right: 0;
  top: 22.9%;
  height: 56.2%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 0 clamp(24px, 4.95vw, 94px);
  z-index: 2;
}

.gx-deals-title {
  margin: 0 0 clamp(16px, 1.6vw, 30px);
  font-family: 'GxDisplay', 'Orbitron', sans-serif;
  font-weight: 600;
  font-size: clamp(34px, 2.85vw, 54px);
  line-height: 1.2;
  color: #fff;
}

.gx-deals-text {
  max-width: clamp(300px, 28vw, 540px);
  margin: 0 0 clamp(22px, 1.9vw, 36px);
  font-size: clamp(15px, 1.05vw, 20px);
  font-weight: 400;
  line-height: 1.5;
  color: #fff;
}

.gx-deals-timer {
  display: flex;
  gap: clamp(10px, 0.95vw, 18px);
  margin-bottom: clamp(24px, 2vw, 38px);
}

.gx-deals-box {
  width: clamp(64px, 5vw, 95px);
  height: clamp(70px, 5.26vw, 100px);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border-radius: clamp(10px, 0.75vw, 14px);
  background: #fff;
  color: #d946ef;
  text-align: center;
}

.gx-deals-num {
  font-family: 'GxDisplay', 'Orbitron', sans-serif;
  font-weight: 500;
  font-size: clamp(20px, 1.5vw, 28px);
  line-height: 1.3;
}

.gx-deals-label {
  font-size: clamp(11px, 0.78vw, 15px);
  font-weight: 400;
  line-height: 1.5;
  text-transform: uppercase;
}

.gx-deals-btn {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  width: fit-content;
  height: clamp(50px, 3.3vw, 64px);
  padding: 0 25px;
  border-radius: 40px;
  background: linear-gradient(90deg, #d946ef 0%, #ec4899 100%);
  color: #fff;
  font-size: clamp(15px, 0.95vw, 18px);
  font-weight: 500;
  text-decoration: none;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.gx-deals-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(217, 70, 239, 0.35);
}

/* the headphone is taller than the band, so it overflows above and below */
.gx-deals-image {
  position: absolute;
  top: 0;
  right: 4vw;
  height: 100%;
  width: auto;
  max-width: 62%;
  object-fit: contain;
  z-index: 1;
  pointer-events: none;
}

@media (max-width: 1000px) {
  .gx-deals {
    height: auto;
    padding: 64px 0 0;
  }
  .gx-deals-band {
    top: 64px;
    height: calc(100% - 64px - 40%);
  }
  .gx-deals-inner {
    position: relative;
    top: auto;
    height: auto;
    z-index: 2;
  }
  .gx-deals-image {
    position: relative;
    right: auto;
    display: block;
    height: auto;
    width: 90%;
    max-width: 520px;
    margin: 24px auto 0;
  }
}
`

const WeeklyDeals = () => {
  const [end] = useState(getDealEnd)
  const [time, setTime] = useState(() => getTimeLeft(end))

  useEffect(() => {
    const id = setInterval(() => setTime(getTimeLeft(end)), 1000)
    return () => clearInterval(id)
  }, [end])

  const units = [
    { value: time.days, label: 'Days' },
    { value: time.hours, label: 'Hours' },
    { value: time.mins, label: 'Mins' },
    { value: time.secs, label: 'Secs' },
  ]

  return (
    <section className="gx-deals">
      <style>{dealsStyles}</style>
      <div className="gx-deals-band" />

      <div className="gx-deals-inner">
        <h2 className="gx-deals-title">Weekly Deals</h2>
        <p className="gx-deals-text">
          Don't Miss Out - Gear Up for Victory with This Week's Unmissable Deals!
        </p>

        <div className="gx-deals-timer">
          {units.map(({ value, label }) => (
            <div className="gx-deals-box" key={label}>
              <span className="gx-deals-num">{pad(value)}</span>
              <span className="gx-deals-label">{label}</span>
            </div>
          ))}
        </div>

        <a href="#" className="gx-deals-btn">
          Shop Now
          <svg width="20" height="14" viewBox="0 0 20 14" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
            <path d="M1 7h17M12 1l6 6-6 6" />
          </svg>
        </a>
      </div>

      <img className="gx-deals-image" src={dealsHeadphone} alt="White gaming headphones" />
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* New Arrivals section (sits under Weekly Deals)                      */
/* ------------------------------------------------------------------ */

// Only "Gaming Mouse" uses its own images. The other tabs reuse existing
// images as placeholders - swap in the real product images when you have them.
const ARRIVAL_TABS = [
  {
    id: 'mouse',
    label: 'Gaming Mouse',
    products: [
      { name: 'Eclipse RGB Gaming Mouse', price: '$164.00', image: arrivalMouse1 },
      { name: 'Nebula Quantum Bluetooth', price: '$222.00', image: arrivalMouse2 },
      { name: 'Phantom Elite Headset Pro', price: '$192.00', image: arrivalMouse3 },
      { name: 'Zephyr Wireless Gaming', price: '$215.00', oldPrice: '$236.00', image: arrivalMouse4 },
    ],
  },
  {
    id: 'keyboards',
    label: 'Keyboards',
    products: [
      { name: 'Pulsar Phantom', price: '$100.00', image: productPulsar },
      { name: 'Galaxy Striker', price: '$165.00', image: productGalaxy },
      { name: 'Aurora Sentinel', price: '$137.00', image: productAurora },
      { name: 'Nova Mechanical Keyboard', price: '$149.00', oldPrice: '$172.00', image: categoryKeyboards },
    ],
  },
  {
    id: 'controllers',
    label: 'Gaming Controllers',
    products: [
      { name: 'Vortex Reaper Controller', price: '$129.00', image: bannerController },
      { name: 'Titan Pro Controller', price: '$119.00', image: categoryControllers },
      { name: 'Phantom Pad Wireless', price: '$99.00', image: bannerController },
      { name: 'Striker Elite Controller', price: '$139.00', oldPrice: '$155.00', image: categoryControllers },
    ],
  },
  {
    id: 'headphones',
    label: 'Headphones',
    products: [
      { name: 'Quantum Pro Headset', price: '$189.00', image: bannerHeadphones },
      { name: 'Arctic White Headset', price: '$175.00', image: dealsHeadphone },
      { name: 'Echo Surround Headset', price: '$149.00', image: categoryHeadphones },
      { name: 'Nova Wireless Headset', price: '$205.00', oldPrice: '$229.00', image: dealsHeadphone },
    ],
  },
]

const arrivalsStyles = `
@import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@500;600;700&family=Poppins:wght@400;500;600&display=swap');

.gx-new {
  width: 100%;
  padding: 20px 0 140px;
  background: #1c1c1e;
  font-family: 'Poppins', sans-serif;
  color: #fff;
  text-align: center;
}

.gx-new-title {
  margin: 0 0 clamp(36px, 5.4vw, 103px);
  font-family: 'GxDisplay', 'Orbitron', sans-serif;
  font-weight: 600;
  font-size: clamp(32px, 2.85vw, 54px);
  line-height: 1.2;
  color: #fff;
}

.gx-new-tabs {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px clamp(24px, 2.6vw, 50px);
  margin-bottom: clamp(36px, 3.4vw, 65px);
}

.gx-new-tab {
  padding: 0;
  border: none;
  background: none;
  font-family: 'Poppins', sans-serif;
  font-size: clamp(16px, 1.05vw, 20px);
  font-weight: 400;
  line-height: 1.5;
  color: #fff;
  cursor: pointer;
  transition: color 0.2s ease;
}

.gx-new-tab:hover,
.gx-new-tab.is-active {
  color: #ec4899;
}

.gx-new-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: clamp(16px, 2.3vw, 44px);
  max-width: 1920px;
  margin: 0 auto;
  padding: 0 clamp(24px, 4.95vw, 94px);
  animation: gxNewFade 0.45s ease;
}

@keyframes gxNewFade {
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: translateY(0); }
}

.gx-new-card {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 12px 12px clamp(36px, 3.5vw, 68px);
  border-radius: clamp(20px, 1.6vw, 30px);
  background: #262529;
  border: 1px solid transparent;
  transition: border-color 0.3s ease, box-shadow 0.3s ease;
}

.gx-new-card:hover {
  border-color: rgba(236, 72, 153, 0.35);
  box-shadow: 0 0 34px rgba(236, 72, 153, 0.28), 0 0 60px rgba(217, 70, 239, 0.12);
}

.gx-new-img {
  width: 100%;
  aspect-ratio: 1 / 1;
  object-fit: contain;
  margin-bottom: clamp(10px, 1.6vw, 30px);
}

.gx-new-name {
  margin: 0 0 clamp(12px, 1.2vw, 22px);
  font-size: clamp(16px, 1.26vw, 24px);
  font-weight: 500;
  line-height: 1.5;
  color: #fff;
}

.gx-new-stars {
  display: flex;
  gap: 9px;
  margin-bottom: clamp(10px, 1.1vw, 21px);
}

.gx-new-prices {
  display: flex;
  align-items: baseline;
  justify-content: center;
  gap: 18px;
}

.gx-new-price {
  margin: 0;
  font-size: clamp(22px, 1.58vw, 30px);
  font-weight: 600;
  line-height: 1.5;
  color: #fff;
}

.gx-new-old {
  font-size: clamp(14px, 0.9vw, 17px);
  font-weight: 400;
  color: #c9c9ce;
  text-decoration: line-through;
}

.gx-new-actions {
  position: absolute;
  top: clamp(18px, 1.7vw, 33px);
  right: clamp(18px, 1.7vw, 32px);
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.gx-new-actions button {
  width: clamp(40px, 2.64vw, 50px);
  height: clamp(40px, 2.64vw, 50px);
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  border-radius: 12px;
  background: #fff;
  color: #1f1f21;
  cursor: pointer;
  opacity: 0;
  transform: translateX(12px);
  transition: opacity 0.3s ease, transform 0.3s ease, background 0.2s ease, color 0.2s ease;
}

.gx-new-card:hover .gx-new-actions button {
  opacity: 1;
  transform: translateX(0);
}

.gx-new-card:hover .gx-new-actions button:nth-child(2) {
  transition-delay: 0.05s;
}

.gx-new-card:hover .gx-new-actions button:nth-child(3) {
  transition-delay: 0.1s;
}

.gx-new-actions button:hover {
  background: #ec4899;
  color: #fff;
}

@media (max-width: 1100px) {
  .gx-new-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 560px) {
  .gx-new-grid {
    grid-template-columns: 1fr;
  }
}
`

const NewArrivals = () => {
  const { wishlist } = useCart();

  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [active, setActive] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStoreData = async () => {
      try {
        const [categoryResponse, productResponse] = await Promise.all([
          axios.get("http://localhost:5000/api/categories"),
          axios.get("http://localhost:5000/api/products"),
        ]);

        const activeCategories = (
          Array.isArray(categoryResponse.data)
            ? categoryResponse.data
            : []
        ).filter(
          (category) => category.status?.toLowerCase() === "active"
        );

        const activeProducts = (
          Array.isArray(productResponse.data)
            ? productResponse.data
            : []
        ).filter(
          (product) =>
            product.status?.toLowerCase() === "active" &&
            Number(product.stock_quantity) > 0
        );

        setCategories(activeCategories);
        setProducts(activeProducts);

        if (activeCategories.length > 0) {
          setActive(activeCategories[0].id);
        }
      } catch (error) {
        console.error("Failed to load new arrivals:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStoreData();
  }, []);

  const categoryProducts = products
    .filter((product) => Number(product.category_id) === Number(active))
    .slice(0, 4);

  return (
    <section className="gx-new">
      <style>{arrivalsStyles}</style>

      <h2 className="gx-new-title">New Arrivals</h2>

      {loading ? (
        <p>Loading products...</p>
      ) : categories.length === 0 ? (
        <p>No categories available.</p>
      ) : (
        <>
          <div className="gx-new-tabs" role="tablist">
            {categories.map((category) => (
              <button
                key={category.id}
                role="tab"
                aria-selected={Number(active) === Number(category.id)}
                className={`gx-new-tab ${Number(active) === Number(category.id) ? "is-active" : ""
                  }`}
                onClick={() => setActive(category.id)}
              >
                {category.name}
              </button>
            ))}
          </div>

          <div className="gx-new-grid" key={active}>
            {categoryProducts.length === 0 ? (
              <p>No products available in this category.</p>
            ) : (
              categoryProducts.map((product) => {
                const name = product.name;
                const price = `$${Number(product.price).toFixed(2)}`;
                const image = imgUrl(product.image_url);
                const stock = Number(product.stock_quantity || 0);
                const isOutOfStock = stock <= 0;

                return (
                  <div className="gx-new-card" key={product.id}>
                    <img
                      className="gx-new-img"
                      src={image}
                      alt={name}
                    />

                    <h3 className="gx-new-name">{name}</h3>

                    <div className="gx-new-stars">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <StarIcon
                          key={n}
                          filled={n <= Number(product.rating || 0)}
                        />
                      ))}
                    </div>

                    <div className="gx-new-prices">
                      <p className="gx-new-price">{price}</p>
                    </div>

                    <div className="gx-stock-status">
                      {isOutOfStock ? (
                        <span className="out-of-stock">Out of Stock</span>
                      ) : (
                        <span className="in-stock">
                          In Stock ({stock} available)
                        </span>
                      )}
                    </div>

                    <div className="gx-new-actions">
                      <button
                        className={`gx-tip ${inWishlist(wishlist, name) ? "is-active" : ""
                          }`}
                        data-tip={
                          inWishlist(wishlist, name)
                            ? "Remove Wishlist"
                            : "Add To Wishlist"
                        }
                        aria-label="Add to wishlist"
                        onClick={() =>
                          toggleWishlist({ name, price, image })
                        }
                      >
                        <svg {...actionIconProps}>
                          <path d="m12 2.8 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 16.8l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />
                        </svg>
                      </button>

                      <button
                        className="gx-tip"
                        data-tip={isOutOfStock ? "Out of Stock" : "Add To Cart"}
                        aria-label="Add to cart"
                        disabled={isOutOfStock}
                        onClick={() => {
                          if (!isOutOfStock) {
                            addToCart({
                              id: product.id,
                              name,
                              price,
                              image
                            });
                          }
                        }}
                      >
                        <svg {...actionIconProps}>
                          <path d="M1.5 3h3.2l2.3 12.2h12l2.3-8.6H5.6" />
                          <circle cx="9" cy="20" r="1.4" />
                          <circle cx="17.5" cy="20" r="1.4" />
                        </svg>
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </>
      )}
    </section>
  );
};

/* ------------------------------------------------------------------ */
/* Shop By Popular Brands section (sits under New Arrivals)            */
/* ------------------------------------------------------------------ */

const BRANDS = [
  { name: 'Gaming Store', image: brand1 },
  { name: 'Wardiere Inc. Esports Team', image: brand2 },
  { name: 'Game Shop', image: brand3 },
  { name: 'Game On Esport Gaming', image: brand4 },
  { name: 'Borcelle Gaming Shop', image: brand5 },
  { name: 'Pixelpad Studio Game', image: brand6 },
  { name: 'Hanover Gaming', image: brand7 },
  { name: 'Game Store', image: brand8 },
  { name: 'Gaming Gear Store', image: brand9 },
]

const brandsStyles = `
@import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@500;600;700&family=Poppins:wght@400;500;600&display=swap');

.gx-brands {
  width: 100%;
  padding: 50px 0 clamp(90px, 8.9vw, 170px);
  background: #1f1f21;
  font-family: 'Poppins', sans-serif;
  color: #fff;
  text-align: center;
} 

.gx-brands-title {
  margin: 0 0 clamp(40px, 4.2vw, 80px);
  text-transform: uppercase;
  font-family: 'GxDisplay', 'Orbitron', sans-serif;
  font-weight: 600;
  font-size: clamp(30px, 2.73vw, 52px);
  line-height: 1.45;
  color: #fff;
}

.gx-brands-title span {
  display: block;
}

.gx-brands-grid {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  row-gap: clamp(0px, 0.6vw, 12px);
  max-width: 1920px;
  margin: 0 auto;
  padding: 0 clamp(24px, 4.95vw, 94px);
}

.gx-brand {
  flex: 0 0 20%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.3s ease, opacity 0.3s ease;
}

.gx-brand img {
  display: block;
  width: clamp(180px, 15.8vw, 300px);
  max-width: 100%;
  height: auto;
}

.gx-brand:hover {
  transform: translateY(-4px) scale(1.04);
}

@media (max-width: 1100px) {
  .gx-brand {
    flex-basis: 33.333%;
  }
}

@media (max-width: 700px) {
  .gx-brand {
    flex-basis: 50%;
  }
}
`

const Brands = () => (
  <section className="gx-brands">
    <style>{brandsStyles}</style>
    <h2 className="gx-brands-title">
      <span>Shop By</span>
      <span>Popular Brands</span>
    </h2>
    <div className="gx-brands-grid">
      {BRANDS.map(({ name, image }) => (
        <a href="#" className="gx-brand" key={name} aria-label={name}>
          <img src={image} alt={name} />
        </a>
      ))}
    </div>
  </section>
)

/* ------------------------------------------------------------------ */
/* Video banner section (sits under Shop By Popular Brands)            */
/* ------------------------------------------------------------------ */

// Background photo: save a file named  video-banner.webp (or .jpg / .png)
// in src/assets/images/ and it is picked up automatically.
// Until then, a built-in neon gradient is shown instead (no import errors).
const videoBannerFiles = import.meta.glob('./assets/images/video-banner.{webp,jpg,jpeg,png}', {
  eager: true,
  import: 'default',
})
const videoBannerImage = Object.values(videoBannerFiles)[0]

const videoBannerStyles = `
@import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@500;600;700&family=Poppins:wght@400;500;600&display=swap');

.gx-vbanner {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
  aspect-ratio: 1901 / 862;
  min-height: 520px;
  padding: 60px clamp(20px, 6vw, 120px);
  overflow: hidden;
  text-align: center;
  color: #fff;
  font-family: 'Poppins', sans-serif;
  background-color: #070914;
  background-size: cover;
  background-position: center;
  isolation: isolate;
}

/* built-in neon backdrop, used until a real photo is added */
.gx-vbanner.is-placeholder {
  background-image:
    radial-gradient(ellipse 34% 46% at 12% 62%, rgba(34, 211, 238, 0.55), transparent 70%),
    radial-gradient(ellipse 26% 40% at 36% 92%, rgba(168, 85, 247, 0.5), transparent 70%),
    radial-gradient(ellipse 22% 42% at 90% 40%, rgba(16, 185, 129, 0.45), transparent 70%),
    radial-gradient(ellipse 26% 34% at 96% 100%, rgba(217, 70, 239, 0.5), transparent 70%),
    linear-gradient(135deg, #0a1022 0%, #0b0f24 50%, #120a26 100%);
}

/* dark veil so the white text stays readable */
.gx-vbanner::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  background: rgba(4, 6, 16, 0.38);
}

.gx-vbanner-title {
  margin: 0 0 clamp(12px, 1.4vw, 26px);
  max-width: 1700px;
  font-family: 'GxDisplay', 'Orbitron', sans-serif;
  font-weight: 500;
  font-size: clamp(26px, 2.74vw, 52px);
  line-height: 1.3;
  color: #fff;
}

.gx-vbanner-text {
  margin: 0 0 clamp(36px, 4vw, 76px);
  font-size: clamp(14px, 1.05vw, 20px);
  font-weight: 400;
  line-height: 1.6;
  color: #fff;
}

.gx-vbanner-play {
  width: clamp(64px, 4.3vw, 82px);
  height: clamp(64px, 4.3vw, 82px);
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  border-radius: 50%;
  background: #fff;
  color: #ec4899;
  cursor: pointer;
  box-shadow: 0 0 0 12px rgba(255, 255, 255, 0.3);
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.gx-vbanner-play:hover {
  transform: scale(1.07);
  box-shadow: 0 0 0 16px rgba(255, 255, 255, 0.34);
}

@media (max-width: 700px) {
  .gx-vbanner {
    aspect-ratio: auto;
    min-height: 460px;
  }
}
`

const VideoBanner = () => (
  <section
    className={`gx-vbanner ${videoBannerImage ? '' : 'is-placeholder'}`}
    style={videoBannerImage ? { backgroundImage: `url(${videoBannerImage})` } : undefined}
  >
    <style>{videoBannerStyles}</style>
    <h2 className="gx-vbanner-title">
      Experience The Gaming Advantage With Modern Equipment
    </h2>
    <p className="gx-vbanner-text">
      Unlock Your Full Potential with the Latest Cutting-Edge Gaming Gear
    </p>
    <button className="gx-vbanner-play" aria-label="Play video">
      <svg width="22" height="24" viewBox="0 0 22 24" fill="currentColor">
        <path d="M3 2.6v18.8a1 1 0 0 0 1.5.9l15.7-9.4a1 1 0 0 0 0-1.7L4.5 1.7A1 1 0 0 0 3 2.6z" />
      </svg>
    </button>
  </section>
)

/* ------------------------------------------------------------------ */
/* Customers Reviews section (sits under the video banner)             */
/* ------------------------------------------------------------------ */

const REVIEW_IMAGES = [review1, review2, review3, review4, review5]

const reviewsStyles = `
@import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@500;600;700&family=Poppins:wght@400;500;600&display=swap');

.gx-reviews {
  width: 100%;
  padding: 20px 0 clamp(80px, 6.3vw, 120px);
  background: #1c1c1e;
  font-family: 'Poppins', sans-serif;
  color: #fff;
  text-align: center;
}

.gx-reviews-title {
  margin: 0 0 clamp(12px, 1.1vw, 22px);
  font-family: 'GxDisplay', 'Orbitron', sans-serif;
  font-weight: 600;
  font-size: clamp(30px, 2.62vw, 50px);
  line-height: 1.25;
  color: #fff;
}

.gx-reviews-sub {
  margin: 0 0 clamp(40px, 3.9vw, 75px);
  font-size: clamp(15px, 1.05vw, 20px);
  font-weight: 400;
  line-height: 1.5;
  color: #fff;
}

.gx-reviews-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: clamp(12px, 2vw, 38px);
  max-width: 1920px;
  margin: 0 auto;
  padding: 0 clamp(24px, 4.95vw, 94px);
}

.gx-review {
  aspect-ratio: 312 / 625;
  border-radius: clamp(18px, 1.5vw, 28px);
  overflow: hidden;
  background: #121216;
}

.gx-review img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s ease;
}

.gx-review:hover img {
  transform: scale(1.05);
}

@media (max-width: 1100px) {
  .gx-reviews-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 700px) {
  .gx-reviews-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 420px) {
  .gx-reviews-grid {
    grid-template-columns: 1fr;
  }
}
`

const Reviews = () => (
  <section className="gx-reviews">
    <style>{reviewsStyles}</style>
    <h2 className="gx-reviews-title">Customers Reviews</h2>
    <p className="gx-reviews-sub">Listen to genuine reviews from customers</p>

    <div className="gx-reviews-grid">
      {REVIEW_IMAGES.map((src, i) => (
        <div className="gx-review" key={src}>
          <img src={src} alt={`Customer review ${i + 1}`} />
        </div>
      ))}
    </div>
  </section>
)

/* ------------------------------------------------------------------ */
/* Controller promo section (sits under Customers Reviews)             */
/* ------------------------------------------------------------------ */

const controllerStyles = `
@import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@500;600;700&family=Poppins:wght@400;500;600&display=swap');

.gx-promo {
  width: 100%;
  padding: clamp(30px, 2.9vw, 55px) 0 clamp(80px, 6.3vw, 120px);
  background: #1c1c1e;
  font-family: 'Poppins', sans-serif;
  color: #fff;
}

.gx-promo-card {
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  min-height: clamp(440px, 31.9vw, 606px);
  padding: 0 clamp(16px, 1.3vw, 25px);
  border-radius: clamp(20px, 1.6vw, 30px);
  background: #161618;
}

/* same side margins as the other sections */
.gx-promo-wrap {
  max-width: 1920px;
  margin: 0 auto;
  padding: 0 clamp(24px, 4.95vw, 94px);
}

.gx-promo-title {
  margin: 0 0 clamp(18px, 1.9vw, 36px);
  font-family: 'GxDisplay', 'Orbitron', sans-serif;
  font-weight: 500;
  font-size: clamp(28px, 2.84vw, 54px);
  line-height: 1.4;
  color: #fff;
}

.gx-promo-text {
  max-width: 740px;
  margin: 0 0 clamp(22px, 1.9vw, 36px);
  font-size: clamp(15px, 1.05vw, 20px);
  font-weight: 400;
  line-height: 1.5;
  color: #fff;
}

.gx-promo-buy {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px clamp(20px, 2vw, 38px);
}

.gx-promo-price {
  font-family: 'GxDisplay', 'Orbitron', sans-serif;
  font-weight: 600;
  font-size: clamp(32px, 2.9vw, 55px);
  line-height: 1.2;
  background: linear-gradient(90deg, #d946ef 0%, #ec4899 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  color: transparent;
}

.gx-promo-btn {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  height: clamp(50px, 3.3vw, 64px);
  padding: 0 25px;
  border-radius: 40px;
  background: linear-gradient(90deg, #d946ef 0%, #ec4899 100%);
  color: #fff;
  font-size: clamp(15px, 0.95vw, 18px);
  font-weight: 500;
  text-decoration: none;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.gx-promo-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(217, 70, 239, 0.35);
}

.gx-promo-image {
  display: block;
  width: 100%;
  height: auto;
  max-height: 100%;
  object-fit: contain;
}

@media (max-width: 1000px) {
  .gx-promo-card {
    grid-template-columns: 1fr;
    padding: 40px 24px;
  }
  .gx-promo-image {
    max-width: 560px;
    margin: 24px auto 0;
  }
}
`

const ControllerPromo = () => (
  <section className="gx-promo">
    <style>{controllerStyles}</style>
    <div className="gx-promo-wrap">
      <div className="gx-promo-card">
        <div className="gx-promo-info">
          <h2 className="gx-promo-title">
            Quantum Vanguard
            <br />
            Gaming Controller
          </h2>
          <p className="gx-promo-text">
            Quantum - Suggests advanced, cutting-edge technology powering the controller. It
            conveys a sense of innovation and high-performance.
          </p>
          <div className="gx-promo-buy">
            <span className="gx-promo-price">$85.99</span>
            <a href="#" className="gx-promo-btn">
              Buy Now
              <svg width="20" height="14" viewBox="0 0 20 14" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
                <path d="M1 7h17M12 1l6 6-6 6" />
              </svg>
            </a>
          </div>
        </div>

        <img className="gx-promo-image" src={controllerImage} alt="Quantum Vanguard Gaming Controller" />
      </div>
    </div>
  </section>
)

/* ------------------------------------------------------------------ */
/* Our Blog section (sits under the controller promo)                  */
/* ------------------------------------------------------------------ */

const BLOG_POSTS = [
  {
    image: blogMouse,
    date: 'Aug 03, 2024',
    author: 'By Vinova Theme',
    title: 'Level Up Your Setup Essential Gear for Competitive Gaming',
    text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus faucibus venenatis ex, et ultricies nunc...',
  },
  {
    image: blogHeadphone,
    date: 'Aug 03, 2024',
    author: 'By Vinova Theme',
    title: 'Ultimate Guide to Choosing the Best Gaming Gear for Every Gamer',
    text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus faucibus venenatis ex, et ultricies nunc...',
  },
  {
    image: blogKeyboard,
    date: 'Aug 03, 2024',
    author: 'By Vinova Theme',
    title: 'The Impact of High-Quality Headsets on Your Gaming Experience',
    text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus faucibus venenatis ex, et ultricies nunc...',
  },
  {
    image: blogControllers,
    date: 'Aug 03, 2024',
    author: 'By Vinova Theme',
    title: 'Top 10 Must-Have Gaming Accessories for Every Gamer',
    text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus faucibus venenatis ex, et ultricies nunc...',
  },
]

const blogStyles = `
@import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@500;600;700&family=Poppins:wght@400;500;600&display=swap');

.gx-blog {
  width: 100%;
  padding: 20px 0 clamp(80px, 6.3vw, 120px);
  background: #1c1c1e;
  font-family: 'Poppins', sans-serif;
  color: #fff;
}

.gx-blog-head {
  text-align: center;
}

.gx-blog-title {
  margin: 0 0 clamp(12px, 1.1vw, 22px);
  font-family: 'GxDisplay', 'Orbitron', sans-serif;
  font-weight: 600;
  font-size: clamp(30px, 2.62vw, 50px);
  line-height: 1.25;
  color: #fff;
}

.gx-blog-sub {
  margin: 0 0 clamp(40px, 4.1vw, 78px);
  font-size: clamp(15px, 1.05vw, 20px);
  font-weight: 400;
  line-height: 1.5;
  color: #fff;
}

.gx-blog-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: clamp(16px, 2vw, 38px);
  max-width: 1920px;
  margin: 0 auto;
  padding: 0 clamp(24px, 4.95vw, 94px);
}

.gx-post {
  display: flex;
  flex-direction: column;
  color: #fff;
  text-decoration: none;
}

.gx-post-media {
  position: relative;
  aspect-ratio: 401 / 302;
  border-radius: clamp(20px, 1.6vw, 30px);
  overflow: hidden;
  background: #121216;
}

.gx-post-media img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s ease;
}

.gx-post:hover .gx-post-media img {
  transform: scale(1.06);
}

.gx-post-date {
  position: absolute;
  top: clamp(8px, 0.7vw, 13px);
  left: clamp(8px, 0.7vw, 13px);
  display: flex;
  align-items: center;
  height: clamp(42px, 3.27vw, 62px);
  padding: 0 clamp(12px, 1.6vw, 30px);
  border-radius: clamp(10px, 0.85vw, 16px);
  background: rgba(88, 40, 104, 0.78);
  -webkit-backdrop-filter: blur(6px);
  backdrop-filter: blur(6px);
  font-size: clamp(13px, 0.95vw, 18px);
  font-weight: 500;
  line-height: 1;
  color: #fff;
}

.gx-post-author {
  margin: clamp(18px, 1.64vw, 31px) 0 clamp(8px, 0.9vw, 17px);
  font-size: clamp(14px, 0.95vw, 18px);
  font-weight: 400;
  line-height: 1.5;
  color: #9d9da3;
}

.gx-post-title {
  margin: 0 0 clamp(10px, 0.95vw, 18px);
  font-family: 'GxDisplay', 'Orbitron', sans-serif;
  font-weight: 500;
  font-size: clamp(17px, 1.37vw, 26px);
  line-height: 1.45;
  color: #fff;
  transition: color 0.2s ease;
}

.gx-post:hover .gx-post-title {
  color: #ec4899;
}

.gx-post-text {
  margin: 0 0 clamp(14px, 1.1vw, 21px);
  font-size: clamp(14px, 0.95vw, 18px);
  font-weight: 400;
  line-height: 1.45;
  color: #a9a9ae;
}

.gx-post-more {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  width: fit-content;
  font-size: clamp(14px, 0.95vw, 18px);
  font-weight: 500;
  line-height: 1.5;
  color: #fff;
}

.gx-post-more svg {
  transition: transform 0.2s ease;
}

.gx-post:hover .gx-post-more svg {
  transform: translate(2px, -2px);
}

@media (max-width: 1100px) {
  .gx-blog-grid {
    grid-template-columns: repeat(2, 1fr);
    row-gap: 48px;
  }
}

@media (max-width: 560px) {
  .gx-blog-grid {
    grid-template-columns: 1fr;
  }
}
`

const Blog = () => (
  <section className="gx-blog">
    <style>{blogStyles}</style>
    <div className="gx-blog-head">
      <h2 className="gx-blog-title">Our Blog</h2>
      <p className="gx-blog-sub">Explore the cutting edge of technology and innovation</p>
    </div>

    <div className="gx-blog-grid">
      {BLOG_POSTS.map(({ image, date, author, title, text }) => (
        <a href="#" className="gx-post" key={title}>
          <div className="gx-post-media">
            <img src={image} alt={title} />
            <span className="gx-post-date">{date}</span>
          </div>
          <p className="gx-post-author">{author}</p>
          <h3 className="gx-post-title">{title}</h3>
          <p className="gx-post-text">{text}</p>
          <span className="gx-post-more">
            Read more
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 12 12 2M4.5 2H12v7.5" />
            </svg>
          </span>
        </a>
      ))}
    </div>
  </section>
)

/* ------------------------------------------------------------------ */
/* Footer (sits under Our Blog)                                        */
/* ------------------------------------------------------------------ */

const FOOTER_COLUMNS = [
  {
    title: 'Contact us',
    compact: true,
    links: ['2357 Gordon Street, CA', '+ (909) - 478-2742', 'GearnixStore@Vinova.com', '@VinovaGear'],
  },
  {
    title: 'Let us help',
    links: ['Track My Order', 'Cancel My Order', 'Return My Order', 'Search'],
  },
  {
    title: 'Our policies',
    links: ['Shipping & Delivery', 'Returns & Cancellations', 'Terms & Conditions', 'Privacy Policy'],
  },
  {
    title: 'My Account',
    links: ['Store Location', 'Order History', 'Wish List', 'Gift Cards'],
  },
]

const PaymentVisa = () => (
  <svg width="38" height="27" viewBox="0 0 38 27" aria-label="Visa">
    <rect width="38" height="27" rx="3.5" fill="#fff" />
    <text x="19" y="15.5" fontSize="10.5" fontWeight="800" fontStyle="italic" fill="#1a3b8f" textAnchor="middle" fontFamily="Arial, sans-serif">VISA</text>
    <rect x="3" y="19.5" width="32" height="2.2" fill="#f7a600" />
  </svg>
)

const PaymentMaster = () => (
  <svg width="38" height="27" viewBox="0 0 38 27" aria-label="Mastercard">
    <rect width="38" height="27" rx="3.5" fill="#fff" />
    <circle cx="15.5" cy="11.5" r="6.5" fill="#eb001b" />
    <circle cx="22.5" cy="11.5" r="6.5" fill="#f79e1b" />
    <path d="M19 6.1a6.5 6.5 0 0 1 0 10.8 6.5 6.5 0 0 1 0-10.8z" fill="#ff5f00" />
    <text x="19" y="23.6" fontSize="4.2" fontWeight="700" fill="#c0392b" textAnchor="middle" fontFamily="Arial, sans-serif">MasterCard</text>
  </svg>
)

const PaymentAmex = () => (
  <svg width="38" height="27" viewBox="0 0 38 27" aria-label="American Express">
    <rect width="38" height="27" rx="3.5" fill="#2e77bc" />
    <text x="19" y="12.5" fontSize="4.4" fontWeight="700" fill="#fff" textAnchor="middle" fontFamily="Arial, sans-serif">AMERICAN</text>
    <text x="19" y="18.5" fontSize="4.4" fontWeight="700" fill="#fff" textAnchor="middle" fontFamily="Arial, sans-serif">EXPRESS</text>
  </svg>
)

const PaymentPaypal = () => (
  <svg width="38" height="27" viewBox="0 0 38 27" aria-label="PayPal">
    <rect width="38" height="27" rx="3.5" fill="#fff" />
    <text x="17.5" y="20" fontSize="17" fontWeight="800" fontStyle="italic" fill="#253b80" textAnchor="middle" fontFamily="Arial, sans-serif">P</text>
    <text x="20.5" y="21" fontSize="17" fontWeight="800" fontStyle="italic" fill="#179bd7" fillOpacity="0.85" textAnchor="middle" fontFamily="Arial, sans-serif">P</text>
  </svg>
)

const SOCIALS = [
  {
    label: 'Facebook',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M13.5 21v-8h2.7l.4-3.2h-3.1V7.8c0-.9.3-1.5 1.6-1.5h1.6V3.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.4H7.6V13h2.7v8h3.2z" />
      </svg>
    ),
  },
  {
    label: 'Instagram',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.3" cy="6.7" r="0.6" fill="currentColor" />
      </svg>
    ),
  },
  {
    label: 'X',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.8 3h3.1l-6.7 7.7L22 21h-6.2l-4.8-6.3L5.4 21H2.3l7.2-8.2L2 3h6.4l4.4 5.8L17.8 3zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5z" />
      </svg>
    ),
  },
  {
    label: 'TikTok',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <path d="M16.6 3h-3.1v12.3a2.6 2.6 0 1 1-2.6-2.6c.3 0 .5 0 .8.1V9.6a5.7 5.7 0 1 0 4.9 5.7V9.1a6.8 6.8 0 0 0 4 1.3V7.3a4 4 0 0 1-4-4.3z" />
      </svg>
    ),
  },
]

const footerStyles = `
@import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@500;600;700&family=Poppins:wght@400;500;600&display=swap');

.gx-footer {
  width: 100%;
  padding: clamp(60px, 5.3vw, 100px) 0 clamp(36px, 2.6vw, 50px);
  background: #19191b;
  font-family: 'Poppins', sans-serif;
  color: #fff;
}

.gx-footer-inner {
  max-width: 1920px;
  margin: 0 auto;
  padding: 0 clamp(24px, 4.95vw, 94px);
}

.gx-footer-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 40px clamp(16px, 1.95vw, 37px);
  padding-bottom: clamp(48px, 5.2vw, 100px);
  border-bottom: 1px solid #343437;
}

.gx-footer-title {
  margin: 0 0 clamp(18px, 1.5vw, 29px);
  font-family: 'GxDisplay', 'Orbitron', sans-serif;
  font-weight: 500;
  font-size: clamp(18px, 1.37vw, 26px);
  line-height: 1.45;
  color: #fff;
}

.gx-footer-list {
  display: flex;
  flex-direction: column;
  gap: clamp(12px, 1.3vw, 25px);
  margin: 0;
  padding: 0;
  list-style: none;
}

.gx-footer-list.is-compact {
  gap: clamp(8px, 0.7vw, 13px);
}

.gx-footer-list a,
.gx-footer-list span {
  font-size: clamp(15px, 1.05vw, 20px);
  font-weight: 400;
  line-height: 1.5;
  color: #fff;
  text-decoration: none;
  transition: color 0.2s ease;
}

.gx-footer-list a:hover {
  color: #ec4899;
}

.gx-news {
  display: flex;
  align-items: center;
  height: clamp(56px, 4.2vw, 80px);
  margin-bottom: clamp(22px, 1.9vw, 36px);
  padding: 0 clamp(4px, 0.35vw, 7px) 0 clamp(16px, 1.3vw, 25px);
  border: 1px solid #2c2b30;
  border-radius: 60px;
  background: #26252a;
}

.gx-news input {
  flex: 1;
  min-width: 0;
  border: none;
  outline: none;
  background: transparent;
  font-family: 'Poppins', sans-serif;
  font-size: clamp(13px, 0.85vw, 16px);
  color: #fff;
}

.gx-news input::placeholder {
  color: #fff;
  opacity: 1;
}

.gx-news button {
  flex: 0 0 auto;
  height: 100%;
  max-height: clamp(46px, 3.43vw, 65px);
  padding: 0 clamp(20px, 2.1vw, 40px);
  border: none;
  border-radius: 60px;
  background: linear-gradient(90deg, #d946ef 0%, #ec4899 100%);
  color: #fff;
  font-family: 'Poppins', sans-serif;
  font-size: clamp(14px, 1vw, 19px);
  font-weight: 500;
  cursor: pointer;
  transition: box-shadow 0.2s ease;
}

.gx-news button:hover {
  box-shadow: 0 6px 20px rgba(217, 70, 239, 0.4);
}

.gx-pay {
  display: flex;
  flex-wrap: wrap;
  gap: 12px clamp(12px, 1vw, 19px);
  margin-top: clamp(14px, 1.2vw, 22px);
}

.gx-pay svg {
  display: block;
}

.gx-footer-bottom {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: clamp(36px, 2.95vw, 56px);
  text-align: center;
}

.gx-footer-logo {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: #fff;
  text-decoration: none;
  font-family: 'GxDisplay', 'Orbitron', sans-serif;
  font-weight: 700;
  font-size: clamp(20px, 1.32vw, 25px);
  letter-spacing: 5px;
}

.gx-footer-copy {
  margin: clamp(28px, 2.5vw, 47px) 0 clamp(28px, 2.6vw, 50px);
  font-size: clamp(14px, 1.05vw, 20px);
  font-weight: 400;
  line-height: 1.5;
  color: #fff;
}

.gx-footer-social {
  display: flex;
  gap: 12px;
}

.gx-footer-social a {
  width: clamp(40px, 2.64vw, 50px);
  height: clamp(40px, 2.64vw, 50px);
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: linear-gradient(135deg, #d946ef 0%, #ec4899 100%);
  color: #fff;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.gx-footer-social a:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 20px rgba(217, 70, 239, 0.4);
}

@media (max-width: 1100px) {
  .gx-footer-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 700px) {
  .gx-footer-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 460px) {
  .gx-footer-grid {
    grid-template-columns: 1fr;
  }
}
`

const Footer = () => (
  <footer className="gx-footer">
    <style>{footerStyles}</style>
    <div className="gx-footer-inner">
      <div className="gx-footer-grid">
        {FOOTER_COLUMNS.map(({ title, links, compact }) => (
          <div key={title}>
            <h4 className="gx-footer-title">{title}</h4>
            <ul className={`gx-footer-list ${compact ? 'is-compact' : ''}`}>
              {links.map((link) => (
                <li key={link}>
                  {compact ? <span>{link}</span> : <a href="#">{link}</a>}
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h4 className="gx-footer-title">Newsletters</h4>
          <form className="gx-news" onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="Enter your email" aria-label="Email address" />
            <button type="submit">Submit</button>
          </form>

          <h4 className="gx-footer-title">Payments</h4>
          <div className="gx-pay">
            <PaymentVisa />
            <PaymentMaster />
            <PaymentAmex />
            <PaymentPaypal />
          </div>
        </div>
      </div>

      <div className="gx-footer-bottom">
        <a href="/" className="gx-footer-logo">
          <svg width="30" height="26" viewBox="0 0 30 26" fill="currentColor" aria-hidden="true">
            <path d="M10 1.5h3.2v3.1H10zM18 1.5h3.2v3.1H18z" />
            <path d="M7.5 5.5h15c3 0 4.6 2.2 5.4 6.2l1.4 7.3c.4 2.6-1.1 4.4-3.3 4.4-1.4 0-2.4-.6-3.4-1.9l-1.8-2.4c-.4-.5-.9-.7-1.5-.7h-7.6c-.6 0-1.1.2-1.5.7l-1.8 2.4c-1 1.3-2 1.9-3.4 1.9-2.2 0-3.7-1.8-3.3-4.4l1.4-7.3c.8-4 2.4-6.2 5.4-6.2z" />
            <g fill="#19191b">
              <rect x="6.2" y="10.8" width="1.8" height="5.4" rx=".4" />
              <rect x="4.4" y="12.6" width="5.4" height="1.8" rx=".4" />
              <circle cx="20" cy="11.6" r="1.2" />
              <circle cx="23.4" cy="14.2" r="1.2" />
            </g>
          </svg>
          <span>GEARNIX</span>
        </a>

        <p className="gx-footer-copy">Copyright © 2024 Vinovathemes. All Rights Reserved.</p>

        <div className="gx-footer-social">
          {SOCIALS.map(({ label, icon }) => (
            <a href="#" key={label} aria-label={label}>
              {icon}
            </a>
          ))}
        </div>
      </div>
    </div>
  </footer>
)

const Home = () => {
  const path = usePath()

  if (path === '/wishlist') {
    return (
      <>
        <Wishlist />
        <Footer />
        <ScrollToTop />
      </>
    )
  }

  if (path === '/blogs/news') {
    return (
      <>
        <BlogPage />
        <Footer />
        <ScrollToTop />
      </>
    )
  }

  return (
    <>
      <Hero />
      <Features />
      <OurStory />
      <Categories />
      <Banners />
      <TopRated />
      <WeeklyDeals />
      <NewArrivals />
      <Brands />
      <VideoBanner />
      <Reviews />
      <ControllerPromo />
      <Blog />
      <Footer />
      <ScrollToTop />
    </>
  )
}

export default Home