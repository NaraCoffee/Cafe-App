import React from 'react'
import { useLocation, Link, Navigate } from 'react-router'

const DonePage = () => {
  const location = useLocation()
  const order = location.state

  if (!order) {
    return <Navigate to='/' replace />
  }
  const {count, total} = order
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
