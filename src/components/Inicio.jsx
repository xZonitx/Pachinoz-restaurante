function Inicio({ onNavigate }) {
  return (
    <section className="inicio-hero" aria-labelledby="inicio-title">
      <div className="inicio-bg-split" aria-hidden="true">
        <div className="inicio-bg-half inicio-bg-ramen">
          <img
            src="/images/inicio-ramen.jpg"
            alt=""
            onError={(e) => {
              e.currentTarget.style.display = 'none'
            }}
          />
          <span className="inicio-bg-placeholder">Imagen Ramen (/images/inicio-ramen.jpg)</span>
        </div>

        <div className="inicio-bg-half inicio-bg-sushi">
          <img
            src="/images/inicio-sushi.jpg"
            alt=""
            onError={(e) => {
              e.currentTarget.style.display = 'none'
            }}
          />
          <span className="inicio-bg-placeholder">Imagen Sushi (/images/inicio-sushi.jpg)</span>
        </div>
      </div>

      <div className="inicio-bg-overlay" aria-hidden="true" />

      <div className="inicio-overlay-content">
        <h1 id="inicio-title" className="inicio-hero-title">
          Bienvenidos
        </h1>
        <p className="inicio-hero-subtitle">Sushi y Ramen, lo mejor de dos mundos</p>

        <div className="inicio-hero-actions">
          <button
            type="button"
            className="inicio-pill-btn"
            onClick={() => onNavigate?.('menu')}
          >
            Menú
          </button>

          <button
            type="button"
            className="inicio-pill-btn"
            onClick={() => onNavigate?.('reservaciones')}
          >
            Reservaciones
          </button>
        </div>
      </div>
    </section>
  )
}

export default Inicio
