import './App.scss'
import { Navigate, Route, Routes } from 'react-router'
import MenuPage from './pages/MenuPage'
import DonePage from './pages/DonePage'
import NotFound from './pages/NotFound'
import DetailPage from './pages/DetailPage'
import CartPage from './pages/CartPage'
import Layout from './components/Layout'
import { useState } from 'react'
import type { CartItem, Menu } from './type'

function App() {
  const [cart, setCart] = useState<CartItem[]>([])

  const addToCart = (menu: Menu, count: number) => {
    setCart((current) => {
      if (!current.some((item) => item.id === menu.id)) {
        return [...current, { ...menu, count }]
      }
      return current.map((item) =>
        item.id === menu.id ? { ...item, count: item.count + count } : item
      )
    })
  }

  const changeCount = (id: number, delta: 1 | -1) => {
    setCart((current) =>
      current
        .map((item) => item.id === id ? { ...item, count: item.count + delta } : item)
        .filter((item) => item.count > 0)
    )
  }

  const removeFromCart = (id: number) => {
    setCart((current) => current.filter((item) => item.id !== id))
  }

  const cartCount = cart.reduce((sum, item) => sum + item.count, 0)

  const clearCart = () => {
    setCart([])
  }

  return (
    <Routes>
      <Route element={<Layout cartCount={cartCount} />}>
        <Route path="/" element={<MenuPage />} />
        <Route path="/menu/:id" element={<DetailPage onAdd={addToCart} />} />
        <Route path="/cart" element={
          <CartPage
            cart={cart}
            onChangeCount={changeCount}
            onRemove={removeFromCart}
            onClear={clearCart}
          />
        } />
        <Route path="/done" element={<DonePage />} />
        <Route path="/home" element={<Navigate to="/" replace />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default App
