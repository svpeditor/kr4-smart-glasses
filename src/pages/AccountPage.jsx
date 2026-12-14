import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Breadcrumbs from '../components/Breadcrumbs';
import ProductCard from '../components/ProductCard';
import { formatPrice, useShop } from '../context/ShopContext';

export default function AccountPage() {
  const { products, favs, user, orders, loginUser, registerUser, logoutUser } = useShop();
  const location = useLocation();
  const newOrderId = location.state && location.state.newOrderId;

  const [loginData, setLoginData] = useState({ login: '', password: '' });
  const [loginErr, setLoginErr] = useState('');

  const [regData, setRegData] = useState({ name: '', login: '', email: '', password: '' });
  const [regErr, setRegErr] = useState('');

  const favProducts = products.filter((p) => favs.includes(p.id));

  function handleLogin(e) {
    e.preventDefault();
    const res = loginUser(loginData.login.trim(), loginData.password);
    if (!res.ok) setLoginErr(res.error);
    else setLoginErr('');
  }

  function handleRegister(e) {
    e.preventDefault();
    if (regData.name.trim().length < 2) return setRegErr('Имя от 2 символов');
    if (regData.login.trim().length < 3) return setRegErr('Логин от 3 символов');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(regData.email.trim())) return setRegErr('Некорректный E-mail');
    if (regData.password.length < 6) return setRegErr('Пароль минимум 6 символов');
    const res = registerUser(regData.name.trim(), regData.login.trim(), regData.email.trim(), regData.password);
    if (!res.ok) setRegErr(res.error);
    else setRegErr('');
  }

  return (
    <>
      <Breadcrumbs items={[{ label: 'Личный кабинет' }]} />
      <h1 className="page-title">Личный кабинет</h1>

      {newOrderId && (
        <div className="alert alert--success">
          Заказ №{newOrderId} оформлен и добавлен в вашу историю!
        </div>
      )}

      {user ? (
        <section className="box profile-box">
          <div>
            <h2>{user.name}</h2>
            <p className="card__cat">Логин: {user.login} • {user.email}</p>
          </div>
          <button className="btn btn--secondary btn--sm" type="button" onClick={logoutUser}>
            Выйти
          </button>
        </section>
      ) : (
        <div className="grid-2 section">
          <form className="box" onSubmit={handleLogin}>
            <h2>Вход</h2>
            <div className="form-group">
              <label className="form-label" htmlFor="acc-login">Логин</label>
              <input
                id="acc-login"
                className="form-input"
                type="text"
                value={loginData.login}
                onChange={(e) => setLoginData({ ...loginData, login: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="acc-pass">Пароль</label>
              <input
                id="acc-pass"
                className="form-input"
                type="password"
                value={loginData.password}
                onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
              />
            </div>
            {loginErr && <p className="form-error">{loginErr}</p>}
            <div className="card__actions">
              <button className="btn btn--primary" type="submit">Войти</button>
              <button
                className="btn btn--secondary btn--sm"
                type="button"
                onClick={() => loginUser('demo', 'demo123')}
              >
                Демо-вход
              </button>
            </div>
          </form>

          <form className="box" onSubmit={handleRegister}>
            <h2>Регистрация</h2>
            <div className="form-group">
              <label className="form-label" htmlFor="reg-name">Имя</label>
              <input
                id="reg-name"
                className="form-input"
                type="text"
                value={regData.name}
                onChange={(e) => setRegData({ ...regData, name: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="reg-login">Логин</label>
              <input
                id="reg-login"
                className="form-input"
                type="text"
                value={regData.login}
                onChange={(e) => setRegData({ ...regData, login: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="reg-email">E-mail</label>
              <input
                id="reg-email"
                className="form-input"
                type="email"
                value={regData.email}
                onChange={(e) => setRegData({ ...regData, email: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="reg-pass">Пароль</label>
              <input
                id="reg-pass"
                className="form-input"
                type="password"
                value={regData.password}
                onChange={(e) => setRegData({ ...regData, password: e.target.value })}
              />
            </div>
            {regErr && <p className="form-error">{regErr}</p>}
            <button className="btn btn--primary" type="submit">Зарегистрироваться</button>
          </form>
        </div>
      )}

      <section className="section" id="favorites">
        <h2 className="section__title">Избранное ({favProducts.length})</h2>
        {favProducts.length === 0 ? (
          <div className="empty-box">
            <p>Вы ещё не добавили модели в избранное.</p>
            <Link className="btn btn--secondary btn--sm" to="/catalog">Открыть каталог</Link>
          </div>
        ) : (
          <div className="grid-3">
            {favProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </section>

      <section className="section" id="orders">
        <h2 className="section__title">Мои заказы</h2>
        <div className="table-wrap">
          <table className="orders-table">
            <thead>
              <tr>
                <th>Заказ</th>
                <th>Дата</th>
                <th>Состав</th>
                <th>Оплата</th>
                <th>Сумма</th>
                <th>Статус</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((ord) => (
                <tr key={ord.id}>
                  <td>№{ord.id}</td>
                  <td>{ord.date}</td>
                  <td>{ord.items.map((i) => `${i.title} × ${i.qty}`).join(', ')}</td>
                  <td>{ord.payment}</td>
                  <td><strong>{formatPrice(ord.total)}</strong></td>
                  <td><span className="badge badge--ok">{ord.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
