import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { SEO, ProductJsonLd } from '../lib/seo.jsx'

export default function ProductDetail() {
  const { id } = useParams()
  const [p, setP] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase.from('products').select('*').eq('id', id).single()
      .then(({ data }) => { setP(data); setLoading(false) })
  }, [id])

  if (loading) return <p style={{ padding: 40 }}>Loading...</p>
  if (!p) return <p style={{ padding: 40 }}>Product not found. <Link to="/products">Back to products</Link></p>

  const seoDesc = p.short_description || p.description?.slice(0, 155) || `Buy ${p.name} from Vision International.`

  return (
    <div style={{ maxWidth: 1000, margin: '0 auto', padding: '40px 24px' }}>
      <SEO title={p.name} description={seoDesc} canonical={`/product/${p.id}`} image={p.image_url} type="product" />
      <ProductJsonLd product={p} />

      <Link to="/products" style={{ fontSize: 13, color: '#1f6feb' }}>? Back to products</Link>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32, marginTop: 20 }}>
        <div className="card" style={{ padding: 20 }}>
          {p.image_url ? (
            <img src={p.image_url} alt={p.name} style={{ width: '100%', borderRadius: 8 }} />
          ) : (
            <div style={{ width: '100%', height: 300, background: '#eef3f9', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 60, color: '#9bb0c7' }}>??</div>
          )}
        </div>
        <div>
          {p.category && <div style={{ display: 'inline-block', padding: '3px 10px', background: '#eef3f9', color: '#1f6feb', borderRadius: 12, fontSize: 12, marginBottom: 10 }}>{p.category}</div>}
          <h1 style={{ fontSize: 28, margin: '0 0 12px' }}>{p.name}</h1>
          <div style={{ fontSize: 26, fontWeight: 700, color: '#1f6feb', marginBottom: 20 }}>?{p.price}</div>
          <p style={{ fontSize: 15, lineHeight: 1.7, color: '#3a4a5c' }}>{p.description}</p>
          {p.sku && <p style={{ fontSize: 13, color: '#6b7c8f' }}>SKU: {p.sku}</p>}
          <div style={{ marginTop: 20, padding: 16, background: p.stock > 0 ? '#e8f5e9' : '#ffebee', borderRadius: 8, fontSize: 14 }}>
            {p.stock > 0 ? `? In stock ? ${p.stock} units available` : '? Currently out of stock'}
          </div>
          <div style={{ marginTop: 20, display: 'flex', gap: 10 }}>
            <Link to={`/inquiry?product=${encodeURIComponent(p.name)}`} className="btn" style={{ flex: 1 }}>Send Inquiry</Link>
          </div>
        </div>
      </div>
      {p.specs && Object.keys(p.specs).length > 0 && (
        <div className="card" style={{ marginTop: 32, padding: 24 }}>
          <h2 style={{ fontSize: 20, marginTop: 0 }}>Specifications</h2>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <tbody>
              {Object.entries(p.specs).map(([k, v]) => (
                <tr key={k} style={{ borderBottom: '1px solid #eef3f9' }}>
                  <td style={{ padding: '10px 0', fontWeight: 600, width: 200, fontSize: 14 }}>{k}</td>
                  <td style={{ padding: '10px 0', fontSize: 14, color: '#3a4a5c' }}>{String(v)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
