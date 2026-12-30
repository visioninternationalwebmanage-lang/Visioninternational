import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { SEO } from '../lib/seo.jsx'

export default function Inquiry() {
  const [searchParams] = useSearchParams()
  const [products, setProducts] = useState([])
  const [form, setForm] = useState({
    name: '', email: '', phone: '', company: '',
    product: searchParams.get('product') || '', message: ''
  })
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    supabase.from('products').select('name').order('name')
      .then(({ data }) => setProducts(data || []))
  }, [])

  async function submit(e) {
    e.preventDefault()
    setError('')
    const { error } = await supabase.from('inquiries').insert([{
      name: form.name,
      email: form.email,
      phone: form.phone,
      company: form.company,
      product: form.product,
      message: form.message
    }])
    if (error) { setError(error.message); return }
    await supabase.from('notifications').insert([{
      title: 'New inquiry received',
      body: `${form.name} ? ${form.product || 'General'}`
    }])
    setSent(true)
  }

  return (
    <div style={{ maxWidth: 700, margin: '0 auto', padding: '50px 24px' }}>
      <SEO
        title="Request a Quote"
        description="Send an inquiry to Vision International for hydrological and meteorological instruments. Get pricing, specifications and delivery details."
        canonical="/inquiry"
      />
      <h1 style={{ fontSize: 34, marginBottom: 8 }}>Request a Quote</h1>
      <p style={{ color: '#6b7c8f', marginTop: 0 }}>Tell us what you need and we'll respond within 24 hours</p>
      <div className="card" style={{ padding: 28, marginTop: 20 }}>
        {sent ? (
          <div style={{ padding: 20, background: '#e8f5e9', borderRadius: 8, fontSize: 14 }}>
            ? Thank you! Your inquiry has been received. We'll contact you shortly.
          </div>
        ) : (
          <form onSubmit={submit} style={{ display: 'grid', gap: 14 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
              <div>
                <label style={{ fontSize: 13, fontWeight: 600, display: 'block', marginBottom: 6 }}>Name *</label>
                <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
              </div>
              <div>
                <label style={{ fontSize: 13, fontWeight: 600, display: 'block', marginBottom: 6 }}>Email *</label>
                <input type="email" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
              <div>
                <label style={{ fontSize: 13, fontWeight: 600, display: 'block', marginBottom: 6 }}>Phone</label>
                <input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
              </div>
              <div>
                <label style={{ fontSize: 13, fontWeight: 600, display: 'block', marginBottom: 6 }}>Company</label>
                <input value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} />
              </div>
            </div>
            <div>
              <label style={{ fontSize: 13, fontWeight: 600, display: 'block', marginBottom: 6 }}>Product of Interest</label>
              <select value={form.product} onChange={e => setForm({ ...form, product: e.target.value })}>
                <option value="">? General Inquiry ?</option>
                {products.map(p => <option key={p.name} value={p.name}>{p.name}</option>)}
              </select>
            </div>
            <div>
              <label style={{ fontSize: 13, fontWeight: 600, display: 'block', marginBottom: 6 }}>Message *</label>
              <textarea rows={5} required value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} />
            </div>
            {error && <div style={{ padding: 10, borderRadius: 8, fontSize: 13, background: '#ffebee', color: '#c62828' }}>{error}</div>}
            <button className="btn" type="submit">Submit Inquiry</button>
          </form>
        )}
      </div>
    </div>
  )
}
