import { useEffect, useMemo, useRef, useState } from 'react'
import { api, absoluteUrl } from '../api'
import { Link } from 'react-router-dom'
import { useCart } from '../state/cart'
import { useWishlist } from '../state/wishlist'

export default function Catalog() {
  const [items, setItems] = useState([])
  const [q, setQ] = useState('')
  const [category, setCategory] = useState('')
  const [categories, setCategories] = useState([])
  const [sort, setSort] = useState('date_desc')
  const { add } = useCart()
  const { toggle, has } = useWishlist()
  const debounceRef = useRef(0)

  const load = async () => {
    const { data } = await api.get('/products', { params: { q, category, sort } })
    setItems(data)
  }
  useEffect(() => { load() }, [sort, category])
  useEffect(() => {
    api.get('/products/meta/categories/list').then(({ data }) => setCategories(data))
  }, [])

  useEffect(() => {
    clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(() => { load() }, 350)
    return () => clearTimeout(debounceRef.current)
  }, [q])

  return (
    <div className="container">
      <h2 style={{ color: 'var(--primary)' }}>Products</h2>
      <div style={{ display: 'flex', gap: 12, marginBottom: 16, flexWrap: 'wrap' }}>
        <input className="input" placeholder="Search products..." value={q} onChange={e => setQ(e.target.value)} style={{ flex: '1 1 320px' }} />
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button className="btn" style={{ background: category==='' ? 'var(--primary)' : '#ddd', color: category==='' ? '#fff':'#222' }} onClick={() => setCategory('')}>All</button>
          {categories.map(c => (
            <button key={c} className="btn" style={{ background: category===c ? 'var(--primary)' : '#ddd', color: category===c ? '#fff':'#222' }} onClick={() => setCategory(c)}>{c}</button>
          ))}
        </div>
        <select className="input" value={sort} onChange={e => setSort(e.target.value)}>
          <option value="date_desc">Newest</option>
          <option value="date_asc">Oldest</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
        </select>
      </div>
      <div className="row">
        {items.map(p => (
          <div className="col-6" key={p._id}>
            <div className="card" style={{ display: 'grid', gridTemplateColumns: '140px 1fr', gap: 16 }}>
              {p.imageUrl && <img src={absoluteUrl(p.imageUrl)} alt={p.name} style={{ width: 140, height: 140, objectFit: 'cover', borderRadius: 10 }} />}
              <div style={{ textAlign: 'left', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <Link to={`/product/${p._id}`} style={{ color: 'var(--primary)', fontWeight: 800, fontSize: 18 }}>{p.name}</Link>
                  <div className="mt-1">₹{p.price} • {p.category}</div>
                </div>
                <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
                  <button type="button" className="btn" onClick={(e) => { e.preventDefault(); e.stopPropagation(); add(p, 1) }}>Add to Cart</button>
                  <button type="button" className="btn btn-secondary" onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggle(p) }}>{has(p._id) ? 'Wishlisted' : 'Wishlist'}</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}


