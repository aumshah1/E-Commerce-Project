import { useEffect, useState } from 'react'
import { api, absoluteUrl } from '../api'

export default function MyOrders() {
  const [orders, setOrders] = useState([])
  const [email] = useState(() => {
    try { return localStorage.getItem('user:email') || '' } catch { return '' }
  })

  useEffect(() => {
    if (!email) return
    api.get('/orders/mine', { params: { email } }).then(({ data }) => setOrders(data))
  }, [email])

  if (!email) return <div className="container">Login first to view orders.</div>

  return (
    <div className="container">
      <h2 style={{ color: 'var(--primary)' }}>My Orders</h2>
      {orders.length === 0 ? (<p>No orders yet.</p>) : (
        <div style={{ display: 'grid', gap: 12 }}>
          {orders.map(o => (
            <div key={o._id} className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>Order #{o._id.slice(-6)}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{
                    background: o.status==='delivered' ? '#16a34a' : o.status==='out_for_delivery' ? '#f59e0b' : o.status==='shipped' ? '#f97316' : o.status==='cancelled' ? '#ef4444' : '#6b7280',
                    color: '#fff', padding: '4px 8px', borderRadius: 999, fontSize: 12, textTransform: 'capitalize'
                  }}>{o.status.replaceAll('_',' ')}</span>
                  <strong>Total: ₹{o.amount?.toFixed?.(2)}</strong>
                </div>
              </div>
              <div style={{ marginTop: 8, display: 'grid', gap: 8 }}>
                {o.items.map((it, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    {it.imageUrl && <img src={absoluteUrl(it.imageUrl)} alt={it.name} style={{ width: 48, height: 48, objectFit: 'cover', borderRadius: 6 }} />}
                    <div style={{ flex: 1, textAlign: 'left' }}>{it.name}</div>
                    <div>₹{it.price} × {it.qty}</div>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 6, fontSize: 12, color: '#666' }}>{new Date(o.createdAt).toLocaleString()}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}


