import { useEffect, useState, useCallback } from 'react'
import { supabase, uploadProductImage } from '../lib/supabase'

const emptyForm = { name: '', description: '', short_description: '', price: '', category: '', image_url: '', stock: '', sku: '', featured: false }

export default function Admin() {
  const [session, setSession] = useState(null)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [products, setProducts] = useState([])
  const [notifications, setNotifications] = useState([])
  const [form, setForm] = useState(emptyForm)
  const [msg, setMsg] = useState('')
  const [msgType, setMsgType] = useState('info')
  const [editingId, setEditingId] = useState(null)
  const [uploading, setUploading] = useState(false)
  const [uploadError, setUploadError] = useState('')

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => setSession(session))
    const { data: listener } = supabase.auth.onAuthStateChange((_e, s) => setSession(s))
    return () => listener.subscription.unsubscribe()
  }, [])

  const loadProducts = useCallback(async () => {
    const { data } = await supabase.from('products').select('*').order('created_at', { ascending: false })
    setProducts(data || [])
  }, [])

  const loadNotifications = useCallback(async () => {
    const { data } = await supabase.from('notifications').select('*').order('created_at', { ascending: false }).limit(50)
    setNotifications(data || [])
  }, [])

  useEffect(() => {
    if (!session) return
    loadProducts()
    loadNotifications()
    const channel = supabase
      .channel('admin:notifications')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'notifications' },
        payload => setNotifications(prev => [payload.new, ...prev].slice(0, 50)))
      .subscribe()
    return () => { supabase.removeChannel(channel) }
  }, [session, loadProducts, loadNotifications])

  async function login() {
    const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password })
    if (error) { setMsg(`${error.code || ''} ? ${error.message}`); setMsgType('error') }
    else { setMsg(''); setMsgType('info') }
  }

  async function handleImageUpload(e) {
    const file = e.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith('image/')) { setUploadError('Please select an image file'); return }
    if (file.size > 5 * 1024 * 1024) { setUploadError('Image must be under 5MB'); return }
    setUploadError('')
    setUploading(true)
    try {
      const url = await uploadProductImage(file)
      setForm(prev => ({ ...prev, image_url: url }))
    } catch (err) {
      setUploadError(err.message || 'Upload failed')
    } finally {
      setUploading(false)
    }
  }

  async function saveProduct() {
    if (!form.name) { setMsg('Product name is required'); setMsgType('error'); return }
    const payload = {
      name: form.name,
      description: form.description,
      short_description: form.short_description,
      price: parseFloat(form.price) || 0,
      category: form.category,
      image_url: form.image_url,
      stock: parseInt(form.stock) || 0,
      sku: form.sku,
      featured: !!form.featured
    }
    if (editingId) {
      const { error } = await supabase.from('products').update(payload).eq('id', editingId)
      if (error) { setMsg(error.message); setMsgType('error'); return }
      setMsg('Product updated'); setMsgType('success')
    } else {
      const { error } = await supabase.from('products').insert([payload])
      if (error) { setMsg(error.message); setMsgType('error'); return }
      await supabase.from('notifications').insert([{ title: 'New product added', body: form.name }])
      setMsg('Product added'); setMsgType('success')
    }
    setForm(emptyForm); setEditingId(null)
    loadProducts(); loadNotifications()
  }

  function editProduct(p) {
    setEditingId(p.id)
    setForm({
      name: p.name || '', description: p.description || '', short_description: p.short_description || '',
      price: p.price ?? '', category: p.category || '', image_url: p.image_url || '',
      stock: p.stock ?? '', sku: p.sku || '', featured: !!p.featured
    })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  async function deleteProduct(id) {
    if (!confirm('Delete this product?')) return
    await supabase.from('products').delete().eq('id', id)
    loadProducts()
  }

  async function markRead(id) {
    await supabase.from('notifications').update({ read: true }).eq('id', id)
    loadNotifications()
  }

  async function markAllRead() {
    await supabase.from('notifications').update({ read: true }).eq('read', false)
    loadNotifications()
  }

  if (!session) {
    return (
      <div style={{ maxWidth: 380, margin: '100px auto', padding: 24 }}>
        <div className="card" style={{ padding: 32 }}>
          <h2 style={{ marginTop: 0 }}>Admin Login</h2>
          <div style={{ display: 'grid', gap: 12 }}>
            <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
            <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} onKeyDown={e => e.key === 'Enter' && login()} />
            <button className="btn" onClick={login}>Sign In</button>
            {msg && <div style={{ padding: 10, borderRadius: 8, fontSize: 13, background: '#ffebee', color: '#c62828' }}>{msg}</div>}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: 24 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <h1 style={{ margin: 0 }}>Admin Panel</h1>
        <button className="btn btn-secondary btn-sm" onClick={() => supabase.auth.signOut()}>Sign Out</button>
      </div>

      {msg && (
        <div style={{ padding: 12, borderRadius: 8, marginBottom: 16, fontSize: 14, background: msgType === 'error' ? '#ffebee' : '#e8f5e9', color: msgType === 'error' ? '#c62828' : '#2e7d32' }}>
          {msg}
        </div>
      )}

      {/* Notifications */}
      <div className="card" style={{ padding: 20, marginBottom: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <h2 style={{ margin: 0, fontSize: 18 }}>Notifications ({notifications.filter(n => !n.read).length} unread)</h2>
          <button className="btn btn-secondary btn-sm" onClick={markAllRead}>Mark all read</button>
        </div>
        {notifications.length === 0 ? (
          <p style={{ color: '#6b7c8f', fontSize: 14 }}>No notifications yet</p>
        ) : (
          <div style={{ maxHeight: 200, overflow: 'auto' }}>
            {notifications.map(n => (
              <div key={n.id} style={{ padding: '10px 0', borderBottom: '1px solid #eef3f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center', opacity: n.read ? 0.55 : 1 }}>
                <div>
                  <strong style={{ fontSize: 14 }}>{n.title}</strong>
                  <div style={{ fontSize: 13, color: '#6b7c8f' }}>{n.body}</div>
                </div>
                {!n.read && <button className="btn btn-secondary btn-sm" onClick={() => markRead(n.id)}>Mark read</button>}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add/Edit form */}
      <div className="card" style={{ padding: 20, marginBottom: 24 }}>
        <h2 style={{ marginTop: 0, fontSize: 18 }}>{editingId ? 'Edit Product' : 'Add Product'}</h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <input placeholder="Product name *" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
          <input placeholder="Category" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} />
          <input placeholder="Price (?)" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} />
          <input placeholder="Stock quantity" value={form.stock} onChange={e => setForm({ ...form, stock: e.target.value })} />
          <input placeholder="SKU" value={form.sku} onChange={e => setForm({ ...form, sku: e.target.value })} />

          {/* Image upload */}
          <div style={{ gridColumn: '1 / -1' }}>
            <label style={{ fontSize: 13, fontWeight: 600, display: 'block', marginBottom: 6 }}>Product Image</label>
            <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
              {form.image_url && (
                <img src={form.image_url} alt="preview" style={{ width: 80, height: 80, objectFit: 'cover', borderRadius: 8, border: '1px solid #e3eaf2' }} />
              )}
              <input type="file" accept="image/*" onChange={handleImageUpload} disabled={uploading} style={{ maxWidth: 320 }} />
              {uploading && <span style={{ fontSize: 13, color: '#1f6feb' }}>Uploading...</span>}
              {form.image_url && (
                <button type="button" className="btn btn-secondary btn-sm" onClick={() => setForm({ ...form, image_url: '' })}>Remove</button>
              )}
            </div>
            {uploadError && <div style={{ color: '#c62828', fontSize: 13, marginTop: 6 }}>{uploadError}</div>}
          </div>

          <input placeholder="Short description" value={form.short_description} onChange={e => setForm({ ...form, short_description: e.target.value })} style={{ gridColumn: '1 / -1' }} />
          <textarea placeholder="Full description" rows={3} value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} style={{ gridColumn: '1 / -1' }} />
          <label style={{ display: 'flex', alignItems: 'center', gap: 8, gridColumn: '1 / -1', fontSize: 14 }}>
            <input type="checkbox" checked={form.featured} onChange={e => setForm({ ...form, featured: e.target.checked })} style={{ width: 'auto' }} />
            Featured product (shown on homepage)
          </label>
        </div>
        <div style={{ marginTop: 14, display: 'flex', gap: 10 }}>
          <button className="btn" onClick={saveProduct}>{editingId ? 'Save Changes' : 'Add Product'}</button>
          {editingId && <button className="btn btn-secondary" onClick={() => { setEditingId(null); setForm(emptyForm) }}>Cancel</button>}
        </div>
      </div>

      {/* Product list */}
      <div className="card" style={{ padding: 20 }}>
        <h2 style={{ marginTop: 0, fontSize: 18 }}>Products ({products.length})</h2>
        {products.length === 0 ? (
          <p style={{ color: '#6b7c8f' }}>No products yet. Add your first product above.</p>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
              <thead>
                <tr style={{ background: '#f5f8fb' }}>
                  <th style={{ padding: 10, textAlign: 'left' }}>Name</th>
                  <th style={{ padding: 10, textAlign: 'left' }}>Category</th>
                  <th style={{ padding: 10, textAlign: 'left' }}>Price</th>
                  <th style={{ padding: 10, textAlign: 'left' }}>Stock</th>
                  <th style={{ padding: 10, textAlign: 'left' }}>Featured</th>
                  <th style={{ padding: 10, textAlign: 'left' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map(p => (
                  <tr key={p.id} style={{ borderBottom: '1px solid #eef3f9' }}>
                    <td style={{ padding: 10 }}>{p.name}</td>
                    <td style={{ padding: 10, color: '#6b7c8f' }}>{p.category || '?'}</td>
                    <td style={{ padding: 10 }}>?{p.price}</td>
                    <td style={{ padding: 10 }}>{p.stock}</td>
                    <td style={{ padding: 10 }}>{p.featured ? '?' : '?'}</td>
                    <td style={{ padding: 10 }}>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button className="btn btn-secondary btn-sm" onClick={() => editProduct(p)}>Edit</button>
                        <button className="btn btn-danger btn-sm" onClick={() => deleteProduct(p.id)}>Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
