import { Link, NavLink } from "react-router";
import { useCart } from "../contexts/CartContext";

// 모든 화면 위에 나오는 상단 바 (NavLink = 지금 주소면 active 클래스)
function Header() {
  const { cartCount } = useCart();

  return (
    <header className="header">
      <h1 className="logo">
        <Link to="/">🖋️ 주승재의 문구점</Link>
      </h1>
      <nav className="nav">
        <NavLink to="/" end>상품 목록</NavLink>
        <NavLink to="/cart">
          장바구니 <span className="badge">{cartCount}</span>
        </NavLink>
      </nav>
    </header>
  );
}

export default Header;
