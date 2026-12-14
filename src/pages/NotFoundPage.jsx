import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="empty-box">
      <h1>404 — страница не найдена</h1>
      <p>Такого раздела в магазине Spectra нет.</p>
      <Link className="btn btn--primary" to="/">На главную</Link>
    </div>
  );
}
