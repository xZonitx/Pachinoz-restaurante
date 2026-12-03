import { useState } from 'react'
import { menuData } from '../data/menuData'

function Menu({ onAgregarPlatillo, pedido = [], onNavigate }) {
  const [ultimoAgregado, setUltimoAgregado] = useState('')

  const totalItems = pedido.reduce((acc, item) => acc + item.cantidad, 0)

  const handleAgregar = (platillo) => {
    onAgregarPlatillo?.(platillo)
    setUltimoAgregado(platillo.nombre)
  }

  return (
    <section className="menu-section" aria-labelledby="menu-title">
      <h1 id="menu-title" className="menu-title-pill">
        Menú
      </h1>

      <div className="menu-scroll-wrapper" role="region" aria-label="Platillos del menú">
        <div className="menu-grid">
          {menuData.map((platillo) => {
            const itemEnPedido = pedido.find((item) => item.id === platillo.id)

            return (
              <article key={platillo.id} className="menu-item-card">
                <div className="menu-item-media">
                  <img
                    src={platillo.imagen}
                    alt={platillo.nombre}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none'
                    }}
                  />
                  <span className="menu-item-placeholder" aria-hidden="true">
                    {platillo.imagen}
                  </span>
                </div>

                <div className="menu-item-info">
                  <h2 className="menu-item-name">{platillo.nombre}</h2>
                  <p className="menu-item-desc">{platillo.descripcion}</p>

                  <div className="menu-item-bottom">
                    <div>
                      <span className="menu-item-price">
                        ${platillo.precio.toFixed(2)}
                      </span>
                      {itemEnPedido && (
                        <span
                          style={{
                            display: 'block',
                            fontSize: '0.8rem',
                            fontWeight: 600,
                            color: 'var(--accent)',
                          }}
                        >
                          En pedido: {itemEnPedido.cantidad}
                        </span>
                      )}
                    </div>
                    <button
                      type="button"
                      className="menu-item-add"
                      aria-label={`Agregar ${platillo.nombre}`}
                      title={`Agregar ${platillo.nombre}`}
                      onClick={() => handleAgregar(platillo)}
                    >
                      +
                    </button>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>

      {(ultimoAgregado || totalItems > 0) && (
        <div
          role="status"
          aria-live="polite"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: '0.75rem',
          }}
        >
          <span className="section-badge" style={{ marginBottom: 0 }}>
            {ultimoAgregado
              ? `${ultimoAgregado} agregado (${totalItems} en pedido)`
              : `${totalItems} ${totalItems === 1 ? 'platillo' : 'platillos'} en pedido`}
          </span>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => onNavigate?.('pedidos')}
          >
            Ver pedido
          </button>
        </div>
      )}
    </section>
  )
}

export default Menu
