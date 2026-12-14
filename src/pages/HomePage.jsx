import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import ProductCard from '../components/ProductCard';

function StatCounter({ target, suffix = '', label }) {
  const [value, setValue] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let started = false;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started) {
          started = true;
          const duration = 1100;
          const start = performance.now();
          function tick(now) {
            const p = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            setValue(Math.round(target * eased));
            if (p < 1) requestAnimationFrame(tick);
          }
          requestAnimationFrame(tick);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <div className="stat-card" ref={ref}>
      <p className="stat-card__value">
        {new Intl.NumberFormat('ru-RU').format(value)}
        {suffix}
      </p>
      <p className="stat-card__label">{label}</p>
    </div>
  );
}

export default function HomePage() {
  const { products, loading } = useShop();
  const popular = products.filter((p) => p.popular);

  return (
    <>
      <section className="hero">
        <div className="hero__content">
          <span className="hero__tag">Новинки 2026 года в наличии</span>
          <h1 className="hero__title">Магазин умных очков Spectra</h1>
          <p className="hero__text">
            AR-дисплеи Even Realities G2, очки с камерой Ray-Ban Meta, XR-экраны XREAL и лёгкие аудио-очки. Примерка в шоуруме и доставка по России с гарантией 12 месяцев.
          </p>
          <div className="hero__actions">
            <Link className="btn btn--primary" to="/catalog">Открыть каталог</Link>
            <Link className="btn btn--secondary" to="/catalog?cat=ar">Смотреть AR-очки</Link>
          </div>
        </div>
        <div className="hero__media">
          <img
            className="hero__img"
            src={import.meta.env.BASE_URL + 'images/hero-glasses.jpg'}
            alt="Умные AR-очки Spectra"
          />
        </div>
      </section>

      <section className="info-strip" aria-label="Условия покупки">
        <span className="badge badge--ok">Доставка за 1–2 дня</span>
        <span>Промокод <strong>SMART10</strong> даёт скидку 10% в корзине</span>
        <span>•</span>
        <span>Официальная гарантия 1 год</span>
      </section>

      <section className="section" aria-label="Магазин в цифрах">
        <div className="stats-grid">
          <StatCounter target={1400} suffix="+" label="довольных покупателей" />
          <StatCounter target={12} label="моделей в каталоге" />
          <StatCounter target={24} suffix=" ч" label="доставка по Москве" />
          <StatCounter target={12} suffix=" мес" label="гарантия на оптику" />
        </div>
      </section>

      <section className="section">
        <div className="section__head">
          <h2 className="section__title">Популярные модели</h2>
          <Link to="/catalog">Весь каталог →</Link>
        </div>
        {loading ? (
          <p>Загрузка моделей...</p>
        ) : (
          <div className="grid-3">
            {popular.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </section>

      <section className="section">
        <h2 className="section__title">Почему выбирают Spectra</h2>
        <div className="grid-3">
          <div className="feature-box">
            <h3>Оригинальная оптика</h3>
            <p>Работаем напрямую с поставщиками Even Realities, XREAL, Rokid, VITURE и Meta.</p>
          </div>
          <div className="feature-box">
            <h3>Диоптрийная поддержка</h3>
            <p>Подбираем магнитные вставки и линзы по рецепту для большинства AR-моделей.</p>
          </div>
          <div className="feature-box">
            <h3>Проверка перед покупкой</h3>
            <p>Можно протестировать дисплей, звук и посадку в нашем шоуруме на Тверской.</p>
          </div>
        </div>
      </section>
    </>
  );
}
