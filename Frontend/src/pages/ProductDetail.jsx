import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { api, absoluteUrl } from '../api'
import { useCart } from '../state/cart'
import { useWishlist } from '../state/wishlist'

export default function ProductDetail() {
  const { id } = useParams()
  const [p, setP] = useState(null)
  const { add } = useCart()
  const { toggle, has } = useWishlist()

  useEffect(() => {
    api.get(`/products/${id}`).then(({ data }) => setP(data))
  }, [id])

  if (!p) return <div className="container">Loading...</div>
  return (
    <div className="container">
      <div className="row">
        <div className="col-6">
          {p.imageUrl && <img src={absoluteUrl(p.imageUrl)} alt={p.name} style={{ width: '100%', maxWidth: 520, borderRadius: 16, boxShadow: '0 8px 28px rgba(0,0,0,.08)' }} />}
        </div>
        <div className="col-6">
          <h2 style={{ color: 'var(--primary)', fontSize: 28, marginBottom: 8 }}>{p.name}</h2>
          <div style={{ fontSize: 22, fontWeight: 700 }}>₹{p.price}</div>
          <div className="mt-1">Category: {p.category}</div>
          <p className="mt-2" style={{ lineHeight: 1.6 }}>{p.description}</p>
          <div style={{ display: 'flex', gap: 8 }}>
            <button type="button" className="btn" onClick={() => add(p, 1)}>Add to Cart</button>
            <button type="button" className="btn btn-secondary" onClick={() => toggle(p)}>{has(p._id) ? 'Wishlisted' : 'Wishlist'}</button>
          </div>
        </div>
      </div>
    </div>
  )
}


