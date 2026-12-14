import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { CartIcon, EyeIcon, HeartIcon, LogoIcon, MoonIcon, SunIcon, UserIcon } from './Icons';

export default function Header() {
  const { cartCount, favs, theme, a11y, toggleTheme, toggleA11y } = useShop();
  const [menuOpen, setMenuOpen] = useState(false);

  const navClass = ({ isActive }) =>
    isActive ? 'nav__link nav__link--active' : 'nav__link';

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
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          Меню
        </button>

        <nav className={`nav ${menuOpen ? 'nav--open' : ''}`} id="main-nav" aria-label="Основная навигация">
          <ul className="nav__list">
            <li><NavLink className={navClass} to="/" end onClick={() => setMenuOpen(false)}>Главная</NavLink></li>
            <li><NavLink className={navClass} to="/catalog" onClick={() => setMenuOpen(false)}>Каталог</NavLink></li>
            <li><NavLink className={navClass} to="/checkout" onClick={() => setMenuOpen(false)}>Оформление</NavLink></li>
            <li><NavLink className={navClass} to="/contacts" onClick={() => setMenuOpen(false)}>Контакты</NavLink></li>
          </ul>
        </nav>

        <div className="header__controls">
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
    </header>
  );
}
