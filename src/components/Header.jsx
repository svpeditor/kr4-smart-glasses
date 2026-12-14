import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { formatPrice, useShop } from '../context/ShopContext';
import { CartIcon, EyeIcon, HeartIcon, LogoIcon, MoonIcon, SearchIcon, SunIcon, UserIcon } from './Icons';

export default function Header() {
  const { products, cartCount, favs, theme, a11y, toggleTheme, toggleA11y } = useShop();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [siteQuery, setSiteQuery] = useState('');
  const navigate = useNavigate();

  const navClass = ({ isActive }) =>
    isActive ? 'nav__link nav__link--active' : 'nav__link';

  const quickMatches = siteQuery.trim()
    ? products
        .filter((p) => {
          const q = siteQuery.trim().toLowerCase();
          return p.title.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q);
        })
        .slice(0, 5)
    : [];

  function handleSearchSubmit(e) {
    e.preventDefault();
    const q = siteQuery.trim();
    setSearchOpen(false);
    setMenuOpen(false);
    navigate(q ? `/catalog?q=${encodeURIComponent(q)}` : '/catalog');
  }

  return (
    <header className="header" id="top">
      <div className="container header__inner">
        <Link className="header__logo" to="/" onClick={() => setMenuOpen(false)}>
          <LogoIcon />
          <span>Spectra</span>
        </Link>

        <button
          className="header__burger"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="main-nav"
          aria-label="Открыть меню навигации"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          Меню
        </button>

        <nav className={`nav ${menuOpen ? 'nav--open' : ''}`} id="main-nav" aria-label="Основная навигация">
          <ul className="nav__list">
            <li><NavLink className={navClass} to="/" end onClick={() => setMenuOpen(false)}>Главная</NavLink></li>
            <li><NavLink className={navClass} to="/catalog" onClick={() => setMenuOpen(false)}>Каталог</NavLink></li>
            <li><NavLink className={navClass} to="/about" onClick={() => setMenuOpen(false)}>О нас</NavLink></li>
            <li><NavLink className={navClass} to="/contacts" onClick={() => setMenuOpen(false)}>Контакты</NavLink></li>
          </ul>
        </nav>

        <div className="header__controls">
          <button
            className="icon-btn"
            type="button"
            aria-expanded={searchOpen}
            aria-label="Поиск по сайту"
            title="Поиск по сайту"
            onClick={() => setSearchOpen((prev) => !prev)}
          >
            <SearchIcon />
          </button>

          <button
            className="icon-btn"
            type="button"
            aria-pressed={a11y}
            aria-label="Версия для слабовидящих"
            title="Версия для слабовидящих"
            onClick={toggleA11y}
          >
            <EyeIcon />
          </button>

          <button
            className="icon-btn"
            type="button"
            aria-pressed={theme === 'dark'}
            aria-label="Переключить тему"
            title="Тёмная/светлая тема"
            onClick={toggleTheme}
          >
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>

          <Link
            className="icon-btn icon-btn--badge-wrap"
            to="/account#favorites"
            aria-label="Избранное"
            title="Избранное"
            onClick={() => setMenuOpen(false)}
          >
            <HeartIcon />
            {favs.length > 0 && <span className="icon-btn__badge">{favs.length}</span>}
          </Link>

          <Link
            className="icon-btn icon-btn--badge-wrap"
            to="/cart"
            aria-label="Корзина"
            title="Корзина"
            onClick={() => setMenuOpen(false)}
          >
            <CartIcon />
            {cartCount > 0 && <span className="icon-btn__badge">{cartCount}</span>}
          </Link>

          <NavLink
            className={({ isActive }) => (isActive ? 'icon-btn icon-btn--active' : 'icon-btn')}
            to="/account"
            aria-label="Личный кабинет"
            title="Личный кабинет"
            onClick={() => setMenuOpen(false)}
          >
            <UserIcon />
          </NavLink>
        </div>
      </div>

      {searchOpen && (
        <div className="site-search" role="search" aria-label="Быстрый поиск по товарам">
          <div className="container">
            <form className="site-search__form" onSubmit={handleSearchSubmit}>
              <input
                className="form-input"
                type="search"
                autoFocus
                aria-label="Поиск моделей умных очков"
                placeholder="Поиск по сайту: Even G2, Ray-Ban Meta, XREAL..."
                value={siteQuery}
                onChange={(e) => setSiteQuery(e.target.value)}
              />
              <button className="btn btn--primary btn--sm" type="submit">Найти</button>
              <button
                className="btn btn--secondary btn--sm"
                type="button"
                aria-label="Закрыть поиск"
                onClick={() => setSearchOpen(false)}
              >
                Закрыть
              </button>
            </form>

            {quickMatches.length > 0 && (
              <ul className="site-search__results">
                {quickMatches.map((item) => (
                  <li key={item.id}>
                    <Link
                      to={`/product/${item.id}`}
                      onClick={() => {
                        setSearchOpen(false);
                        setSiteQuery('');
                      }}
                    >
                      <span>{item.title}</span>
                      <strong>{formatPrice(item.price)}</strong>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
