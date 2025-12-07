import React, { useState, useEffect } from 'react'
import { Container } from 'react-bootstrap'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Menu from './pages/Menu'
import Cart from './pages/Cart'
import About from './pages/About'
import Contact from './pages/Contact'

function App() {
  const [currentPage, setCurrentPage] = useState('home')
  const [cart, setCart] = useState([])

  // Handle browser back/forward buttons and URL hash changes
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '')
      if (hash && ['home', 'menu', 'cart', 'about', 'contact'].includes(hash)) {
        setCurrentPage(hash)
      }
    }

    // Listen for hash changes
    window.addEventListener('hashchange', handleHashChange)
    
    // Check initial hash
    handleHashChange()

    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  // Update URL hash when currentPage changes
  useEffect(() => {
    window.location.hash = currentPage
  }, [currentPage])

  const renderPage = () => {
    switch(currentPage) {
      case 'home': return <Home setCurrentPage={setCurrentPage} />
      case 'menu': return <Menu cart={cart} setCart={setCart} setCurrentPage={setCurrentPage} />
      case 'cart': return <Cart cart={cart} setCart={setCart} setCurrentPage={setCurrentPage} />
      case 'about': return <About />
      case 'contact': return <Contact />
      default: return <Home setCurrentPage={setCurrentPage} />
    }
  }

  return (
    <>
      <Navbar 
        currentPage={currentPage} 
        setCurrentPage={setCurrentPage} 
        cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)} 
      />
      <Container fluid className="p-0">
        {renderPage()}
      </Container>
    </>
  )
}

export default App