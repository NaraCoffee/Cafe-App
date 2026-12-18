import type { Tab } from '../type'
import { menus, categories } from '../data/menus.ts'
import { Link, useSearchParams } from 'react-router'

const MenuPage = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const requested = searchParams.get('category')
  const category = categories.find((tab) => tab === requested) ?? '전체'
  const selectCategory = (c: Tab) => {
    setSearchParams(c === '전체' ? {} : { category: c })
  }
  const showMenus =
    category === '전체' ? menus : menus.filter((m) => m.category === category)
  const search = category === '전체' ? '' : '?' + new URLSearchParams({ category })

  return (
    <div>
      <h2 className="page-title">오늘의 문구를 골라 주세요</h2>
      <p className="desc">
        필기 취향에 맞는 만년필과 잉크, 노트를 찾아보세요.
      </p>
      <div className="tabs">
        {categories.map((c) => (
          <button
            key={c}
            aria-pressed={c === category}
            className={c === category ? "tab active" : "tab"}
            onClick={() => selectCategory(c)}
          >{c}</button>
        ))}
      </div>
      <ul className="menu-grid">
        {showMenus.map((m) => (
          <li key={m.id} className='menu-card'>
            <Link to={{ pathname: `/menu/${m.id}`, search }}>
              <p className="image" style={{ backgroundColor: m.color }}>
                {m.emoji}
              </p>
              <h3 className='name'>{m.name}</h3>
              <p className="price">{m.price.toLocaleString()}원</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default MenuPage
