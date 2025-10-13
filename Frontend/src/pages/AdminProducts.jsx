import { useEffect, useState } from 'react'
import { api, absoluteUrl } from '../api'

export default function AdminProducts() {
  const empty = { name: '', price: '', stock: '', category: '', description: '', image: null }
  const [items, setItems] = useState([])
  const [form, setForm] = useState(empty)
  const [editingId, setEditingId] = useState(null)

  const load = async () => {
    const { data } = await api.get('/products')
    setItems(data)
  }
  useEffect(() => { load() }, [])

  const onChange = (e) => {
    const { name, value, files } = e.target
    setForm(f => ({ ...f, [name]: files ? files[0] : value }))
  }

  const submit = async (e) => {
    e.preventDefault()
    try {
      const fd = new FormData()
      Object.entries(form).forEach(([k, v]) => {
        if (v !== null && v !== undefined && v !== '') fd.append(k, v)
      })
      if (editingId) {
        await api.put(`/products/${editingId}`, fd)
      } else {
        await api.post('/products', fd)
      }
      setForm(empty); setEditingId(null); await load()
      alert('Saved')
    } catch (err) {
      const msg = err.response?.data?.message || err.message || 'Failed to save'
      alert(msg)
    }
  }

  const edit = (p) => {
    setEditingId(p._id)
    setForm({
      name: p.name ?? '',
      price: p.price ?? '',
      stock: p.stock ?? '',
      category: p.category ?? '',
      description: p.description ?? '',
      image: null
    })
  }

  const del = async (id) => { await api.delete(`/products/${id}`); await load() }

  return (
    <div className="container">
      <h2 style={{ color: 'var(--primary)' }}>Admin: Products</h2>
      <div className="row">
        <div className="col-6">
          <div className="card">
            <h3>{editingId ? 'Edit Product' : 'Add Product'}</h3>
            <form onSubmit={submit}>
              <div style={{ marginBottom: 12 }}>
                <label>Name</label>
                <input className="input" name="name" value={form.name} onChange={onChange} placeholder="e.g., Nike Air Jordan 1" />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div>
                  <label>Price</label>
                  <input className="input" name="price" value={form.price} onChange={onChange} type="number" step="0.01" placeholder="1999" />
                </div>
                <div>
                  <label>Stock</label>
                  <input className="input" name="stock" value={form.stock} onChange={onChange} type="number" placeholder="50" />
                </div>
              </div>
              <div style={{ marginTop: 12 }}>
                <label>Category</label>
                <input className="input" name="category" value={form.category} onChange={onChange} placeholder="Electronics" />
              </div>
              <div style={{ marginTop: 12 }}>
                <label>Description</label>
                <textarea className="input" name="description" value={form.description} onChange={onChange} rows={3} placeholder="Short product description" />
              </div>
              <div style={{ marginTop: 12 }}>
                <label>Image</label>
                <input className="input" name="image" onChange={onChange} type="file" accept="image/*" />
              </div>
              <div style={{ marginTop: 16 }}>
                <button className="btn">{editingId ? 'Update' : 'Create'}</button>
                {editingId && <button type="button" className="btn" style={{ marginLeft: 8, background: '#999' }} onClick={() => { setEditingId(null); setForm(empty) }}>Cancel</button>}
              </div>
            </form>
          </div>
        </div>
        <div className="col-6">
          <div className="card">
            <h3>Products</h3>
            <div style={{ display: 'grid', gap: 12 }}>
              {items.map(p => (
                <div key={p._id} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  {p.imageUrl && <img src={absoluteUrl(p.imageUrl)} alt={p.name} style={{ width: 64, height: 64, objectFit: 'cover', borderRadius: 8 }} />}
                  <div style={{ flex: 1, textAlign: 'left' }}>
                    <div style={{ fontWeight: 600 }}>{p.name}</div>
                    <div>${p.price} • {p.category} • Stock: {p.stock}</div>
                  </div>
                  <button className="btn" onClick={() => edit(p)}>Edit</button>
                  <button className="btn" style={{ background: '#e11' }} onClick={() => del(p._id)}>Delete</button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}


