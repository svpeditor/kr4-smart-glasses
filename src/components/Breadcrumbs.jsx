import { Link } from 'react-router-dom';

export default function Breadcrumbs({ items }) {
  return (
    <nav className="breadcrumbs" aria-label="Хлебные крошки">
      <ol className="breadcrumbs__list">
        <li className="breadcrumbs__item">
          <Link to="/">Главная</Link>
        </li>
        {items.map((item, idx) => (
          <li key={idx} className="breadcrumbs__item">
            {item.to ? <Link to={item.to}>{item.label}</Link> : <span>{item.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
