import { useState } from 'react'
import type { AddToCart } from '../type'
import { Link, useLocation, useNavigate, useParams } from 'react-router'
import { menus } from '../data/menus.ts'

type DetailPageProps = { onAdd: AddToCart }

const DetailPage = ({ onAdd }: DetailPageProps) => {
  const { id } = useParams()
  const { search } = useLocation()
  const [count, setCount] = useState(1)
  const navigate = useNavigate()
  const menu = menus.find((m) => String(m.id) === id)
  if (!menu) {
    return (
      <div className='empty'>
        <p>없는 상품입니다.</p>
        <Link to='/' className='btn'>홈으로 가기</Link>
      </div>
    )
  }
  const handleAdd = () => {
    onAdd(menu, count)
    navigate('/cart')
  }
  return (
    <>
      <p className="back">
        <Link to={{ pathname: '/', search }}>‹ 상품 목록으로 돌아가기</Link>
      </p>
      <section className='detail'>
        <p className="image" style={{ backgroundColor: menu.color }}>
          {menu.emoji}
        </p>
        <div className="info">
          <h2 className="name">{menu.name}</h2>
          <p className="price">{menu.price.toLocaleString()}원</p>
          <p className="text">{menu.desc}</p>
        </div>
        <div className="qty-row">
          <span>수량</span>
          <div className="qty">
            <button aria-label="수량 줄이기" onClick={() => setCount(n => n - 1)} disabled={count === 1}>-</button>
            <span>{count}</span>
            <button aria-label="수량 늘리기" onClick={() => setCount(n => n + 1)}>+</button>
          </div>
        </div>
        <button className="btn full" onClick={handleAdd}>
          {(menu.price * count).toLocaleString()}원 담기
        </button>
      </section>
    </>
  )
}

export default DetailPage
