import { useState } from 'react';
import { Link } from 'react-router-dom';
import Breadcrumbs from '../components/Breadcrumbs';
import { formatPrice, useShop } from '../context/ShopContext';

export default function CartPage() {
  const { cart, updateCartQty, removeFromCart, clearCart, showToast } = useShop();
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState('');

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  let discount = 0;
  if (appliedPromo === 'SMART10') {
    discount = Math.round(subtotal * 0.1);
  } else if (appliedPromo === 'OPTIC1500' && subtotal >= 25000) {
    discount = 1500;
  }
  const total = Math.max(0, subtotal - discount);

  function handlePromoSubmit(e) {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (code === 'SMART10') {
      setAppliedPromo(code);
      showToast('Промокод SMART10 применён: скидка 10%', 'success');
    } else if (code === 'OPTIC1500') {
      if (subtotal < 25000) {
        showToast('Промокод OPTIC1500 действует от 25 000 ₽', 'warning');
      } else {
        setAppliedPromo(code);
        showToast('Промокод OPTIC1500 применён: −1 500 ₽', 'success');
      }
    } else {
      showToast('Промокод не найден (попробуйте SMART10)', 'error');
    }
  }

  return (
    <>
      <Breadcrumbs items={[{ label: 'Корзина' }]} />
      <h1 className="page-title">Корзина</h1>

      {cart.length === 0 ? (
        <div className="empty-box">
          <p>Ваша корзина пуста.</p>
          <Link className="btn btn--primary" to="/catalog">Перейти в каталог</Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-list">
            {cart.map((item) => (
              <div className="cart-item" key={`${item.id}-${item.color}`}>
                <img
                  className="cart-item__img"
                  src={import.meta.env.BASE_URL + item.image}
                  alt={`Умные очки ${item.title} (${item.color})`}
                />
                <div className="cart-item__info">
                  <Link className="cart-item__title" to={`/product/${item.id}`}>{item.title}</Link>
                  <p className="cart-item__meta">Оправа: {item.color}</p>
                  <p className="cart-item__price">{formatPrice(item.price)} / шт.</p>
                </div>

                <div className="cart-item__qty">
                  <button
                    className="qty-btn"
                    type="button"
                    aria-label="Уменьшить количество"
                    onClick={() => updateCartQty(item.id, item.color, -1)}
                  >
                    −
                  </button>
                  <span>{item.qty}</span>
                  <button
                    className="qty-btn"
                    type="button"
                    aria-label="Увеличить количество"
                    onClick={() => updateCartQty(item.id, item.color, 1)}
                  >
                    +
                  </button>
                </div>

                <div className="cart-item__sum">
                  <strong>{formatPrice(item.price * item.qty)}</strong>
                  <button
                    className="link-danger"
                    type="button"
                    onClick={() => removeFromCart(item.id, item.color)}
                  >
                    Удалить
                  </button>
                </div>
              </div>
            ))}

            <button className="btn btn--secondary btn--sm" type="button" onClick={clearCart}>
              Очистить корзину
            </button>
          </div>

          <aside className="summary-box">
            <h2>Итого</h2>
            <div className="summary-row">
              <span>Товары ({cart.reduce((s, i) => s + i.qty, 0)} шт.)</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            {discount > 0 && (
              <div className="summary-row summary-row--discount">
                <span>Скидка ({appliedPromo})</span>
                <span>−{formatPrice(discount)}</span>
              </div>
            )}
            <div className="summary-row summary-row--total">
              <span>К оплате</span>
              <span>{formatPrice(total)}</span>
            </div>

            <form className="promo-form" onSubmit={handlePromoSubmit}>
              <input
                className="form-input"
                type="text"
                placeholder="Промокод (SMART10)"
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
              />
              <button className="btn btn--secondary btn--sm" type="submit">Применить</button>
            </form>

            <Link
              className="btn btn--primary btn--full"
              to="/checkout"
              state={{ discount, promo: appliedPromo }}
            >
              Перейти к оформлению
            </Link>
          </aside>
        </div>
      )}
    </>
  );
}
