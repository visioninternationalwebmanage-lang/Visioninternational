import { useState } from 'react'
import { SEO } from '../lib/seo.jsx'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  function submit(e) {
    e.preventDefault()
    setSent(true)
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)
    window.location.href = `mailto:info@visioninternationalco.in?subject=Enquiry from website&body=${body}`
  }

  return (
    <div style={{ maxWidth: 700, margin: '0 auto', padding: '50px 24px' }}>
      <SEO
        title="Contact Us"
        description="Contact Vision International for hydrological and meteorological instrument quotes, technical information, and calibration services."
        canonical="/contact"
      />
      <h1 style={{ fontSize: 34, marginBottom: 8 }}>Contact Us</h1>
      <p style={{ color: '#6b7c8f', marginTop: 0 }}>Request a quote or technical information</p>
      <div className="card" style={{ padding: 28, marginTop: 20 }}>
        {sent ? (
          <div style={{ padding: 20, background: '#e8f5e9', borderRadius: 8, fontSize: 14 }}>
            ? Thank you! Your email client should have opened. If not, write to <strong>info@visioninternationalco.in</strong>.
          </div>
        ) : (
          <form onSubmit={submit} style={{ display: 'grid', gap: 14 }}>
            <div>
              <label style={{ fontSize: 13, fontWeight: 600, display: 'block', marginBottom: 6 }}>Name</label>
              <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
            </div>
            <div>
              <label style={{ fontSize: 13, fontWeight: 600, display: 'block', marginBottom: 6 }}>Email</label>
              <input type="email" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
            </div>
            <div>
              <label style={{ fontSize: 13, fontWeight: 600, display: 'block', marginBottom: 6 }}>Message</label>
              <textarea rows={6} required value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} />
            </div>
            <button className="btn" type="submit">Send Message</button>
          </form>
        )}
      </div>
    </div>
  )
}
