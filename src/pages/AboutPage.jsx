import { Link } from 'react-router-dom';
import Breadcrumbs from '../components/Breadcrumbs';

export default function AboutPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: 'О нас' }]} />
      <h1 className="page-title">О магазине Spectra</h1>

      <section className="section split-block">
        <div className="split-block__text">
          <h2>Специализируемся только на умной оптике</h2>
          <p>
            Spectra — команда инженеров и оптометристов, которая с 2024 года привозит и настраивает современные умные очки: от лёгких AR-дисплеев Even Realities G2 для работы до XR-мониторов XREAL и аудио-очков Huawei.
          </p>
          <p>
            Мы сами тестируем каждую новую модель, проверяем совместимость с iOS и Android, помогаем подобрать линзы с диоптриями и обучаем управлению перед покупкой в нашем шоуруме на Тверской.
          </p>
          <div className="hero__actions">
            <Link className="btn btn--primary" to="/catalog">Перейти в каталог</Link>
            <Link className="btn btn--secondary" to="/contacts">Записаться на примерку</Link>
          </div>
        </div>

        <div className="split-block__media">
          <img
            className="split-block__img"
            src={import.meta.env.BASE_URL + 'images/hero-glasses.jpg'}
            alt="Титановые умные AR-очки на столе демонстрационного шоурума Spectra"
          />
        </div>
      </section>

      <section className="section">
        <h2 className="section__title">Как мы готовим очки перед выдачей</h2>
        <div className="grid-4">
          <div className="feature-box">
            <h3>1. Проверка матрицы</h3>
            <p>Тестируем яркость Micro-LED и OLED-дисплеев, отсутствие битых пикселей и сведение оптики.</p>
          </div>
          <div className="feature-box">
            <h3>2. Прошивка и язык</h3>
            <p>Обновляем ПО до актуальной версии и проверяем работу русского интерфейса и переводчика.</p>
          </div>
          <div className="feature-box">
            <h3>3. Подбор по посадке</h3>
            <p>Регулируем носоупоры и заушники, подбираем магнитные клипы или вставки с диоптриями.</p>
          </div>
          <div className="feature-box">
            <h3>4. Гарантия 12 месяцев</h3>
            <p>Выдаём гарантийный талон и обеспечиваем сервисное обслуживание в Москве.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <h2 className="section__title">Поддержка и бренды</h2>
        <div className="grid-3">
          <div className="feature-box">
            <h3>Прямые поставки</h3>
            <p>Привозим оригинальные очки Even Realities, Meta, XREAL, VITURE, Rokid и Huawei с проверкой серийных номеров.</p>
          </div>
          <div className="feature-box">
            <h3>Подключение на месте</h3>
            <p>Помогаем привязать очки к телефону, активировать переводчик, настроить жесты и телесуфлёр.</p>
          </div>
          <div className="feature-box">
            <h3>Быстрая доставка</h3>
            <p>Курьерская доставка по Москве за 24 часа и отправка со страховкой по всей России за 1–3 дня.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="box about-cta">
          <div>
            <h2>Хотите сравнить Even Realities G2, Ray-Ban Meta и XREAL вживую?</h2>
            <p className="card__cat">Приходите в шоурум на Тверской 18 ежедневно с 10:00 до 21:00.</p>
          </div>
          <Link className="btn btn--primary" to="/contacts">Смотреть карту проезда</Link>
        </div>
      </section>
    </>
  );
}
