import { useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Header from './components/Header.jsx'
import MenuPage from './pages/MenuPage.jsx'
import DetailPage from './pages/DetailPage.jsx'
import CartPage from './pages/CartPage.jsx'
import DonePage from './pages/DonePage.jsx'
import NotFound from './pages/NotFound.jsx'
import './App.scss'

function App() {
  const [cart, setCart] = useState([])

  const addToCart = (menu, count) => {
    const found = cart.find((item) => item.id === menu.id)
    if (found) {
      setCart(cart.map((item) =>
        item.id === menu.id ? { ...item, count: item.count + count } : item
      ))
    } else {
      setCart([...cart, { ...menu, count: count }])
    }
  }

  const cartCount = cart.reduce((sum, item) => sum + item.count, 0)
  const clearCart = () => setCart([])

  return (
    <>
      <Header cartCount={cartCount} />
      <main className='content'>
        <Routes>
          <Route path='/' element={<MenuPage />} />
          <Route path='/menu/:id' element={<DetailPage onAdd={addToCart} />} />
          <Route path='/cart' element={<CartPage cart={cart} onClear={clearCart} />} />
          <Route path='/done' element={<DonePage />} />
          <Route path='/home' element={<Navigate to='/' replace />} />
          <Route path='*' element={<NotFound />} />
        </Routes>
      </main>
    </>
  )
}

export default App
