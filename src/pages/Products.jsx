import { useEffect, useState, useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { SEO } from '../lib/seo.jsx'

export default function Products() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchParams, setSearchParams] = useSearchParams()
  const [search, setSearch] = useState('')
  const category = searchParams.get('cat') || ''

  useEffect(() => {
    setLoading(true)
    let q = supabase.from('products').select('*').order('created_at', { ascending: false })
    if (category) q = q.eq('category', category)
    q.then(({ data }) => { setProducts(data || []); setLoading(false) })
  }, [category])

  const categories = useMemo(() => {
    const set = new Set(products.map(p => p.category).filter(Boolean))
    return [...set].sort()
  }, [products])

  const filtered = useMemo(() => {
    if (!search) return products
    const s = search.toLowerCase()
    return products.filter(p => (p.name || '').toLowerCase().includes(s) || (p.description || '').toLowerCase().includes(s))
  }, [products, search])

  const seoTitle = category ? `${category} ? Products` : 'All Products'
  const seoDesc = category
    ? `Browse ${category} from Vision International. Hydrological and meteorological instruments manufactured in Haridwar, India.`
    : 'Browse the complete range of hydrological, meteorological and environmental monitoring instruments from Vision International.'

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '40px 24px' }}>
      <SEO title={seoTitle} description={seoDesc} canonical="/products" />
      <h1 style={{ fontSize: 32, marginBottom: 8 }}>Products</h1>
      <p style={{ color: '#6b7c8f', marginTop: 0, marginBottom: 24 }}>Browse our complete range of monitoring instruments</p>

      <div style={{ display: 'flex', gap: 12, marginBottom: 24, flexWrap: 'wrap' }}>
        <input placeholder="Search products..." value={search} onChange={e => setSearch(e.target.value)} style={{ maxWidth: 320 }} />
        <select value={category} onChange={e => { const v = e.target.value; if (v) setSearchParams({ cat: v }); else setSearchParams({}) }} style={{ maxWidth: 240 }}>
          <option value="">All categories</option>
          {categories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      {loading ? (
        <p>Loading products...</p>
      ) : filtered.length === 0 ? (
        <p style={{ color: '#6b7c8f' }}>No products found.</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(260px,1fr))', gap: 20 }}>
          {filtered.map(p => (
            <Link key={p.id} to={`/product/${p.id}`} className="card" style={{ padding: 16 }}>
              {p.image_url ? (
                <img src={p.image_url} alt={p.name} style={{ width: '100%', height: 170, objectFit: 'cover', borderRadius: 8, marginBottom: 12 }} loading="lazy" />
              ) : (
                <div style={{ width: '100%', height: 170, background: '#eef3f9', borderRadius: 8, marginBottom: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#9bb0c7', fontSize: 36 }}>??</div>
              )}
              <h3 style={{ margin: '0 0 6px', fontSize: 15 }}>{p.name}</h3>
              <p style={{ fontSize: 13, color: '#6b7c8f', margin: '0 0 10px', minHeight: 36 }}>{p.short_description || p.description?.slice(0, 70)}</p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <strong style={{ color: '#1f6feb' }}>?{p.price}</strong>
                <span style={{ fontSize: 11, color: p.stock > 0 ? '#2e7d32' : '#c62828' }}>
                  {p.stock > 0 ? `In stock (${p.stock})` : 'Out of stock'}
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
