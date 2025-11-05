import React, { useState } from 'react'
import { Navbar, Nav, Container, Form, FormControl, Button } from 'react-bootstrap'

function AppNavbar({ cartCount = 0, onCartClick, onSearch }) {
  const [query, setQuery] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (typeof onSearch === 'function') onSearch(query)
  }

  return (
    <Navbar bg="dark" variant="dark" expand="lg" sticky="top" className="shadow-sm border-bottom border-secondary">
      <Container>
        <Navbar.Brand href="#" className="text-white">Walmart</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav" className="justify-content-between">
          <Nav>
            <Nav.Link href="#departments" className="text-light">Departments</Nav.Link>
            <Nav.Link href="#services" className="text-light">Services</Nav.Link>
          </Nav>

          <Form className="d-flex mx-auto" onSubmit={handleSubmit} style={{ maxWidth: 480, width: '100%' }}>
            <FormControl
              type="search"
              placeholder="Search products..."
              className="me-2 bg-dark text-light border-secondary"
              aria-label="Search"
              value={query}
              onChange={(e) => {
                const v = e.target.value
                setQuery(v)
                if (typeof onSearch === 'function') onSearch(v)
              }}
            />
            <Button variant="outline-light" type="submit">Search</Button>
          </Form>

          <div className="d-flex align-items-center">
            <div className="d-flex align-items-center gap-2">
              <Button variant="outline-light" size="sm">My items</Button>
              <Button variant="outline-light" size="sm">My account</Button>

              <button type="button" className="btn btn-outline-light btn-sm position-relative" onClick={onCartClick}>
                🛒
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                  {cartCount}
                  <span className="visually-hidden">Items in the cart</span>
                </span>
              </button>
            </div>
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default AppNavbar
