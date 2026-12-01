import React from 'react'
import { Link ,useNavigate} from 'react-router'

const CartPage = ({ cart,onClear }) => {

  const navigate=useNavigate()
  const totalCount = cart.reduce((sum, item) => sum + item.count, 0)
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.count, 0)

  const handleOrder=()=>{
    navigate('/done',{
      state:{
        count:totalCount,
        total:totalPrice
      }
    })
    onClear()
  }

  if(cart.length==0){
    return(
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
                <p className="option">{item.price.toLocaleString()}원 X {item.count}개</p>
              </div>
              <p className="item-price">
                {(item.price*item.count).toLocaleString()}원
              </p>
            </li>
          ))}
        </ul>
        <aside className="summary">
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