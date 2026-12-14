import { useState } from 'react';
import Breadcrumbs from '../components/Breadcrumbs';
import { ClockIcon, MailIcon, PhoneIcon, PinIcon, TelegramIcon, VkIcon, YouTubeIcon } from '../components/Icons';
import { useShop } from '../context/ShopContext';

export default function ContactsPage() {
  const { showToast } = useShop();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (name.trim().length < 2 || !email.includes('@') || message.trim().length < 5) {
      showToast('Заполните имя, e-mail и вопрос', 'error');
      return;
    }
    setSent(true);
    setName('');
    setEmail('');
    setMessage('');
    showToast('Сообщение отправлено, ответим в ближайшее время', 'success');
  }

  return (
    <>
      <Breadcrumbs items={[{ label: 'Контакты' }]} />
      <h1 className="page-title">Контакты и шоурум</h1>

      <section className="section">
        <div className="contacts-grid">
          <div className="contact-card">
            <div className="contact-card__head">
              <PinIcon />
              <h2>Адрес</h2>
            </div>
            <p>Москва, ул. Тверская, д. 18, шоурум 204 (м. Пушкинская)</p>
          </div>

          <div className="contact-card">
            <div className="contact-card__head">
              <PhoneIcon />
              <h2>Телефон</h2>
            </div>
            <p><a href="tel:+74951234567">+7 (495) 123-45-67</a></p>
          </div>

          <div className="contact-card">
            <div className="contact-card__head">
              <ClockIcon />
              <h2>Режим работы</h2>
            </div>
            <p>Ежедневно с 10:00 до 21:00 без выходных</p>
          </div>

          <div className="contact-card">
            <div className="contact-card__head">
              <MailIcon />
              <h2>E-mail</h2>
            </div>
            <p><a href="mailto:hello@spectra-optics.ru">hello@spectra-optics.ru</a></p>
          </div>
        </div>

        <div className="social-bar">
          <span className="social-bar__title">Мы в соцсетях:</span>
          <div className="social-links">
            <a className="social-link" href="https://t.me/" target="_blank" rel="noopener noreferrer" aria-label="Telegram канал Spectra">
              <TelegramIcon />
              <span>Telegram</span>
            </a>
            <a className="social-link" href="https://vk.com/" target="_blank" rel="noopener noreferrer" aria-label="Группа Spectra ВКонтакте">
              <VkIcon />
              <span>ВКонтакте</span>
            </a>
            <a className="social-link" href="https://youtube.com/" target="_blank" rel="noopener noreferrer" aria-label="YouTube канал Spectra">
              <YouTubeIcon />
              <span>YouTube</span>
            </a>
          </div>
        </div>
      </section>

      <section className="section">
        <h2 className="section__title">Как добраться и карта</h2>
        <div className="split-block">
          <div className="split-block__text box">
            <h3>Маршрут от метро</h3>
            <p>
              <strong>От м. Пушкинская / Тверская / Чеховская:</strong> выход № 3 в сторону Тверской улицы, 3 минуты пешком вдоль здания издательства «Известия».
            </p>
            <p>
              <strong>Вход:</strong> через арку во внутренний двор, правый подъезд, 2-й этаж, офис 204. Для автомобилей рядом есть городская парковка на ул. Малая Дмитровка.
            </p>
          </div>
          <div className="map-box">
            <iframe
              title="Интерактивная карта: шоурум умных очков Spectra на Тверской 18"
              src="https://yandex.ru/map-widget/v1/?ll=37.606198%2C55.764790&z=16&pt=37.606198%2C55.764790%2Cpm2blm"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <section className="section">
        <form className="box" onSubmit={handleSubmit}>
          <h2>Задать вопрос консультанту</h2>
          {sent && <p className="alert alert--success">Спасибо! Ваш вопрос принят.</p>}
          <div className="form-row">
            <div className="form-group">
              <label className="form-label" htmlFor="cnt-name">Ваше имя</label>
              <input
                id="cnt-name"
                className="form-input"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="cnt-email">E-mail</label>
              <input
                id="cnt-email"
                className="form-input"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="cnt-msg">Сообщение</label>
            <textarea
              id="cnt-msg"
              className="form-textarea"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>
          <button className="btn btn--primary" type="submit">Отправить вопрос</button>
        </form>
      </section>
    </>
  );
}
