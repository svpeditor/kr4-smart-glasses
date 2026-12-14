# Spectra — интернет-магазин умных очков

Контрольная работа №4 по дисциплине «Фронтенд и бэкенд разработка» (РТУ МИРЭА, группа ЭФБО-07-25).

Сайт онлайн: https://svpeditor.github.io/kr4-smart-glasses/

## Стек
- React 19 + Vite
- React Router (клиентская маршрутизация)
- Чистый CSS без сторонних UI-фреймворков и без Bootstrap
- Хранение корзины, избранного, заказов, темы и режима доступности в `localStorage`

## Структура `src/`
- `context/ShopContext.jsx` — загрузка `public/products.json`, корзина, избранное, заказы, авторизация, тема, уведомления
- `components/` — `Header`, `Footer`, `ProductCard`, `Breadcrumbs`, `ToastList`, `Icons`
- `pages/` — `HomePage`, `CatalogPage`, `ProductPage`, `CartPage`, `CheckoutPage`, `AccountPage`, `ContactsPage`, `NotFoundPage`
- `styles/main.css` — адаптивные стили, тёмная тема и версия для слабовидящих

## Запуск
```bash
npm install
npm run dev
npm run build
```
