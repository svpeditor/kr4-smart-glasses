import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { useShop } from '../context/ShopContext';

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
            alt="Титановые умные AR-очки Spectra нового поколения на светлом рабочем столе"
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
          <div className="grid-products">
            {popular.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </section>

      <section className="section">
        <h2 className="section__title">Как выбрать умные очки</h2>
        <div className="grid-3">
          <div className="feature-box">
            <h3>AR-дисплей (Even G2, Rokid)</h3>
            <p>Для уведомлений, телесуфлёра, навигации и синхронного перевода прямо перед глазами.</p>
          </div>
          <div className="feature-box">
            <h3>С камерой (Ray-Ban Meta)</h3>
            <p>Для съёмки фото и видео от первого лица, звонков и голосового ИИ-помощника в дороге.</p>
          </div>
          <div className="feature-box">
            <h3>XR-экраны (XREAL, VITURE)</h3>
            <p>Виртуальный 140-дюймовый монитор для фильмов, работы с ноутбуком и игр на Steam Deck.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <h2 className="section__title">Отзывы покупателей</h2>
        <div className="grid-3">
          <blockquote className="review-card">
            <p>«Взял Even Realities G2 для выступлений и поездок. Лёгкие как обычные очки, переводчик реально выручает».</p>
            <cite>Артём К., Москва</cite>
          </blockquote>
          <blockquote className="review-card">
            <p>«Заказал Ray-Ban Meta Wayfarer — доставили в тот же день, помогли с настройкой приложения».</p>
            <cite>Михаил С., Санкт-Петербург</cite>
          </blockquote>
          <blockquote className="review-card">
            <p>«XREAL One Pro подключил к ноутбуку в самолёте: картинка 120 Гц чёткая, звук Bose отличный».</p>
            <cite>Екатерина В., Казань</cite>
          </blockquote>
        </div>
      </section>

      <section className="section">
        <h2 className="section__title">Сервис и ответы на вопросы</h2>
        <div className="grid-3">
          <div className="feature-box">
            <h3>Линзы с диоптриями</h3>
            <p>Для Even Realities, Rokid и Ray-Ban Meta можно установить оптические вставки или линзы по вашему рецепту.</p>
          </div>
          <div className="feature-box">
            <h3>Совместимость со смартфоном</h3>
            <p>Все AR- и аудио-очки работают с iOS и Android, а XR-дисплеи подключаются по USB-C DisplayPort.</p>
          </div>
          <div className="feature-box">
            <h3>Примерка перед покупкой</h3>
            <p>В шоуруме на Тверской 18 можно сравнить яркость дисплеев, вес оправ и посадку нескольких моделей сразу.</p>
          </div>
        </div>
      </section>
    </>
  );
}
