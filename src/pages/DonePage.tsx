import type { OrderInfo } from '../type'
import { Link, Navigate, useLocation } from 'react-router'

const DonePage = () => {
  const location = useLocation()
  const order = location.state as OrderInfo | null

  if (!order || !Number.isSafeInteger(order.count) || order.count < 1 ||
      !Number.isSafeInteger(order.total) || order.total < 0) {
    return <Navigate to="/" replace />
  }

  const { count, total } = order
  return (
    <section className='done'>
      <p className="check">✅</p>
      <h2>주문 완료!</h2>
      <p className="number">
        총 <strong> {count}</strong>개 {total.toLocaleString()}원
      </p>
      <p className="done-text">
        상품을 준비하고 있습니다.
        <br />
        준비가 끝나면 바로 발송됩니다.
      </p>
      <Link to='/' className='btn'>처음으로 </Link>
    </section>
  )
}

export default DonePage
