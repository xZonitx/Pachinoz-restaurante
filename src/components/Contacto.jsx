const COLUMNA_IZQUIERDA = [
  {
    id: 'telefono',
    etiqueta: 'Teléfono',
    texto: '3313615476',
    href: 'tel:3313615476',
    colorClass: 'icon-phone',
    icono: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z" />
      </svg>
    ),
  },
  {
    id: 'whatsapp',
    etiqueta: 'WhatsApp',
    texto: '3313615476',
    href: 'https://wa.me/523313615476',
    external: true,
    colorClass: 'icon-whatsapp',
    icono: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      </svg>
    ),
  },
  {
    id: 'direccion',
    etiqueta: 'Dirección',
    texto: 'Av. Juárez #512, Guadalajara, Jal.',
    href: null,
    colorClass: 'icon-location',
    icono: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
      </svg>
    ),
  },
]

const COLUMNA_DERECHA = [
  {
    id: 'correo',
    etiqueta: 'Correo',
    texto: 'contacto@pachinoz-restaurante.com',
    href: 'mailto:contacto@pachinoz-restaurante.com',
    colorClass: 'icon-mail',
    icono: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
      </svg>
    ),
  },
  {
    id: 'instagram',
    etiqueta: 'Instagram',
    texto: 'Pachinoz-restaurante',
    href: 'https://instagram.com/Pachinoz-restaurante',
    external: true,
    colorClass: 'icon-instagram',
    icono: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
  },
  {
    id: 'facebook',
    etiqueta: 'Facebook',
    texto: 'Pachinoz-restaurante',
    href: 'https://facebook.com/Pachinoz-restaurante',
    external: true,
    colorClass: 'icon-facebook',
    icono: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.23.2 2.23.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12z" />
      </svg>
    ),
  },
]

function ContactoPill({ item }) {
  const content = (
    <>
      <span className={`contacto-pill-icon ${item.colorClass}`}>{item.icono}</span>
      <span className="contacto-pill-text">{item.texto}</span>
    </>
  )

  if (item.href) {
    return (
      <a
        href={item.href}
        className="contacto-pill"
        aria-label={`${item.etiqueta}: ${item.texto}`}
        {...(item.external ? { target: '_blank', rel: 'noreferrer' } : {})}
      >
        {content}
      </a>
    )
  }

  return (
    <div className="contacto-pill" aria-label={`${item.etiqueta}: ${item.texto}`}>
      {content}
    </div>
  )
}

function Contacto() {
  return (
    <section className="contacto-section" aria-labelledby="contacto-title">
      <header className="contacto-header">
        <h1 id="contacto-title" className="contacto-main-title">
          Contacto
        </h1>
        <div className="contacto-divider" aria-hidden="true">
          <span className="contacto-divider-line" />
          <span className="contacto-divider-dot" />
          <span className="contacto-divider-line" />
        </div>
        <p className="contacto-subtitle">Ponte en contacto con nosotros</p>
      </header>

      <div className="contacto-pills-grid">
        <div className="contacto-column">
          {COLUMNA_IZQUIERDA.map((item) => (
            <ContactoPill key={item.id} item={item} />
          ))}
        </div>

        <div className="contacto-column">
          {COLUMNA_DERECHA.map((item) => (
            <ContactoPill key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Contacto
