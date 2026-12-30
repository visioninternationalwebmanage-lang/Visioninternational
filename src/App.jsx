import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import Products from './pages/Products'
import ProductDetail from './pages/ProductDetail'
import About from './pages/About'
import Contact from './pages/Contact'
import Inquiry from './pages/Inquiry'
import Admin from './pages/Admin'
import { OrganizationJsonLd } from './lib/seo.jsx'

import { useEffect, useState } from 'react'

function Nav() {
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close mobile menu when route changes
  useEffect(() => { setMenuOpen(false) }, [pathname])

  const navItems = [
    { to: '/', label: 'Home' },
    { to: '/products', label: 'Products' },
    { to: '/about', label: 'About' },
    { to: '/contact', label: 'Contact' }
  ]

  return (
    <>
      <header style={{
        position: 'sticky', top: 0, zIndex: 50,
        background: 'linear-gradient(135deg,#071e33 0%,#0f3b63 55%,#1f6feb 100%)',
        color: '#fff',
        boxShadow: scrolled ? '0 4px 18px rgba(7,30,51,.35)' : '0 1px 0 rgba(255,255,255,.08)',
        transition: 'box-shadow .3s ease'
      }}>
        <div style={{
          maxWidth: 1280, margin: '0 auto', padding: '0 16px',
          height: scrolled ? 68 : 80,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          transition: 'height .3s ease'
        }}>
          {/* Brand */}
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
            <div style={{
              width: 50, height: 50, borderRadius: 12,
              background: 'linear-gradient(135deg,#ffffff 0%,#dbeafe 100%)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 4px 12px rgba(0,0,0,.30)',
              flexShrink: 0, overflow: 'hidden'
            }}>
              <img
                src="/logo.webp" alt="Vision International"
                style={{ width: 38, height: 38, objectFit: 'contain' }}
                onError={e => {
                  e.currentTarget.style.display = 'none'
                  e.currentTarget.parentNode.innerHTML = '<span style="font-weight:900;color:#071e33;font-size:18px">V</span>'
                }}
              />
            </div>
            <div>
              <div style={{ fontWeight: 800, fontSize: 16, lineHeight: 1.1, color: '#fff' }}>
                Vision International
              </div>
              <div className="nav-tagline" style={{ fontSize: 10.5, color: '#9fc3ef', marginTop: 2, letterSpacing: .4, fontWeight: 600 }}>
                MARINE - INDUSTRIAL - ENERGY
              </div>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="nav-desktop" style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            {navItems.map(item => {
              const active = pathname === item.to
              return (
                <Link key={item.to} to={item.to} style={{
                  position: 'relative', padding: '10px 14px', fontSize: 14.5,
                  fontWeight: active ? 700 : 500,
                  color: active ? '#ffffff' : '#dbe7f5',
                  textDecoration: 'none', borderRadius: 8
                }}>
                  {item.label}
                  <span style={{
                    position: 'absolute', left: 14, right: 14, bottom: 2,
                    height: 2, borderRadius: 2,
                    background: active ? '#ffffff' : 'transparent'
                  }} />
                </Link>
              )
            })}
            <Link to="/inquiry" style={{
              marginLeft: 12, padding: '10px 20px', fontSize: 14, fontWeight: 700,
              color: '#071e33',
              background: 'linear-gradient(135deg,#ffffff 0%,#dbeafe 100%)',
              borderRadius: 10, textDecoration: 'none',
              boxShadow: '0 4px 14px rgba(255,255,255,.25)'
            }}>Inquiry Now</Link>
          </nav>

          {/* Mobile hamburger */}
          <button
            className="nav-mobile-toggle"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            style={{
              display: 'none', alignItems: 'center', justifyContent: 'center',
              width: 44, height: 44, borderRadius: 10,
              background: 'rgba(255,255,255,.12)', border: 'none', color: '#fff',
              fontSize: 22, cursor: 'pointer'
            }}>
            ☰
          </button>
        </div>
      </header>

      {/* Mobile drawer backdrop */}
      <div className={`nav-backdrop ${menuOpen ? 'open' : ''}`} onClick={() => setMenuOpen(false)} />

      {/* Mobile drawer */}
      <aside className={`nav-mobile-drawer ${menuOpen ? 'open' : ''}`}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
          <div style={{ fontWeight: 700, fontSize: 16 }}>Menu</div>
          <button onClick={() => setMenuOpen(false)} aria-label="Close menu"
            style={{ background: 'rgba(255,255,255,.12)', border: 'none', color: '#fff', width: 36, height: 36, borderRadius: 8, fontSize: 18, cursor: 'pointer' }}>✕</button>
        </div>
        <nav style={{ display: 'grid', gap: 6 }}>
          {navItems.map(item => (
            <Link key={item.to} to={item.to} style={{
              padding: '12px 14px', borderRadius: 8,
              background: pathname === item.to ? 'rgba(255,255,255,.12)' : 'transparent',
              color: '#fff', fontSize: 15, fontWeight: pathname === item.to ? 700 : 500, textDecoration: 'none'
            }}>
              {item.label}
            </Link>
          ))}
          <Link to="/inquiry" style={{
            marginTop: 12, padding: '12px 20px', borderRadius: 10,
            background: 'linear-gradient(135deg,#ffffff 0%,#dbeafe 100%)',
            color: '#071e33', fontWeight: 700, fontSize: 15, textAlign: 'center', textDecoration: 'none'
          }}>Inquiry Now</Link>
        </nav>
      </aside>
    </>
  )
}
function Footer() {
  return (
    <footer style={{ background: '#071e33', color: '#c5d3e2', marginTop: 60 }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '48px 24px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 32 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
            <img src="/logo.webp" alt="" style={{ width: 40, height: 40, objectFit: 'contain', background: '#fff', borderRadius: 6, padding: 3 }} onError={e => { e.currentTarget.style.display = 'none' }} />
            <div style={{ fontWeight: 700, color: '#fff', fontSize: 16 }}>Vision International</div>
          </div>
          <p style={{ fontSize: 13, lineHeight: 1.7, margin: 0 }}>Delivering integrated solutions across Marine, Industrial and Energy sectors ? equipment, repairs and maintenance under one roof.</p>
        </div>
        <div>
          <div style={{ fontWeight: 600, color: '#fff', marginBottom: 12 }}>Site Map</div>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: 13, lineHeight: 2 }}>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/products">Products</Link></li>
            <li><Link to="/inquiry">Inquiry</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
        </div>
        <div>
          <div style={{ fontWeight: 600, color: '#fff', marginBottom: 12 }}>Address</div>
          <p style={{ fontSize: 13, lineHeight: 1.7, margin: 0 }}>
            Vision International<br />
            SF-3, Plot no. 328,<br />
            Vibrant Industrial Park,<br />
            Bhavnagar - 364006,<br />
            Gujarat - India
          </p>
        </div>
        <div>
          <div style={{ fontWeight: 600, color: '#fff', marginBottom: 12 }}>Contact</div>
          <p style={{ fontSize: 13, lineHeight: 1.9, margin: 0 }}>
            ?? +91 9033290254<br />
            ?? +91 9825209863<br />
            ?? sales@visioninternational.co.in<br />
            ?? sales1visionint@gmail.com
          </p>
        </div>
      </div>
      <div style={{ borderTop: '1px solid #1c3a5c', textAlign: 'center', padding: '18px 24px', fontSize: 12, color: '#7f95ad' }}>
        ? {new Date().getFullYear()} Vision International. All Rights Reserved.
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <OrganizationJsonLd />
      <Nav />
      <main style={{ minHeight: '60vh' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/inquiry" element={<Inquiry />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  )
}
