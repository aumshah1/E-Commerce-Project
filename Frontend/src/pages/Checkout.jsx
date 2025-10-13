import { useState } from 'react'
import { useCart } from '../state/cart'
import { api } from '../api'

export default function Checkout() {
  const { items, total, clear } = useCart()
  const [email] = useState(() => {
    try { return localStorage.getItem('user:email') || '' } catch { return '' }
  })
  const [addr, setAddr] = useState({ line1: '', line2: '', city: '', state: '', postalCode: '', country: '' })
  const [loading, setLoading] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    if (items.length === 0) return alert('Cart is empty')
    setLoading(true)
    try {
      const payload = {
        customerEmail: email,
        address: addr,
        items: items.map(p => ({ productId: p._id, name: p.name, price: p.price, qty: p.qty, imageUrl: p.imageUrl }))
      }
      const { data } = await api.post('/orders', payload)
      clear()
      alert('Order placed! Order ID: ' + data._id)
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to place order')
    } finally { setLoading(false) }
  }

  return (
    <div className="container">
      <h2 style={{ color: 'var(--primary)' }}>Checkout</h2>
      <form onSubmit={submit} className="card" style={{ maxWidth: 720 }}>
        <div style={{ marginBottom: 12 }}>
          <label>Email</label>
          <input className="input" value={email} readOnly />
        </div>
        <div className="row">
          <div className="col-6"><input className="input" placeholder="Address line 1" value={addr.line1} onChange={e => setAddr({ ...addr, line1: e.target.value })} /></div>
          <div className="col-6"><input className="input" placeholder="Address line 2" value={addr.line2} onChange={e => setAddr({ ...addr, line2: e.target.value })} /></div>
          <div className="col-6"><input className="input" placeholder="City" value={addr.city} onChange={e => setAddr({ ...addr, city: e.target.value })} /></div>
          <div className="col-6"><input className="input" placeholder="State" value={addr.state} onChange={e => setAddr({ ...addr, state: e.target.value })} /></div>
          <div className="col-6"><input className="input" placeholder="Postal Code" value={addr.postalCode} onChange={e => setAddr({ ...addr, postalCode: e.target.value })} /></div>
          <div className="col-6"><input className="input" placeholder="Country" value={addr.country} onChange={e => setAddr({ ...addr, country: e.target.value })} /></div>
        </div>
        <div style={{ marginTop: 12, display: 'flex', justifyContent: 'space-between' }}>
          <strong>Total: ₹{total.toFixed(2)}</strong>
          <button className="btn" disabled={loading}>{loading ? 'Placing...' : 'Place Order (Mock Pay)'}</button>
        </div>
      </form>
    </div>
  )
}


