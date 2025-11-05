import React, { useEffect, useState } from 'react'
import './App.css'
import AppNavbar from './components/Navbar.jsx'
import { Modal, Button } from 'react-bootstrap'

function App() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [cart, setCart] = useState([])
  const [showCart, setShowCart] = useState(false)
  const [infoProduct, setInfoProduct] = useState(null)
  const [showInfo, setShowInfo] = useState(false)
  const [search, setSearch] = useState('')

  useEffect(() => {
    setLoading(true)
    fetch('https://dummyjson.com/products/category/laptops')
      .then((res) => {
        if (!res.ok) throw new Error('Network response was not ok')
        return res.json()
      })
      .then((data) => setProducts(data.products || []))
      .catch((err) => setError(err.message || 'Error'))
      .finally(() => setLoading(false))
  }, [])
  const handleAddToCart = (product) => {
    setCart((prev) => [...prev, product])
  }
  const handleRemoveFromCart = (idx) => {
    setCart((prev) => prev.filter((_, i) => i !== idx))
  }
  const handleCartClick = () => setShowCart(true)
  const handleCloseCart = () => setShowCart(false)
  const handleShowInfo = (product) => {
    setInfoProduct(product)
    setShowInfo(true)
  }
  const handleCloseInfo = () => {
    setShowInfo(false)
    setInfoProduct(null)
  }

  const handleSearch = (q) => setSearch(q || '')

  const filteredProducts = products.filter((p) => {
    if (!search) return true
    const q = search.toString().toLowerCase()
    return (
      (p.title && p.title.toLowerCase().includes(q)) ||
      (p.description && p.description.toLowerCase().includes(q)) ||
      (p.brand && p.brand.toLowerCase().includes(q))
    )
  })

  return (
    <>
  <AppNavbar cartCount={cart.length} onCartClick={handleCartClick} onSearch={handleSearch} />

      <Modal show={showCart} onHide={handleCloseCart} centered>
        <Modal.Header closeButton>
          <Modal.Title>My cart</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {cart.length === 0 ? (
            <div className="text-center text-muted">There are no products in the cart.</div>
          ) : (
            <ul className="list-group">
              {cart.map((item, idx) => (
                <li className="list-group-item d-flex justify-content-between align-items-center" key={idx}>
                  <div>
                    <strong>{item.title}</strong>
                    <div className="text-muted" style={{ fontSize: '0.9em' }}>${item.price}</div>
                  </div>
                  <Button variant="outline-danger" size="sm" onClick={() => handleRemoveFromCart(idx)}>
                    Remove
                  </Button>
                </li>
              ))}
            </ul>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleCloseCart}>Close</Button>
        </Modal.Footer>
      </Modal>

      <Modal show={showInfo} onHide={handleCloseInfo} centered className="info-modal">
        <Modal.Header closeButton>
          <Modal.Title>{infoProduct?.title}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {infoProduct && (
            <>
              <img src={infoProduct.thumbnail} alt={infoProduct.title} style={{ width: '100%', borderRadius: '0.5rem', marginBottom: 16 }} />
              <div><strong>Brand:</strong> {infoProduct.brand}</div>
              <div><strong>Price:</strong> ${infoProduct.price}</div>
              <div style={{ marginTop: 8 }}>{infoProduct.description}</div>
              <div style={{ marginTop: 8, fontSize: '0.95em', color: '#555' }}><strong>Rating:</strong> {infoProduct.rating} ⭐</div>
            </>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleCloseInfo}>Close</Button>
        </Modal.Footer>
      </Modal>

        <div className="container mt-4">
        <h1 className="mb-4">Laptops</h1>
  {loading && <p>Loading laptops...</p>}
        {error && <div className="alert alert-danger">{error}</div>}

        <div className="row">
          {filteredProducts.map((p) => (
            <div className="col-12 col-sm-6 col-md-4 col-lg-3 mb-4" key={p.id}>
              <div className="card h-100 shadow-sm">
                <img
                  src={p.thumbnail}
                  className="card-img-top"
                  alt={p.title}
                  style={{ objectFit: 'cover', height: '150px', borderRadius: '0.5rem 0.5rem 0 0' }}
                />
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title" style={{ fontWeight: 600 }}>{p.title}</h5>
                  <p className="card-text" style={{ fontSize: '0.95em', color: '#555', minHeight: 48 }}>{p.description}</p>
                  <div className="mt-auto d-flex justify-content-between align-items-center">
                    <span className="fw-bold text-primary product-price">${p.price}</span>
                    <div className="d-flex">
                      <Button variant="outline-primary" size="sm" onClick={() => handleAddToCart(p)}>
                        Shop
                      </Button>
                      <Button variant="outline-secondary" size="sm" className="ms-2" onClick={() => handleShowInfo(p)}>
                        Info
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

export default App
