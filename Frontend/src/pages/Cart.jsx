import { useCart } from '../state/cart'
import { Link, useNavigate } from 'react-router-dom'
import { absoluteUrl } from '../api'

export default function Cart() {
  const { items, setQty, remove, total, clear } = useCart()
  const navigate = useNavigate()
  return (
    <div className="container">
      <h2 style={{ color: 'var(--primary)' }}>Cart</h2>
      {items.length === 0 ? <p>Your cart is empty.</p> : (
        <div className="row">
          <div className="col-12">
            {items.map(p => (
              <div key={p._id} className="card" style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                {p.imageUrl && <img src={absoluteUrl(p.imageUrl)} alt={p.name} style={{ width: 64, height: 64, objectFit: 'cover', borderRadius: 8 }} />}
                <div style={{ flex: 1, textAlign: 'left' }}>
                  <div style={{ fontWeight: 600 }}>{p.name}</div>
                  <div>₹{p.price}</div>
                  {typeof p.stock === 'number' && p.qty > p.stock && (
                    <div style={{ color: '#b00', fontSize: 12 }}>Only {p.stock} left in stock</div>
                  )}
                </div>
                <input type="number" min="1" className="input" value={p.qty} onChange={e => setQty(p._id, Number(e.target.value || 1))} style={{ width: 90 }} />
                <button className="btn" style={{ background: '#e11' }} onClick={() => remove(p._id)}>Remove</button>
              </div>
            ))}
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 12 }}>
              <strong>Total: ₹{total.toFixed(2)}</strong>
              <div>
                <button className="btn" style={{ background: '#999', marginRight: 8 }} onClick={clear} disabled={items.length===0}>Clear</button>
                <button className="btn" onClick={() => navigate('/checkout')} disabled={items.length===0 || items.some(p => typeof p.stock === 'number' && p.qty > p.stock)}>Proceed to Checkout</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}


