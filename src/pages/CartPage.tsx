import type { CartItem, OrderInfo } from '../type'
import { Link, useNavigate } from 'react-router'

type CartPageProps = {
  cart: CartItem[]
  onChangeCount: (id: number, delta: 1 | -1) => void
  onRemove: (id: number) => void
  onClear: () => void
}

const CartPage = ({ cart, onChangeCount, onRemove, onClear }: CartPageProps) => {
  const navigate = useNavigate()
  const totalCount = cart.reduce((sum, item) => sum + item.count, 0)
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.count, 0)

  const handleOrder = () => {
    const order: OrderInfo = { count: totalCount, total: totalPrice }
    navigate('/done', { state: order })
    onClear()
  }

  if (cart.length === 0) {
    return (
      <div className='empty'>
        <p className="empty-icon">🛒</p>
        <p>담은 상품이 없습니다.</p>
        <Link to='/' className='btn'>상품 보러 가기</Link>
      </div>
    )
  }
  return (
    <div>
      <h2 className='page-title'>장바구니</h2>
      <p className="desc">담은 상품을 확인하고 주문하기</p>
      <div className="cart-layout">
        <ul className="cart-list">
          {cart.map((item) => (
            <li className='cart-item' key={item.id}>
              <p className="thumb" style={{ backgroundColor: item.color }}>{item.emoji}</p>
              <div className="info">
                <h2 className="name">{item.name}</h2>
                <p className="option">{item.price.toLocaleString()}원</p>
                <div className="qty small">
                  <button aria-label={item.name + ' 수량 줄이기'} onClick={() => onChangeCount(item.id, -1)}>−</button>
                  <span>{item.count}</span>
                  <button aria-label={item.name + ' 수량 늘리기'} onClick={() => onChangeCount(item.id, 1)}>+</button>
                </div>
              </div>
              <p className="item-price">
                {(item.price * item.count).toLocaleString()}원
              </p>
              <button className="remove-btn" aria-label={item.name + ' 빼기'} onClick={() => onRemove(item.id)}>×</button>
            </li>
          ))}
        </ul>
        <aside className="summary" aria-live="polite">
          <h3>주문 요약</h3>
          <p className="row">
            <span>총 수량</span>
            <span>{totalCount}개</span>
          </p>
          <p className="row sum">
            <span>합계</span>
            <span><strong>{totalPrice.toLocaleString()}원</strong> </span>
          </p>
          <button className="full btn" onClick={handleOrder}>주문하기</button>
          <Link to='/' className='more'>+ 상품 더 담기</Link>
        </aside>
      </div>
    </div>
  )
}

export default CartPage
