# Spectra — интернет-магазин умных очков

Контрольная работа №4 по дисциплине «Фронтенд и бэкенд разработка» (РТУ МИРЭА, группа ЭФБО-07-25).

Сайт онлайн: https://svpeditor.github.io/kr4-smart-glasses/

## Стек
- React 19 + Vite
- React Router (клиентская маршрутизация)
- Чистый CSS без сторонних UI-фреймворков и без Bootstrap
- Хранение корзины, избранного, заказов, темы и режима доступности в `localStorage`

## 8 основных функций и доработок
1. Поиск по сайту (выпадающий поиск в шапке с подсказками + поиск в каталоге)
2. Версия для слабовидящих (иконка глаза в шапке)
3. Тёмная и светлая тема (иконка луны/солнца в шапке)
4. Избранное (сердечки на карточках, счётчик в шапке, раздел в ЛК и фильтр)
5. Корзина (`+ / -`, удаление, пересчёт суммы и оформление заказа)
6. Промокоды (`SMART10` и `OPTIC1500`)
7. Анимация метрик с нуля и увеличение фото при наведении мыши
8. Личный кабинет (вход/регистрация, история заказов) и всплывающие уведомления

## Структура `src/`
- `context/ShopContext.jsx` — загрузка `public/products.json`, корзина, избранное, заказы, авторизация, тема, уведомления
- `utils/catalogTools.js` — функции обработки каталога с выводом в консоль (`getCatalogSummary`, `findProductsByCategory`)
- `components/` — `Header`, `Footer`, `ProductCard`, `Breadcrumbs`, `ToastList`, `Icons`
- `pages/` — `HomePage`, `CatalogPage`, `AboutPage`, `ProductPage`, `CartPage`, `CheckoutPage`, `AccountPage`, `ContactsPage`, `NotFoundPage`
- `styles/main.css` — адаптивные стили (попарная сетка в мобильной версии), тёмная тема и версия для слабовидящих
- `backend/main.go` — модуль на языке Go (`.go`) с двумя функциями обработки каталога (`getCatalogSummary`, `findProductsByCategory`) и выводом в консоль

## Запуск
```bash
npm install
npm run dev
npm run build

# Запуск Go-функций (вывод в консоль)
cd backend && go run main.go
```
