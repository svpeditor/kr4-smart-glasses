import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import Footer from './components/Footer';
import Header from './components/Header';
import ToastList from './components/ToastList';
import { ShopProvider } from './context/ShopContext';
import AboutPage from './pages/AboutPage';
import AccountPage from './pages/AccountPage';
import CartPage from './pages/CartPage';
import CatalogPage from './pages/CatalogPage';
import CheckoutPage from './pages/CheckoutPage';
import ContactsPage from './pages/ContactsPage';
import HomePage from './pages/HomePage';
import NotFoundPage from './pages/NotFoundPage';
import ProductPage from './pages/ProductPage';

const SEO_PAGES = {
  '/': {
    title: 'Spectra — интернет-магазин умных очков Even Realities G2, Ray-Ban Meta, XREAL',
    desc: 'Интернет-магазин умных очков Spectra: AR-дисплеи, модели с камерой и аудио-очки с гарантией 12 месяцев и доставкой по РФ.',
  },
  '/catalog': {
    title: 'Каталог умных очков — Spectra',
    desc: 'Полный каталог умных очков: Even Realities G2, G1, Ray-Ban Meta, XREAL One Pro, VITURE Pro XR, Rokid, Huawei и аксессуары.',
  },
  '/about': {
    title: 'О магазине Spectra — умная оптика и шоурум в Москве',
    desc: 'Как мы проверяем умные очки перед продажей, настраиваем диоптрии и даём официальную гарантию 12 месяцев.',
  },
  '/cart': {
    title: 'Корзина покупок — Spectra',
    desc: 'Выбранные модели умных очков, расчёт стоимости и применение промокода в интернет-магазине Spectra.',
  },
  '/checkout': {
    title: 'Оформление заказа — Spectra',
    desc: 'Быстрое оформление заказа умных очков с курьерской доставкой или самовывозом.',
  },
  '/account': {
    title: 'Личный кабинет и избранное — Spectra',
    desc: 'Избранные модели умных очков и история заказов покупателя в магазине Spectra.',
  },
  '/contacts': {
    title: 'Контакты и схема проезда в шоурум — Spectra',
    desc: 'Адрес, телефон, режим работы, карта проезда к шоуруму на Тверской 18 и соцсети магазина Spectra.',
  },
};

function PageHelper() {
  const { pathname, hash } = useLocation();
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const cleanPath = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
    const seo = SEO_PAGES[cleanPath];
    if (seo) {
      document.title = seo.title;
      const meta = document.querySelector('meta[name="description"]');
      if (meta) meta.setAttribute('content', seo.desc);
    }
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  useEffect(() => {
    function onScroll() {
      const top = window.scrollY || document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(height > 0 ? Math.min(100, Math.round((top / height) * 100)) : 0);
      setShowTop(top > 300);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <div className="scroll-progress" style={{ width: `${progress}%` }} aria-hidden="true" />
      {showTop && (
        <button
          className="btn btn--secondary btn--sm back-to-top"
          type="button"
          aria-label="Вернуться наверх"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          Наверх
        </button>
      )}
    </>
  );
}

export default function App() {
  return (
    <ShopProvider>
      <BrowserRouter basename="/kr4-smart-glasses">
        <PageHelper />
        <Header />
        <main className="container main">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/catalog" element={<CatalogPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/product/:productId" element={<ProductPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/account" element={<AccountPage />} />
            <Route path="/contacts" element={<ContactsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
        <ToastList />
      </BrowserRouter>
    </ShopProvider>
  );
}
