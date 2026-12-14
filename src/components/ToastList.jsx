import { useShop } from '../context/ShopContext';

export default function ToastList() {
  const { toasts } = useShop();

  if (!toasts.length) return null;

  return (
    <div className="toast-container" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className={`toast toast--${t.type}`}>
          {t.text}
        </div>
      ))}
    </div>
  );
}
