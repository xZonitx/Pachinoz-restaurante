const SUCURSALES = [
  {
    id: 'santa-teresa',
    nombre: 'Santa Teresa',
    direccion: 'Calle Morelos #54, Santa Teresa, Zapotlanejo, Jalisco',
    horario: 'Lunes a Sábado\n1:00 PM a 10:30 PM',
  },
  {
    id: 'zapotlanejo',
    nombre: 'Zapotlanejo',
    direccion: 'Calle Hidalgo #118, Zona Centro, Zapotlanejo, Jalisco',
    horario: 'Martes a Domingo\n1:00 PM a 10:00 PM',
  },
  {
    id: 'guadalajara-centro',
    nombre: 'Guadalajara Centro',
    direccion: 'Av. Juárez #512, Zona Centro, Guadalajara, Jalisco',
    horario: 'Lunes a Domingo\n12:30 PM a 11:00 PM',
  },
]

function Sucursales() {
  return (
    <section className="sucursales-section" aria-labelledby="sucursales-title">
      <h1 id="sucursales-title" className="section-pill-title">
        Sucursales
      </h1>

      <div className="sucursales-grid">
        {SUCURSALES.map((sucursal) => (
          <article key={sucursal.id} className="sucursal-card">
            <div className="sucursal-card-banner">
              <svg
                className="sucursal-house-icon"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 3 2 12h3v8h5v-5h4v5h5v-8h3L12 3z" />
              </svg>
              <h2 className="sucursal-name">{sucursal.nombre}</h2>
            </div>

            <div className="sucursal-card-body">
              <div className="sucursal-detail">
                <svg
                  className="sucursal-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <p className="sucursal-detail-text">{sucursal.direccion}</p>
              </div>

              <div className="sucursal-detail">
                <svg
                  className="sucursal-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                <p className="sucursal-detail-text sucursal-schedule">{sucursal.horario}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Sucursales
