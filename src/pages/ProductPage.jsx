import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Breadcrumbs from '../components/Breadcrumbs';
import { HeartIcon } from '../components/Icons';
import { formatPrice, useShop } from '../context/ShopContext';

export default function ProductPage() {
  const { productId } = useParams();
  const { products, loading, favs, toggleFav, addToCart } = useShop();
  const product = products.find((p) => p.id === Number(productId));
  const [color, setColor] = useState('');

  useEffect(() => {
    if (product && product.colors && product.colors.length) {
      setColor(product.colors[0]);
    }
  }, [product]);

  if (loading) {
    return <p>Загрузка товара...</p>;
  }

  if (!product) {
    return (
      <>
        <Breadcrumbs items={[{ label: 'Каталог', to: '/catalog' }, { label: 'Не найдено' }]} />
        <div className="empty-box">
          <h1>Товар не найден</h1>
          <p>Возможно, модель была снята с продажи или указан неверный адрес.</p>
          <Link className="btn btn--primary" to="/catalog">Вернуться в каталог</Link>
        </div>
      </>
    );
  }

  const isFav = favs.includes(product.id);

  return (
    <>
      <Breadcrumbs items={[{ label: 'Каталог', to: '/catalog' }, { label: product.title }]} />

      <div className="product-detail">
        <div className="product-detail__media">
          <img
            className="product-detail__img"
            src={import.meta.env.BASE_URL + product.image}
            alt={product.alt || product.title}
          />
        </div>

        <div className="product-detail__info">
          <p className="card__cat">{product.brand} • {product.categoryLabel}</p>
          <h1 className="page-title">{product.title}</h1>

          <div className="card__meta">
            <span className={product.isAvailable ? 'badge badge--ok' : 'badge badge--no'}>
              {product.isAvailable ? 'В наличии' : 'Ожидается поставка'}
            </span>
            <span className="card__rating">★ {product.rating} / 5</span>
          </div>

          <p className="product-detail__price">{formatPrice(product.price)}</p>
          <p className="product-detail__desc">{product.description}</p>

          {product.colors && product.colors.length > 0 && (
            <div className="form-group">
              <label className="form-label" htmlFor="product-color">Цвет оправы</label>
              <select
                id="product-color"
                className="form-select"
                value={color}
                onChange={(e) => setColor(e.target.value)}
              >
                {product.colors.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
          )}

          <div className="product-detail__actions">
            <button
              className="btn btn--primary"
              type="button"
              disabled={!product.isAvailable}
              onClick={() => addToCart(product, color)}
            >
              {product.isAvailable ? 'Добавить в корзину' : 'Нет в наличии'}
            </button>
            <button
              className={`btn btn--secondary btn--fav-inline ${isFav ? 'btn--fav-active' : ''}`}
              type="button"
              onClick={() => toggleFav(product)}
            >
              <HeartIcon filled={isFav} />
              <span>{isFav ? 'В избранном' : 'В избранное'}</span>
            </button>
          </div>

          <h2 className="section__subtitle">Характеристики</h2>
          <table className="specs-table">
            <tbody>
              {Object.entries(product.specs).map(([k, v]) => (
                <tr key={k}>
                  <th>{k}</th>
                  <td>{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
