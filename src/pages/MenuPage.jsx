import { Link, useSearchParams } from 'react-router-dom'
import { menus, categories } from '../data/menus'

const MenuPage = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const category = searchParams.get('category') || '전체'

  const selectCategory = (selected) => {
    if (selected === '전체') {
      setSearchParams({})
    } else {
      setSearchParams({ category: selected })
    }
  }

  const showMenus = category === '전체'
    ? menus
    : menus.filter((menu) => menu.category === category)

  return (
    <div>
      <h2 className='page-title'>오늘의 문구를 골라 주세요</h2>
      <p className='desc'>필기 취향에 맞는 만년필과 잉크, 노트를 찾아보세요.</p>
      <div className='tabs'>
        {categories.map((item) => (
          <button
            key={item}
            className={item === category ? 'tab active' : 'tab'}
            onClick={() => selectCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>
      <ul className='menu-grid'>
        {showMenus.map((menu) => (
          <li className='menu-card' key={menu.id}>
            <Link to={`/menu/${menu.id}`}>
              <p className='image' style={{ backgroundColor: menu.color }}>{menu.emoji}</p>
              <h3 className='name'>{menu.name}</h3>
              <p className='price'>{menu.price.toLocaleString()}원</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default MenuPage
