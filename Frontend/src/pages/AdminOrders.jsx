import { useEffect, useState } from 'react'
import { api, absoluteUrl } from '../api'   

export default function AdminOrders() {
  const [orders, setOrders] = useState([])
  const [status, setStatus] = useState('')
  const [from, setFrom] = useState('')
  const [to, setTo] = useState('')
  const [min, setMin] = useState('')
  const [max, setMax] = useState('')

  const load = async () => {
    const params = {}
    if (status) params.status = status
    if (from) params.from = from
    if (to) params.to = to
    if (min) params.min = min
    if (max) params.max = max
    const { data } = await api.get('/orders', { params })
    setOrders(data)
  }
  useEffect(() => { load() }, [])
  useEffect(() => { load() }, [status])

  const updateStatus = async (id, status) => {
    await api.put(`/orders/${id}/status`, { status })
    await load()
  }

  return (
    <div className="container">
      <h2 style={{ color: 'var(--primary)' }}>Admin: Orders</h2>
      <div style={{ display: 'flex', gap: 8, marginBottom: 12, flexWrap: 'wrap' }}>
        <select className="input" value={status} onChange={e => setStatus(e.target.value)}>
          <option value="">All</option>
          <option value="pending">Pending</option>
          <option value="shipped">Shipped</option>
          <option value="out_for_delivery">Out for delivery</option>
          <option value="delivered">Delivered</option>
          <option value="cancelled">Cancelled</option>
        </select>
        <input className="input" type="date" value={from} onChange={e => setFrom(e.target.value)} />
        <input className="input" type="date" value={to} onChange={e => setTo(e.target.value)} />
        <input className="input" type="number" placeholder="Min ₹" value={min} onChange={e => setMin(e.target.value)} />
        <input className="input" type="number" placeholder="Max ₹" value={max} onChange={e => setMax(e.target.value)} />
        <button className="btn" onClick={load}>Apply</button>
      </div>
      <div style={{ display: 'grid', gap: 12 }}>
        {orders.map(o => (
          <div key={o._id} className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <div>#{o._id.slice(-6)} • {o.customerEmail || 'guest'}</div>
              <div><strong>Status:</strong> {o.status} • <strong>Total:</strong> ₹{o.amount?.toFixed?.(2)}</div>
            </div>
            <div style={{ marginTop: 8, display: 'grid', gap: 8 }}>
              {o.items.map((it, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  {it.imageUrl && <img src={absoluteUrl(it.imageUrl)} alt={it.name} style={{ width: 40, height: 40, objectFit: 'cover', borderRadius: 6 }} />}
                  <div style={{ flex: 1, textAlign: 'left' }}>{it.name}</div>
                  <div>₹{it.price} × {it.qty}</div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 8, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <button className="btn" onClick={() => updateStatus(o._id, 'pending')}>Pending</button>
              <button className="btn" onClick={() => updateStatus(o._id, 'shipped')}>Shipped</button>
              <button className="btn" onClick={() => updateStatus(o._id, 'out_for_delivery')}>Out for delivery</button>
              <button className="btn" onClick={() => updateStatus(o._id, 'delivered')}>Delivered</button>
              <button className="btn" style={{ background: '#e11' }} onClick={() => updateStatus(o._id, 'cancelled')}>Cancel</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}


