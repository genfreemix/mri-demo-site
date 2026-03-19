const services = [
  { name: 'Головной мозг', price: 'от 5 900 ₽', note: 'Структура и сосудистые программы' },
  { name: 'Позвоночник', price: 'от 5 900 ₽', note: 'Шейный, грудной, пояснично-крестцовый отделы' },
  { name: 'Суставы', price: 'от 5 900 ₽', note: 'Плечевой, коленный, тазобедренные суставы' },
  { name: 'МР-ангиография', price: 'от 5 900 ₽', note: 'Артерии головы и шеи' },
]

const highlights = [
  'Открытый томограф Hitachi Aperto 0,4 Тл с панорамным доступом 320°',
  'Подходит пациентам, которым тяжело проходить исследование в закрытом аппарате',
  'Высокая четкость изображений за короткое время обследования',
  'Комфортные условия для детей и тревожных пациентов без лишнего стресса',
]

const steps = [
  'Оставьте заявку на сайте или позвоните в центр',
  'Администратор уточнит исследование и подберет время',
  'Пройдите МРТ в комфортных условиях',
  'Получите заключение и запись результатов',
]

const benefits = [
  {
    title: 'Современная подача услуги',
    text: 'Сайт объясняет пациенту, что именно исследуется, сколько это стоит и как быстро записаться.',
  },
  {
    title: 'Фокус на доверии',
    text: 'На первом экране сразу видны адрес, телефоны, график работы и преимущества оборудования.',
  },
  {
    title: 'Готовность к развитию',
    text: 'Концепт легко расширяется до полноценного сайта с личным кабинетом, врачами, акциями и SEO-страницами.',
  },
]

function RingVisual() {
  return (
    <div className="ring-visual" aria-hidden="true">
      <div className="ring-outer" />
      <div className="ring-middle" />
      <div className="ring-core" />
      <div className="ring-glow" />
    </div>
  )
}

function App() {
  return (
    <div className="page-shell">
      <header className="hero">
        <div className="topbar">
          <div>
            <p className="eyebrow">Демо-концепт для Медицинского центра МРТ-Магадан</p>
            <p className="topbar-copy">г. Магадан, пр-кт Карла Маркса, 63 • пн–пт: 9:00–18:00</p>
          </div>
          <a className="phone-chip" href="tel:+74132652151">
            +7 (4132) 65-21-51
          </a>
        </div>

        <nav className="hero-nav" aria-label="Навигация по странице">
          <a href="#services">Услуги</a>
          <a href="#equipment">Оборудование</a>
          <a href="#prices">Цены</a>
          <a href="#contacts">Контакты</a>
        </nav>

        <div className="hero-grid">
          <div className="hero-copy">
            <span className="status-pill">Открытый МРТ-центр для взрослых и детей</span>
            <h1>Современный сайт для услуги МРТ, который выглядит убедительно уже на первой встрече</h1>
            <p className="lead">
              Концепт собран на основе действующего сайта центра в Магадане и показывает, как можно
              упаковать медицинскую услугу в ясный, современный и мобильный формат.
            </p>

            <div className="hero-actions">
              <a className="button button-primary" href="#contacts">
                Записаться на исследование
              </a>
              <a className="button button-secondary" href="#prices">
                Посмотреть цены
              </a>
            </div>

            <div className="hero-facts">
              <div>
                <strong>от 5 900 ₽</strong>
                <span>базовые исследования</span>
              </div>
              <div>
                <strong>Hitachi Aperto</strong>
                <span>открытый томограф 0,4 Тл</span>
              </div>
              <div>
                <strong>320° доступ</strong>
                <span>более комфортное обследование</span>
              </div>
            </div>
          </div>

          <div className="hero-visual-card">
            <RingVisual />
            <div className="visual-caption">
              <span>Оборудование</span>
              <strong>Комфортная МР-диагностика в открытом пространстве</strong>
              <p>Подходит для пациентов, которым важно снизить тревожность и чувствовать себя свободнее.</p>
            </div>
          </div>
        </div>
      </header>

      <main>
        <section className="section section-intro">
          <div className="section-heading compact">
            <p className="eyebrow">Что показывает этот демо-сайт</p>
            <h2>Не просто обновлённый дизайн, а новая подача медицинской услуги</h2>
          </div>
          <div className="benefit-grid">
            {benefits.map((item) => (
              <article className="benefit-card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="services">
          <div className="section-heading">
            <p className="eyebrow">Основные направления</p>
            <h2>Ключевые исследования вынесены в понятные сервисные карточки</h2>
            <p>
              Вместо перегруженного списка пациент сразу видит самые востребованные категории и базовый
              ценовой ориентир.
            </p>
          </div>

          <div className="service-grid">
            {services.map((service) => (
              <article className="service-card" key={service.name}>
                <p className="service-price">{service.price}</p>
                <h3>{service.name}</h3>
                <p>{service.note}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section equipment-section" id="equipment">
          <div className="section-heading">
            <p className="eyebrow">Преимущества оборудования</p>
            <h2>Открытый томограф стоит показать как главный аргумент центра</h2>
            <p>
              На исходном сайте это сильная сторона. В новой версии она становится отдельным продающим
              блоком с акцентом на комфорт и качество диагностики.
            </p>
          </div>

          <div className="equipment-layout">
            <div className="equipment-panel">
              <span className="panel-label">Hitachi Aperto 0,4 Тл</span>
              <h3>Технологичный и более комфортный формат МР-обследования</h3>
              <ul className="feature-list">
                {highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <aside className="quote-card">
              <p>
                Такой блок особенно важен для руководителя: он сразу показывает, как перевести факты со
                старого сайта в сильную маркетинговую коммуникацию без потери медицинской серьёзности.
              </p>
            </aside>
          </div>
        </section>

        <section className="section prices-section" id="prices">
          <div className="section-heading">
            <p className="eyebrow">Ценовой ориентир</p>
            <h2>Прайс можно подать компактно и без ощущения бюрократии</h2>
            <p>Для демо сохранены реальные ориентиры с текущего сайта, чтобы руководитель видел практический подход.</p>
          </div>

          <div className="price-table" role="table" aria-label="Примеры цен на МРТ">
            <div className="price-row" role="row">
              <span role="cell">Головной мозг</span>
              <strong role="cell">5 900 ₽</strong>
            </div>
            <div className="price-row" role="row">
              <span role="cell">Артерии головного мозга</span>
              <strong role="cell">5 900 ₽</strong>
            </div>
            <div className="price-row" role="row">
              <span role="cell">Шейный, грудной, пояснично-крестцовый отделы</span>
              <strong role="cell">5 900 ₽</strong>
            </div>
            <div className="price-row" role="row">
              <span role="cell">Суставы</span>
              <strong role="cell">5 900 ₽</strong>
            </div>
            <div className="price-row" role="row">
              <span role="cell">Повторная запись на диск</span>
              <strong role="cell">800 ₽</strong>
            </div>
            <div className="price-row" role="row">
              <span role="cell">Запись на флеш-карту</span>
              <strong role="cell">400 ₽</strong>
            </div>
          </div>
        </section>

        <section className="section workflow-section">
          <div className="section-heading compact">
            <p className="eyebrow">Путь пациента</p>
            <h2>Четкий сценарий записи помогает конверсии и на десктопе, и на мобильном</h2>
          </div>

          <div className="steps-grid">
            {steps.map((step, index) => (
              <article className="step-card" key={step}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <p>{step}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section contact-section" id="contacts">
          <div className="contact-card-main">
            <div>
              <p className="eyebrow">Контакты и запись</p>
              <h2>Демо уже адаптирован под мобильную версию и готов к следующему этапу развития</h2>
              <p>
                В полном проекте сюда можно добавить онлайн-запись, карточки врачей, лицензии, отзывы,
                карту и SEO-страницы по каждому исследованию.
              </p>
            </div>

            <div className="contact-details">
              <a href="tel:+74132652151">+7 (4132) 65-21-51</a>
              <a href="tel:+79148523302">+7 (914) 852-33-02</a>
              <p>г. Магадан, пр-кт Карла Маркса, 63, ТЦ «Северное сияние», вход со двора</p>
              <p>Режим работы: пн–пт, 9:00–18:00</p>
            </div>
          </div>
        </section>
      </main>

      <div className="mobile-cta">
        <a href="tel:+74132652151">Позвонить</a>
        <a href="#prices">Цены</a>
      </div>
    </div>
  )
}

export default App