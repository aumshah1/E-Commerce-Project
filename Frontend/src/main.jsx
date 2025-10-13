import React, { StrictMode, Suspense, lazy, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Admin from './pages/Admin.jsx'
import Catalog from './pages/Catalog.jsx'
import ProductDetail from './pages/ProductDetail.jsx'
import Cart from './pages/Cart.jsx'
import Checkout from './pages/Checkout.jsx'
import MyOrders from './pages/MyOrders.jsx'
import AdminOrders from './pages/AdminOrders.jsx'
import { CartProvider, useCart } from './state/cart.jsx'
import { WishlistProvider } from './state/wishlist.jsx'
const Wishlist = lazy(() => import('./pages/Wishlist.jsx'))
const Wholesale = lazy(() => import('./pages/Wholesale.jsx'))
import Home from './pages/Home.jsx'
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom'
import Sidebar from './components/Sidebar.jsx'

function Root() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  return (
    <BrowserRouter>
      <CartProvider>
        <WishlistProvider>
        <div className="navbar">
          <div className="inner">
            <button className="navlink" onClick={() => setSidebarOpen(true)}>☰</button>
            <NavLinks />
            <div className="nav-right">
              <LogoutButton />
            </div>
          </div>
        </div>
        <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <div className="spacer"></div>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/auth" element={<App />} />
          <Route path="/catalog" element={<Catalog />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/wishlist" element={<Suspense fallback={<div className="container">Loading...</div>}><Wishlist /></Suspense>} />
          <Route path="/orders" element={<MyOrders />} />
          <Route path="/admin/orders" element={<AdminOrders />} />
          <Route path="/wholesale" element={<Suspense fallback={<div className="container">Loading...</div>}><Wholesale /></Suspense>} />
        </Routes>
        </WishlistProvider>
      </CartProvider>
    </BrowserRouter>
  )
}

function CartNav() {
  const { count } = useCart()
  return (
    <Link to="/cart" className="btn" style={{ position: 'relative' }}>
      Cart
      {count > 0 && (
        <span style={{ position: 'absolute', top: -8, right: -8, background: 'var(--primary)', color: '#fff', borderRadius: 12, padding: '0 6px', fontSize: 12 }}>
          {count}
        </span>
      )}
    </Link>
  )
}

function NavLinks() {
  const location = useLocation()
  const is = (path) => location.pathname === path
  return (
    <>
      <Link to="/" className={`navlink ${is('/') ? 'active' : ''}`}>Home</Link>
      <Link to="/catalog" className={`navlink ${is('/catalog') ? 'active' : ''}`}>Catalog</Link>
      <Link to="/cart" className={`navlink ${is('/cart') ? 'active' : ''}`}>Cart</Link>
      <Link to="/checkout" className={`navlink ${is('/checkout') ? 'active' : ''}`}>Checkout</Link>
      <Link to="/orders" className={`navlink ${is('/orders') ? 'active' : ''}`}>Orders</Link>
      <Link to="/wholesale" className={`navlink ${is('/wholesale') ? 'active' : ''}`}>Wholesale</Link>
      <Link to="/wishlist" className={`navlink ${is('/wishlist') ? 'active' : ''}`}>Wishlist</Link>
      <Link to="/admin" className={`navlink ${is('/admin') ? 'active' : ''}`}>Admin</Link>
    </>
  )
}

function LogoutButton() {
  const handle = () => {
    try { localStorage.removeItem('user:email') } catch {}
    alert('Logged out')
  }
  return (
    <button className="btn btn-ghost" onClick={handle}>Logout</button>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Root />
  </StrictMode>,
)
