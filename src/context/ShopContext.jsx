import { createContext, useContext, useEffect, useState } from 'react';
import { findProductsByCategory, getCatalogSummary } from '../utils/catalogTools';

const ShopContext = createContext(null);

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function formatPrice(num) {
  return new Intl.NumberFormat('ru-RU').format(num) + ' ₽';
}

export function ShopProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [cart, setCart] = useState(() => readStorage('spectra_cart', []));
  const [favs, setFavs] = useState(() => readStorage('spectra_favs', []));
  const [theme, setTheme] = useState(() => localStorage.getItem('spectra_theme') || 'light');
  const [a11y, setA11y] = useState(() => localStorage.getItem('spectra_a11y') === 'true');
  const [user, setUser] = useState(() => readStorage('spectra_user', null));
  const [users, setUsers] = useState(() =>
    readStorage('spectra_users', [
      { login: 'demo', email: 'demo@spectra-optics.ru', password: 'demo123', name: 'Даниил' },
    ])
  );
  const [orders, setOrders] = useState(() =>
    readStorage('spectra_orders', [
      {
        id: 2401,
        date: '10.12.2026',
        items: [{ id: 1, title: 'Even Realities G2', qty: 1, price: 64900 }],
        total: 64900,
        payment: 'Карта онлайн',
        status: 'Доставлен',
      },
    ])
  );
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    fetch(import.meta.env.BASE_URL + 'products.json', { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error('Не удалось загрузить каталог');
        return res.json();
      })
      .then((data) => {
        setProducts(data);
        setError('');
        console.log('Сводка каталога (практика 15):', getCatalogSummary(data));
        console.log('AR-модели в наличии (практика 15):', findProductsByCategory(data, 'ar'));
      })
      .catch((err) => {
        if (err.name !== 'AbortError') setError(err.message || 'Ошибка загрузки');
      })
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, []);

  useEffect(() => {
    localStorage.setItem('spectra_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('spectra_favs', JSON.stringify(favs));
  }, [favs]);

  useEffect(() => {
    localStorage.setItem('spectra_theme', theme);
    if (theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('spectra_a11y', a11y ? 'true' : 'false');
    if (a11y) {
      document.documentElement.setAttribute('data-a11y', 'true');
    } else {
      document.documentElement.removeAttribute('data-a11y');
    }
  }, [a11y]);

  useEffect(() => {
    localStorage.setItem('spectra_user', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('spectra_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('spectra_orders', JSON.stringify(orders));
  }, [orders]);

  function showToast(text, type = 'info') {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, text, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  }

  function addToCart(product, color) {
    if (!product.isAvailable) {
      showToast('Товара временно нет в наличии', 'warning');
      return;
    }
    const chosenColor = color || (product.colors && product.colors[0]) || 'Стандарт';
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id && item.color === chosenColor);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id && item.color === chosenColor
            ? { ...item, qty: item.qty + 1 }
            : item
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          title: product.title,
          price: product.price,
          image: product.image,
          color: chosenColor,
          qty: 1,
        },
      ];
    });
    showToast(`«${product.title}» добавлены в корзину`, 'success');
  }

  function updateCartQty(id, color, delta) {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id && item.color === color ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  }

  function removeFromCart(id, color) {
    setCart((prev) => prev.filter((item) => !(item.id === id && item.color === color)));
    showToast('Товар удалён из корзины', 'info');
  }

  function clearCart() {
    setCart([]);
  }

  function toggleFav(product) {
    setFavs((prev) => {
      const exists = prev.includes(product.id);
      const next = exists ? prev.filter((id) => id !== product.id) : [...prev, product.id];
      showToast(
        exists ? `«${product.title}» убраны из избранного` : `«${product.title}» в избранном`,
        exists ? 'info' : 'success'
      );
      return next;
    });
  }

  function placeOrder(orderData) {
    const newOrder = {
      id: Math.floor(2402 + Math.random() * 7500),
      date: new Date().toLocaleDateString('ru-RU'),
      items: cart.map((c) => ({ id: c.id, title: c.title, qty: c.qty, price: c.price })),
      total: orderData.total,
      payment: orderData.paymentLabel,
      delivery: orderData.deliveryLabel,
      customer: orderData.name,
      status: 'Оформлен',
    };
    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    showToast(`Заказ №${newOrder.id} успешно оформлен`, 'success');
    return newOrder;
  }

  function loginUser(login, password) {
    const found = users.find((u) => u.login === login && u.password === password);
    if (!found) {
      return { ok: false, error: 'Неверный логин или пароль' };
    }
    setUser({ login: found.login, email: found.email, name: found.name });
    showToast(`Добро пожаловать, ${found.name}!`, 'success');
    return { ok: true };
  }

  function registerUser(name, login, email, password) {
    if (users.some((u) => u.login === login)) {
      return { ok: false, error: 'Такой логин уже занят' };
    }
    const newUser = { name, login, email, password };
    setUsers((prev) => [...prev, newUser]);
    setUser({ name, login, email });
    showToast('Аккаунт создан', 'success');
    return { ok: true };
  }

  function logoutUser() {
    setUser(null);
    showToast('Вы вышли из аккаунта', 'info');
  }

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <ShopContext.Provider
      value={{
        products,
        loading,
        error,
        cart,
        cartCount,
        favs,
        theme,
        a11y,
        user,
        orders,
        toasts,
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        toggleFav,
        placeOrder,
        loginUser,
        registerUser,
        logoutUser,
        toggleTheme: () => setTheme((t) => (t === 'dark' ? 'light' : 'dark')),
        toggleA11y: () => setA11y((a) => !a),
        showToast,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
}

export function useShop() {
  return useContext(ShopContext);
}
