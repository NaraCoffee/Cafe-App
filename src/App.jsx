import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header.jsx'
import MenuPage from './pages/MenuPage.jsx'
import DetailPage from './pages/DetailPage.jsx'
import CartPage from './pages/CartPage.jsx'
import DonePage from './pages/DonePage.jsx'
import NotFound from './pages/NotFound.jsx'
import './App.scss'

function App() {
  return (
    <>
      <Header />
      <main className='content'>
        <Routes>
          <Route path="/" element={<MenuPage />} />
          <Route path="/menu/:id" element={<DetailPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/done" element={<DonePage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  )
}

export default App
