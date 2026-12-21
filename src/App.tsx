import './App.scss'
import { Navigate, Route, Routes } from 'react-router'
import MenuPage from './pages/MenuPage'
import DonePage from './pages/DonePage'
import NotFound from './pages/NotFound'
import DetailPage from './pages/DetailPage'
import CartPage from './pages/CartPage'
import Layout from './components/Layout'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<MenuPage />} />
        <Route path="/menu/:id" element={<DetailPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/done" element={<DonePage />} />
        <Route path="/home" element={<Navigate to="/" replace />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default App
