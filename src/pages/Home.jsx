import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { SEO } from '../lib/seo.jsx'

const BANNERS = [
  { title: 'Powering Progress Across Marine, Industry & Energy Sectors', subtitle: 'Integrated equipment, repair & maintenance solutions under one roof.', cta: 'Contact Us', link: '/inquiry', image: '/banners/banner-1.webp', fallback: 'linear-gradient(135deg,#071e33 0%,#0f3b63 50%,#1f6feb 100%)' },
  { title: 'Expert Repairs, Maintenance & Equipment Supply', subtitle: 'Top picks from our range ? globally.', cta: 'Contact Us', link: '/inquiry', image: '/banners/banner-2.webp', fallback: 'linear-gradient(135deg,#0b1f33 0%,#144272 55%,#205295 100%)' },
  { title: 'Adapting to Your Industrial Challenges', subtitle: 'Innovation and integrity across Marine, Oil & Gas, Mining and Industry.', cta: 'Contact Us', link: '/inquiry', image: '/banners/banner-3.webp', fallback: 'linear-gradient(135deg,#0a2540 0%,#123a63 55%,#2a8fd6 100%)' },
  { title: 'We Supply Critical Components', subtitle: 'Equipment, repairs and maintenance that keep your operations running.', cta: 'Contact Us', link: '/inquiry', image: '/banners/banner-4.webp', fallback: 'linear-gradient(135deg,#06223b 0%,#0f4c81 50%,#2a8fd6 100%)' }
]

const SOLUTIONS = [
  { title: 'Marine, Industry & Energy Equipment', desc: 'Reliable equipment for every sector.', icon: '??' },
  { title: 'Seamless Repairs for Vessels & Industry', desc: 'Fast expert repairs.', icon: '??' },
  { title: 'End-to-End Maintenance & Parts Supply', desc: 'Maintenance & critical spares.', icon: '??' }
]

const PRODUCT_CATEGORIES = [
  { name: 'Fuel Injection Tester & HPU', icon: '??' },
  { name: 'Governor', icon: '???' },
  { name: 'Anchor & Anchor Chain', icon: '?' },
  { name: 'Engine Parts ? 2 Stroke', icon: '???' },
  { name: 'Engine Parts ? 4 Stroke', icon: '??' },
  { name: 'Navigation & Communication', icon: '??' },
  { name: 'Automation', icon: '??' },
  { name: 'Electrical', icon: '?' },
  { name: 'Hydraulic Motor, Pump, Cylinders, Winches, Cranes', icon: '??' },
  { name: 'Air Compressor', icon: '??' },
  { name: 'Refrigeration Compressor', icon: '??' },
  { name: 'Oil Purifier / Separator', icon: '???' },
  { name: 'Turbocharger & Spares', icon: '??' },
  { name: 'Air Starter', icon: '??' },
  { name: 'Pumps', icon: '?' },
  { name: 'Fresh Water Generator', icon: '??' },
  { name: 'Heat Exchanger', icon: '??' }
]

const BRANDS = ['W?rtsil?', 'MAN', 'Caterpillar', 'Cummins', 'ABB', 'Siemens', 'Alfa Laval', 'Yanmar', 'Mitsubishi', 'Kongsberg', 'Schaller', 'Bosch Rexroth']

const INDUSTRIES = [
  { name: 'Marine', icon: '??', desc: 'Shipping, offshore, ports, shipyards.' },
  { name: 'Oil & Gas', icon: '???', desc: 'Refineries, rigs, pipelines, platforms.' },
  { name: 'Mining', icon: '??', desc: 'Heavy equipment & site infrastructure.' },
  { name: 'Industrial', icon: '??', desc: 'Manufacturing & power plants.' }
]

export default function Home() {
  const [featured, setFeatured] = useState([])
  const [bannerIdx, setBannerIdx] = useState(0)
  const [imgFailed, setImgFailed] = useState({})

  useEffect(() => {
    supabase.from('products').select('*').eq('featured', true).order('created_at', { ascending: false }).limit(8)
      .then(({ data }) => setFeatured(data || []))
  }, [])

  useEffect(() => {
    const t = setInterval(() => setBannerIdx(i => (i + 1) % BANNERS.length), 6000)
    return () => clearInterval(t)
  }, [])

  const banner = BANNERS[bannerIdx]
  const useImage = banner.image && !imgFailed[bannerIdx]

  return (
    <div>
      <SEO title="Marine, Industrial & Energy Solutions" description="Vision International delivers integrated equipment, repair and maintenance solutions for Marine, Industrial and Energy sectors. Bhavnagar, Gujarat." canonical="/" />

      {/* HERO CAROUSEL */}
      <section key={bannerIdx} className="banner-slide" style={{ position: 'relative', width: '100%', height: 'var(--banner-height)', display: 'flex', alignItems: 'center', color: '#fff', overflow: 'hidden', background: useImage ? undefined : banner.fallback }}>
        {useImage && <img src={banner.image} alt={banner.title} className="banner-img" onError={() => setImgFailed(p => ({ ...p, [bannerIdx]: true }))} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', zIndex: 0 }} />}
        <div style={{ position: 'absolute', inset: 0, zIndex: 1, background: useImage ? 'linear-gradient(270deg,rgba(7,30,51,.52) 0%,rgba(7,30,51,.35) 30%,rgba(7,30,51,.08) 52%,rgba(7,30,51,0) 60%)' : 'radial-gradient(circle at 20% 20%,rgba(255,255,255,.12),transparent 55%)' }} />
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 2, width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'flex-end' }}>
          <div className="banner-text" style={{ maxWidth: 640, textAlign: 'right', textShadow: '0 2px 12px rgba(0,0,0,.45)' }}>
            <div style={{ display: 'inline-block', padding: '4px 14px', background: 'rgba(255,255,255,.15)', borderRadius: 20, fontSize: 12, marginBottom: 16 }}>Marine ? Industrial ? Energy</div>
            <h1 style={{ fontSize: 48, lineHeight: 1.1, margin: '0 0 16px', fontWeight: 800, textShadow: '0 3px 16px rgba(0,0,0,.55)' }}>{banner.title}</h1>
            <p style={{ fontSize: 17, opacity: .92, lineHeight: 1.55, margin: '0 0 24px' }}>{banner.subtitle}</p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
              <Link to={banner.link} className="btn" style={{ background: '#fff', color: '#071e33' }}>{banner.cta}</Link>
              <Link to="/products" className="btn" style={{ background: 'rgba(255,255,255,.15)', color: '#fff' }}>View Products</Link>
            </div>
          </div>
        </div>
        <div style={{ position: 'absolute', bottom: 18, left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: 8, zIndex: 3 }}>
          {BANNERS.map((_, i) => (
            <button
              key={i}
              onClick={() => setBannerIdx(i)}
              aria-label={`Slide ${i + 1}`}
              className={i === bannerIdx ? 'banner-dot-active' : ''}
              style={{
                width: i === bannerIdx ? 30 : 10,
                height: 10,
                borderRadius: 5,
                border: 'none',
                background: i === bannerIdx ? '#fff' : 'rgba(255,255,255,.4)',
                transition: 'all .3s cubic-bezier(.4,0,.2,1)',
                padding: 0,
                cursor: 'pointer',
                transform: i === bannerIdx ? 'scale(1.15)' : 'scale(1)'
              }}
            />
          ))}
        </div>
      </section>

      {/* ABOUT + VISION / MISSION / VALUE */}
      <section style={{ maxWidth: 1200, margin: '0 auto', padding: '72px 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'center', className: 'grid-2' }}>
          <div>
            <div style={{ fontSize: 13, color: '#1f6feb', fontWeight: 700, letterSpacing: 1.2, textTransform: 'uppercase', marginBottom: 10 }}>About Us</div>
            <h2 style={{ fontSize: 34, margin: '0 0 18px', lineHeight: 1.2 }}>A trusted partner for Marine, Industrial & Energy operations worldwide</h2>
            <p style={{ fontSize: 15, lineHeight: 1.8, color: '#3a4a5c', margin: 0 }}>
              Integrated solutions across the Marine, Industrial and Energy sectors â€” delivering equipment, repairs and maintenance you can rely on.
            </p>
            <p style={{ fontSize: 15, lineHeight: 1.8, color: '#3a4a5c' }}>
              Our mission is to be a trusted partner for businesses worldwide ? ensuring performance, durability and innovation at every stage.
            </p>
            <Link to="/about" className="btn" style={{ marginTop: 8 }}>Read More</Link>
          </div>
          <div style={{ display: 'grid', gap: 16 }}>
            {[
              { t: 'Our Vision', d: 'Global leadership in innovative, reliable solutions for Marine, Industrial and Energy.' },
              { t: 'Our Mission', d: 'Excellence in equipment, repair and maintenance services.' },
              { t: 'Our Values', d: 'Integrity, innovation and accountability in every engagement ? no matter the scale.' }
            ].map(v => (
              <div key={v.t} className="card" style={{ padding: 22 }}>
                <div style={{ fontWeight: 700, fontSize: 15, color: '#1f6feb', marginBottom: 6 }}>{v.t}</div>
                <div style={{ fontSize: 14, color: '#3a4a5c', lineHeight: 1.7 }}>{v.d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OUR SOLUTIONS */}
      <section style={{ background: '#fff', borderTop: '1px solid #e3eaf2', borderBottom: '1px solid #e3eaf2', padding: '72px 24px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 40 }}>
            <div style={{ fontSize: 13, color: '#1f6feb', fontWeight: 700, letterSpacing: 1.2, textTransform: 'uppercase', marginBottom: 10 }}>Our Solutions</div>
            <h2 style={{ fontSize: 32, margin: 0 }}>Integrated services, one partner</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: 24, className: 'grid-3' }}>
            {SOLUTIONS.map(s => (
              <div key={s.title} className="card" style={{ padding: 28 }}>
                <div style={{ fontSize: 40, marginBottom: 14 }}>{s.icon}</div>
                <h3 style={{ fontSize: 18, margin: '0 0 10px' }}>{s.title}</h3>
                <p style={{ fontSize: 14, color: '#6b7c8f', lineHeight: 1.7, margin: '0 0 16px' }}>{s.desc}</p>
                <Link to="/products" style={{ fontSize: 14, color: '#1f6feb', fontWeight: 600 }}>Read More ?</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCT CATEGORIES */}
      <section style={{ maxWidth: 1200, margin: '0 auto', padding: '72px 24px' }}>
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <div style={{ fontSize: 13, color: '#1f6feb', fontWeight: 700, letterSpacing: 1.2, textTransform: 'uppercase', marginBottom: 10 }}>Our Products</div>
          <h2 style={{ fontSize: 32, margin: 0 }}>Browse by category</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(230px,1fr))', gap: 14 }}>
          {PRODUCT_CATEGORIES.map(c => (
            <Link key={c.name} to={`/products?cat=${encodeURIComponent(c.name)}`} className="card" style={{ padding: 18, display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ fontSize: 28 }}>{c.icon}</div>
              <div style={{ fontWeight: 600, fontSize: 14 }}>{c.name}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      {featured.length > 0 && (
        <section style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px 72px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', marginBottom: 24 }}>
            <div>
              <h2 style={{ fontSize: 28, margin: '0 0 6px' }}>Featured Products</h2>
              <p style={{ color: '#6b7c8f', margin: 0 }}>Top picks from our range</p>
            </div>
            <Link to="/products" style={{ fontSize: 14, color: '#1f6feb', fontWeight: 600 }}>View all ?</Link>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(260px,1fr))', gap: 20 }}>
            {featured.map(p => (
              <Link key={p.id} to={`/product/${p.id}`} className="card" style={{ padding: 16 }}>
                {p.image_url ? <img src={p.image_url} alt={p.name} style={{ width: '100%', height: 170, objectFit: 'cover', borderRadius: 8, marginBottom: 12 }} loading="lazy" /> : <div style={{ width: '100%', height: 170, background: 'linear-gradient(135deg,#e8f0fa,#cfe0f5)', borderRadius: 8, marginBottom: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 48 }}>??</div>}
                <h3 style={{ margin: '0 0 6px', fontSize: 15 }}>{p.name}</h3>
                <p style={{ fontSize: 13, color: '#6b7c8f', margin: '0 0 10px', minHeight: 36 }}>{p.short_description || p.description?.slice(0, 70)}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 12, color: '#1f6feb', fontWeight: 600 }}>{p.category || 'Marine'}</span>
                  {p.stock > 0 ? <span style={{ fontSize: 11, color: '#2e7d32' }}>In stock</span> : <span style={{ fontSize: 11, color: '#c62828' }}>Enquire</span>}
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* WHY CHOOSE US */}
      <section style={{ background: 'linear-gradient(135deg,#071e33 0%,#0f3b63 60%,#1f6feb 100%)', color: '#fff', padding: '72px 24px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 40 }}>
            <div style={{ fontSize: 13, opacity: .85, fontWeight: 700, letterSpacing: 1.2, textTransform: 'uppercase', marginBottom: 10 }}>Why Choose Us</div>
            <h2 style={{ fontSize: 32, margin: 0 }}>Reliable. Responsive. Global.</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 28, className: 'grid-4' }}>
            {[
              { t: 'Global Supply Chain', d: 'Global sourcing and delivery.' },
              { t: 'Technical Expertise', d: 'Decades of engine, hydraulic & automation expertise.' },
              { t: 'Fast Turnaround', d: 'Fast dispatch of critical spares.' },
              { t: 'End-to-End Support', d: 'Supply, repair and maintenance under one roof.' }
            ].map(f => (
              <div key={f.t}>
                <h3 style={{ fontSize: 17, margin: '0 0 8px' }}>{f.t}</h3>
                <p style={{ fontSize: 14, lineHeight: 1.7, opacity: .85, margin: 0 }}>{f.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section style={{ maxWidth: 1200, margin: '0 auto', padding: '72px 24px' }}>
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <div style={{ fontSize: 13, color: '#1f6feb', fontWeight: 700, letterSpacing: 1.2, textTransform: 'uppercase', marginBottom: 10 }}>Industries</div>
          <h2 style={{ fontSize: 32, margin: 0 }}>Sectors we serve worldwide</h2>
        </div>

        {/* 2-column grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0,1fr))', gap: 24, className: 'grid-2' }}>
          {[
            { name: 'Marine', img: '/serve-images/serve-1.webp', desc: 'Shipping, offshore, ports, shipyards.' },
            { name: 'Oil & Gas', img: '/serve-images/serve-2.webp', desc: 'Refineries, rigs, pipelines, platforms.' },
            { name: 'Mining', img: '/serve-images/serve-3.webp', desc: 'Heavy equipment & site infrastructure.' },
            { name: 'Industrial', img: '/serve-images/serve-4.webp', desc: 'Manufacturing & power plants.' }
          ].map(ind => (
            <div key={ind.name} style={{
              position: 'relative',
              overflow: 'hidden',
              borderRadius: 16,
              background: '#0b1f33',
              boxShadow: '0 4px 18px rgba(7,30,51,.15)',
              minHeight: 260
            }}>
              <img
                src={ind.img}
                alt={ind.name}
                loading="lazy"
                style={{
                  position: 'absolute', inset: 0,
                  width: '100%', height: '100%',
                  objectFit: 'cover',
                  transition: 'transform .5s ease'
                }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.06)' }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)' }}
                onError={e => { e.currentTarget.style.display = 'none' }}
              />
              <div style={{
                position: 'absolute', inset: 0,
                background: 'linear-gradient(180deg,rgba(7,30,51,.10) 0%,rgba(7,30,51,.85) 100%)'
              }} />
              <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: 24, color: '#fff' }}>
                <h3 style={{ margin: '0 0 6px', fontSize: 20, fontWeight: 700 }}>{ind.name}</h3>
                <p style={{ margin: 0, fontSize: 13.5, color: '#dbe7f5', lineHeight: 1.55 }}>{ind.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* BRANDS */}
      <section style={{ maxWidth: 1200, margin: '0 auto', padding: '72px 24px' }}>
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <h2 style={{ fontSize: 28, margin: 0 }}>Brands We Deal With</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(140px,1fr))', gap: 16 }}>
          {BRANDS.map((b, i) => (
            <div key={b} className="card" style={{ padding: 20, textAlign: 'center', fontWeight: 600, fontSize: 14, color: '#3a4a5c', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 70 }}>
              <img
                src={`/brands/brand-${i + 1}.png`}
                alt={b}
                style={{ maxHeight: 44, maxWidth: '100%', objectFit: 'contain' }}
                onError={e => { e.currentTarget.style.display = 'none'; if (e.currentTarget.nextSibling) e.currentTarget.nextSibling.style.display = 'inline' }}
              />
              <span style={{ display: 'none' }}>{b}</span>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px 72px' }}>
        <div className="card" style={{ padding: 48, textAlign: 'center', background: 'linear-gradient(135deg,#071e33,#1f6feb)', color: '#fff', border: 'none' }}>
          <h2 style={{ fontSize: 30, margin: '0 0 12px' }}>Browse by category</h2>
          <p style={{ opacity: .9, margin: '0 0 24px', fontSize: 16 }}>Get a quote for your requirement.</p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/inquiry" className="btn" style={{ background: '#fff', color: '#071e33' }}>Inquiry Now</Link>
            <Link to="/contact" className="btn" style={{ background: 'rgba(255,255,255,.15)', color: '#fff' }}>Contact Us</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
