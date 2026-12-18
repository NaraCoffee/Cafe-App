import { Link } from 'react-router'

const NotFound = () => {
  return (
    <div className="empty">
      <h2>페이지를 찾을 수 없습니다.</h2>
      <Link to="/" className="btn">상품 목록으로 가기</Link>
    </div>
  )
}

export default NotFound
