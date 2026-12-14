import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Breadcrumbs from '../components/Breadcrumbs';
import { formatPrice, useShop } from '../context/ShopContext';

export default function CheckoutPage() {
  const { cart, user, placeOrder } = useShop();
  const location = useLocation();
  const navigate = useNavigate();

  const discount = (location.state && location.state.discount) || 0;
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const total = Math.max(0, subtotal - discount);

  const [form, setForm] = useState({
    name: user ? user.name : '',
    phone: '',
    email: user ? user.email : '',
    delivery: 'courier',
    address: '',
    payment: 'card',
    cardNumber: '',
    agree: true,
  });
  const [errors, setErrors] = useState({});

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  }

  function validate() {
    const next = {};
    if (form.name.trim().length < 2) next.name = 'Введите имя (от 2 символов)';
    if (form.phone.replace(/\D/g, '').length < 10) next.phone = 'Введите корректный номер телефона';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = 'Введите корректный E-mail';
    if (form.delivery === 'courier' && form.address.trim().length < 5) {
      next.address = 'Укажите адрес доставки';
    }
    if (form.payment === 'card' && form.cardNumber.replace(/\D/g, '').length < 16) {
      next.cardNumber = 'Введите 16 цифр номера карты';
    }
    if (!form.agree) next.agree = 'Необходимо согласие на обработку заказа';
    return next;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    const payLabels = { card: 'Картой онлайн', sbp: 'СБП', cash: 'При получении' };
    const delLabels = { courier: 'Курьер', pickup: 'Самовывоз из шоурума' };

    const order = placeOrder({
      name: form.name.trim(),
      total,
      paymentLabel: payLabels[form.payment],
      deliveryLabel: delLabels[form.delivery],
    });
    navigate('/account', { state: { newOrderId: order.id } });
  }

  if (cart.length === 0) {
    return (
      <>
        <Breadcrumbs items={[{ label: 'Оформление заказа' }]} />
        <h1 className="page-title">Оформление заказа</h1>
        <div className="empty-box">
          <p>В корзине пока нет товаров для оформления.</p>
          <Link className="btn btn--primary" to="/catalog">Выбрать умные очки</Link>
        </div>
      </>
    );
  }

  return (
    <>
      <Breadcrumbs items={[{ label: 'Корзина', to: '/cart' }, { label: 'Оформление заказа' }]} />
      <h1 className="page-title">Оформление заказа</h1>

      <div className="cart-layout">
        <form className="box" onSubmit={handleSubmit} noValidate>
          <h2>Данные покупателя</h2>

          <div className="form-group">
            <label className="form-label" htmlFor="chk-name">Имя *</label>
            <input
              id="chk-name"
              name="name"
              className={`form-input ${errors.name ? 'form-input--error' : ''}`}
              type="text"
              value={form.name}
              onChange={handleChange}
            />
            {errors.name && <p className="form-error">{errors.name}</p>}
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label" htmlFor="chk-phone">Телефон *</label>
              <input
                id="chk-phone"
                name="phone"
                className={`form-input ${errors.phone ? 'form-input--error' : ''}`}
                type="tel"
                placeholder="+7 (999) 123-45-67"
                value={form.phone}
                onChange={handleChange}
              />
              {errors.phone && <p className="form-error">{errors.phone}</p>}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="chk-email">E-mail *</label>
              <input
                id="chk-email"
                name="email"
                className={`form-input ${errors.email ? 'form-input--error' : ''}`}
                type="email"
                placeholder="name@example.ru"
                value={form.email}
                onChange={handleChange}
              />
              {errors.email && <p className="form-error">{errors.email}</p>}
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="chk-delivery">Способ получения</label>
            <select
              id="chk-delivery"
              name="delivery"
              className="form-select"
              value={form.delivery}
              onChange={handleChange}
            >
              <option value="courier">Курьерская доставка (1–2 дня)</option>
              <option value="pickup">Самовывоз (Москва, Тверская 18)</option>
            </select>
          </div>

          {form.delivery === 'courier' && (
            <div className="form-group">
              <label className="form-label" htmlFor="chk-address">Адрес доставки *</label>
              <input
                id="chk-address"
                name="address"
                className={`form-input ${errors.address ? 'form-input--error' : ''}`}
                type="text"
                placeholder="Город, улица, дом, квартира"
                value={form.address}
                onChange={handleChange}
              />
              {errors.address && <p className="form-error">{errors.address}</p>}
            </div>
          )}

          <div className="form-group">
            <label className="form-label" htmlFor="chk-payment">Способ оплаты</label>
            <select
              id="chk-payment"
              name="payment"
              className="form-select"
              value={form.payment}
              onChange={handleChange}
            >
              <option value="card">Банковской картой</option>
              <option value="sbp">СБП по QR-коду</option>
              <option value="cash">При получении</option>
            </select>
          </div>

          {form.payment === 'card' && (
            <div className="form-group">
              <label className="form-label" htmlFor="chk-card">Номер карты (тестовый) *</label>
              <input
                id="chk-card"
                name="cardNumber"
                className={`form-input ${errors.cardNumber ? 'form-input--error' : ''}`}
                type="text"
                placeholder="0000 0000 0000 0000"
                maxLength={19}
                value={form.cardNumber}
                onChange={handleChange}
              />
              {errors.cardNumber && <p className="form-error">{errors.cardNumber}</p>}
            </div>
          )}

          <label className="form-check">
            <input type="checkbox" name="agree" checked={form.agree} onChange={handleChange} />
            <span>Согласен с условиями оформления заказа</span>
          </label>
          {errors.agree && <p className="form-error">{errors.agree}</p>}

          <button className="btn btn--primary" type="submit">
            Подтвердить заказ на {formatPrice(total)}
          </button>
        </form>

        <aside className="summary-box">
          <h2>Ваш заказ</h2>
          <ul className="checkout-items">
            {cart.map((c) => (
              <li key={`${c.id}-${c.color}`}>
                <span>{c.title} × {c.qty}</span>
                <strong>{formatPrice(c.price * c.qty)}</strong>
              </li>
            ))}
          </ul>
          {discount > 0 && (
            <div className="summary-row summary-row--discount">
              <span>Скидка</span>
              <span>−{formatPrice(discount)}</span>
            </div>
          )}
          <div className="summary-row summary-row--total">
            <span>К оплате</span>
            <span>{formatPrice(total)}</span>
          </div>
        </aside>
      </div>
    </>
  );
}
