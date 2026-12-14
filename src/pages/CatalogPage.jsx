import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Breadcrumbs from '../components/Breadcrumbs';
import ProductCard from '../components/ProductCard';
import { useShop } from '../context/ShopContext';

const CATEGORIES = [
  { id: 'all', label: 'Все категории' },
  { id: 'ar', label: 'AR-дисплей' },
  { id: 'camera', label: 'С камерой и ИИ' },
  { id: 'xr', label: 'XR-экран' },
  { id: 'audio', label: 'Аудио-очки' },
  { id: 'accessory', label: 'Аксессуары' },
];

export default function CatalogPage() {
  const { products, loading, error, favs } = useShop();
  const [searchParams, setSearchParams] = useSearchParams();

  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [category, setCategory] = useState(searchParams.get('cat') || 'all');
  const [sort, setSort] = useState('default');
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [onlyFavs, setOnlyFavs] = useState(false);

  useEffect(() => {
    const qParam = searchParams.get('q');
    const cParam = searchParams.get('cat');
    if (qParam !== null) setQuery(qParam);
    if (cParam !== null) setCategory(cParam);
  }, [searchParams]);

  function handleCategoryChange(val) {
    setCategory(val);
    const next = new URLSearchParams(searchParams);
    if (val === 'all') next.delete('cat');
    else next.set('cat', val);
    setSearchParams(next);
  }

  function handleReset() {
    setQuery('');
    setCategory('all');
    setSort('default');
    setOnlyAvailable(false);
    setOnlyFavs(false);
    setSearchParams({});
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = products.filter((p) => {
      if (category !== 'all' && p.category !== category) return false;
      if (onlyAvailable && !p.isAvailable) return false;
      if (onlyFavs && !favs.includes(p.id)) return false;
      if (
        q &&
        !p.title.toLowerCase().includes(q) &&
        !p.shortDesc.toLowerCase().includes(q) &&
        !p.brand.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });

    if (sort === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
    if (sort === 'rating') list = [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [products, category, query, sort, onlyAvailable, onlyFavs, favs]);

  return (
    <>
      <Breadcrumbs items={[{ label: 'Каталог' }]} />
      <h1 className="page-title">Каталог умных очков</h1>

      <div className="catalog-layout">
        <aside className="filters-box" aria-label="Фильтры каталога">
          <h2 className="filters-box__title">Поиск и фильтры</h2>

          <div className="form-group">
            <label className="form-label" htmlFor="cat-search">Поиск по названию или бренду</label>
            <input
              id="cat-search"
              className="form-input"
              type="search"
              placeholder="Например, Even G2"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="cat-select">Категория</label>
            <select
              id="cat-select"
              className="form-select"
              value={category}
              onChange={(e) => handleCategoryChange(e.target.value)}
            >
              {CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>{c.label}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="cat-sort">Сортировка</label>
            <select
              id="cat-sort"
              className="form-select"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="default">По умолчанию</option>
              <option value="price-asc">Сначала дешевле</option>
              <option value="price-desc">Сначала дороже</option>
              <option value="rating">По рейтингу</option>
            </select>
          </div>

          <label className="form-check">
            <input
              type="checkbox"
              checked={onlyAvailable}
              onChange={(e) => setOnlyAvailable(e.target.checked)}
            />
            <span>Только в наличии</span>
          </label>

          <label className="form-check">
            <input
              type="checkbox"
              checked={onlyFavs}
              onChange={(e) => setOnlyFavs(e.target.checked)}
            />
            <span>Только избранное</span>
          </label>

          <button className="btn btn--secondary btn--full" type="button" onClick={handleReset}>
            Сбросить фильтры
          </button>
        </aside>

        <section>
          <p className="catalog-count">Найдено товаров: <strong>{filtered.length}</strong></p>

          {loading && <p>Загрузка каталога...</p>}
          {error && <p className="alert alert--error">{error}</p>}

          {!loading && !error && filtered.length === 0 && (
            <div className="empty-box">
              <p>По вашему запросу ничего не найдено.</p>
              <button className="btn btn--primary btn--sm" type="button" onClick={handleReset}>
                Показать все товары
              </button>
            </div>
          )}

          <div className="grid-catalog">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
