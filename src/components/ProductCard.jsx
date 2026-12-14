import { Link } from 'react-router-dom';
import { formatPrice, useShop } from '../context/ShopContext';
import { HeartIcon } from './Icons';

export default function ProductCard({ product }) {
  const { favs, toggleFav, addToCart } = useShop();
  const isFav = favs.includes(product.id);

  return (
    <article className="card">
      <div className="card__media">
        <Link to={`/product/${product.id}`} className="card__img-link">
          <img
            className="card__img"
            src={import.meta.env.BASE_URL + product.image}
            alt={product.alt || product.title}
            loading="lazy"
          />
        </Link>
        <button
          className={`fav-btn ${isFav ? 'fav-btn--active' : ''}`}
          type="button"
          aria-pressed={isFav}
          aria-label={isFav ? 'Убрать из избранного' : 'Добавить в избранное'}
          title={isFav ? 'Убрать из избранного' : 'Добавить в избранное'}
          onClick={() => toggleFav(product)}
        >
          <HeartIcon filled={isFav} />
        </button>
      </div>

      <div className="card__body">
        <p className="card__cat">{product.categoryLabel}</p>
        <h3 className="card__title">
          <Link to={`/product/${product.id}`}>{product.title}</Link>
        </h3>
        <p className="card__desc">{product.shortDesc}</p>

        <div className="card__meta">
          <span className={product.isAvailable ? 'badge badge--ok' : 'badge badge--no'}>
            {product.isAvailable ? 'В наличии' : 'Предзаказ'}
          </span>
          <span className="card__rating">★ {product.rating}</span>
        </div>

        <p className="card__price">{formatPrice(product.price)}</p>

        <div className="card__actions">
          <Link className="btn btn--secondary btn--sm" to={`/product/${product.id}`}>
            Подробнее
          </Link>
          <button
            className="btn btn--primary btn--sm"
            type="button"
            disabled={!product.isAvailable}
            onClick={() => addToCart(product)}
          >
            {product.isAvailable ? 'В корзину' : 'Нет в наличии'}
          </button>
        </div>
      </div>
    </article>
  );
}
