import { Link } from 'react-router-dom';
import { ClockIcon, MailIcon, PhoneIcon, PinIcon } from './Icons';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <h2 className="footer__title">Spectra</h2>
          <p className="footer__text">
            Специализированный магазин умных очков, AR-дисплеев и аудио-оптики с доставкой и гарантией.
          </p>
        </div>

        <div>
          <h2 className="footer__title">Страницы</h2>
          <ul className="footer__links">
            <li><Link to="/">Главная</Link></li>
            <li><Link to="/catalog">Каталог</Link></li>
            <li><Link to="/cart">Корзина</Link></li>
            <li><Link to="/checkout">Оформление</Link></li>
            <li><Link to="/contacts">Контакты</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="footer__title">Контакты</h2>
          <p className="footer__contact">
            <PinIcon />
            <span>Москва, ул. Тверская, д. 18, шоурум 204</span>
          </p>
          <p className="footer__contact">
            <PhoneIcon />
            <a href="tel:+74951234567">+7 (495) 123-45-67</a>
          </p>
          <p className="footer__contact">
            <ClockIcon />
            <span>Ежедневно 10:00–21:00</span>
          </p>
          <p className="footer__contact">
            <MailIcon />
            <a href="mailto:hello@spectra-optics.ru">hello@spectra-optics.ru</a>
          </p>
        </div>
      </div>

      <div className="container footer__bottom">
        <p className="footer__copy">© 2026 Spectra. Все права защищены.</p>
      </div>
    </footer>
  );
}
