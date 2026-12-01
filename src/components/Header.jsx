import React from 'react'
import { Link, NavLink } from 'react-router'

const Header = ({ cartCount }) => {
  return (
    <header className='header'>
      <h1 className='logo'>
        <Link to="/">
          🖋️ 주승재의 문구점
        </Link>
      </h1>
      <nav className="nav">
        <NavLink to="/" end>상품 목록</NavLink>
        <NavLink to="/cart">장바구니
          <span className="badge">
            {cartCount}
          </span>
        </NavLink>
      </nav>
    </header>
  )
}

export default Header
