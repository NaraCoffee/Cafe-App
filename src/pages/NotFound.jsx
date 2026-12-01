import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className='empty'>
      <p>페이지를 찾을 수 없습니다.</p>
      <Link to='/' className='btn'>상품 목록으로 가기</Link>
    </div>
  )
}
