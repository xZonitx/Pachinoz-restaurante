import { useEffect, useState } from 'react'

const SUCURSALES_OPCIONES = [
  'Santa Teresa',
  'Zapotlanejo',
  'Guadalajara Centro',
]

function Pedidos({
  pedido = [],
  onCambiarCantidad,
  onEliminarPlatillo,
  onLimpiarPedido,
  onNavigate,
}) {
  const [nombreCliente, setNombreCliente] = useState('')
  const [sucursal, setSucursal] = useState('')
  const [error, setError] = useState('')
  const [confirmacion, setConfirmacion] = useState(null)

  const total = pedido.reduce(
    (acc, item) => acc + item.precio * item.cantidad,
    0
  )
  const totalPlatillos = pedido.reduce((acc, item) => acc + item.cantidad, 0)

  useEffect(() => {
    if (pedido.length > 0 && confirmacion) {
      setConfirmacion(null)
    }
  }, [pedido.length, confirmacion])

  const handleRealizarPedido = (e) => {
    e.preventDefault()

    if (pedido.length === 0) {
      setError('Agrega al menos un platillo del menú antes de realizar tu pedido.')
      return
    }

    const clienteLimpio = nombreCliente.trim()
    if (!clienteLimpio) {
      setError('Por favor ingresa el nombre del cliente.')
      return
    }

    if (!SUCURSALES_OPCIONES.includes(sucursal)) {
      setError('Por favor selecciona una sucursal.')
      return
    }

    setConfirmacion({
      cliente: clienteLimpio,
      sucursal,
      total,
      totalPlatillos,
      resumen: pedido.map((item) => ({
        id: item.id,
        nombre: item.nombre,
        cantidad: item.cantidad,
      })),
    })
    setError('')
    setNombreCliente('')
    setSucursal('')
    onLimpiarPedido?.()
  }

  return (
    <section
      aria-labelledby="pedidos-title"
      style={{
        width: '100%',
        maxWidth: '960px',
        margin: '0 auto',
      }}
    >
      <h1
        id="pedidos-title"
        style={{
          textAlign: 'center',
          fontSize: 'clamp(1.75rem, 3vw, 2.25rem)',
          fontWeight: 700,
          color: 'var(--text-primary)',
          marginBottom: '1.75rem',
        }}
      >
        Pedidos
      </h1>

      <form onSubmit={handleRealizarPedido} noValidate>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1.5rem 2.5rem',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '0.85rem',
              flex: '1 1 360px',
            }}
          >
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: '0.35rem 0.75rem',
              }}
            >
              <label
                htmlFor="cliente-nombre"
                style={{
                  fontWeight: 700,
                  fontSize: '1.1rem',
                  color: 'var(--text-primary)',
                  minWidth: '185px',
                }}
              >
                Nombre del cliente:
              </label>
              <input
                id="cliente-nombre"
                type="text"
                value={nombreCliente}
                onChange={(e) => {
                  setNombreCliente(e.target.value)
                  if (error) setError('')
                }}
                placeholder="Ej. Juan Pablo"
                required
                style={{
                  flex: '1 1 210px',
                  maxWidth: '260px',
                  padding: '0.4rem 0.65rem',
                  border: '1.5px solid #1f1a17',
                  borderRadius: '2px',
                  backgroundColor: 'var(--bg-surface)',
                  color: 'var(--text-primary)',
                  fontFamily: 'inherit',
                  fontSize: '0.98rem',
                }}
              />
            </div>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: '0.35rem 0.75rem',
              }}
            >
              <label
                htmlFor="sucursal-select"
                style={{
                  fontWeight: 700,
                  fontSize: '1.1rem',
                  color: 'var(--text-primary)',
                  minWidth: '185px',
                }}
              >
                Seleccionar sucursal:
              </label>
              <select
                id="sucursal-select"
                value={sucursal}
                onChange={(e) => {
                  setSucursal(e.target.value)
                  if (error) setError('')
                }}
                required
                style={{
                  flex: '1 1 210px',
                  maxWidth: '260px',
                  padding: '0.4rem 0.55rem',
                  border: '1.5px solid #1f1a17',
                  borderRadius: '2px',
                  backgroundColor: 'var(--bg-surface)',
                  color: 'var(--text-primary)',
                  fontFamily: 'inherit',
                  fontSize: '0.98rem',
                }}
              >
                <option value="">Selecciona una sucursal</option>
                {SUCURSALES_OPCIONES.map((opcion) => (
                  <option key={opcion} value={opcion}>
                    {opcion}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '0.75rem',
              flex: '0 1 280px',
              margin: '0 auto',
            }}
          >
            <p
              style={{
                fontSize: '1.18rem',
                color: 'var(--text-primary)',
              }}
            >
              <strong>Total del pedido:</strong> ${total.toFixed(2)}
            </p>

            <button
              type="submit"
              style={{
                padding: '0.55rem 2.25rem',
                borderRadius: '999px',
                border: '1.5px solid #1f1a17',
                backgroundColor: '#dca091',
                color: '#14110f',
                fontFamily: 'inherit',
                fontSize: '1.08rem',
                fontWeight: 700,
                cursor: 'pointer',
                boxShadow: 'var(--shadow-sm)',
              }}
            >
              Realizar pedido
            </button>
          </div>
        </div>

        {error && (
          <p
            role="alert"
            style={{
              marginTop: '1.25rem',
              backgroundColor: 'var(--accent-soft)',
              color: 'var(--accent-hover)',
              border: '1px solid var(--accent)',
              borderRadius: '10px',
              padding: '0.75rem 1rem',
              fontSize: '0.95rem',
              fontWeight: 600,
              textAlign: 'center',
            }}
          >
            {error}
          </p>
        )}
      </form>

      <hr
        style={{
          border: 'none',
          borderTop: '1.5px solid #1f1a17',
          margin: '1.5rem 0 2rem',
        }}
      />

      {confirmacion && (
        <div
          role="status"
          aria-live="polite"
          style={{
            backgroundColor: '#edf7ed',
            border: '1.5px solid #2e7d32',
            color: '#1b5e20',
            borderRadius: 'var(--radius-md)',
            padding: '1.15rem 1.5rem',
            marginBottom: '1.75rem',
            textAlign: 'center',
          }}
        >
          <strong style={{ display: 'block', fontSize: '1.08rem', marginBottom: '0.3rem' }}>
            ¡Pedido realizado con éxito!
          </strong>
          <p style={{ marginBottom: '0.35rem' }}>
            Gracias, <strong>{confirmacion.cliente}</strong>. Tu pedido de{' '}
            <strong>{confirmacion.totalPlatillos}</strong>{' '}
            {confirmacion.totalPlatillos === 1 ? 'platillo' : 'platillos'} por{' '}
            <strong>${confirmacion.total.toFixed(2)}</strong> quedó registrado para la sucursal{' '}
            <strong>{confirmacion.sucursal}</strong>.
          </p>
          <p style={{ fontSize: '0.92rem' }}>
            Resumen:{' '}
            {confirmacion.resumen
              .map((item) => `${item.cantidad}x ${item.nombre}`)
              .join(', ')}
            .
          </p>
        </div>
      )}

      {pedido.length === 0 ? (
        <div
          style={{
            textAlign: 'center',
            padding: '2rem 1rem',
            color: 'var(--text-secondary)',
          }}
        >
          <p style={{ marginBottom: '1rem', fontSize: '1.02rem' }}>
            No hay platillos en tu pedido todavía.
          </p>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => onNavigate?.('menu')}
          >
            Ir al menú
          </button>
        </div>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))',
            gap: '2rem 3rem',
          }}
        >
          {pedido.map((item) => {
            const maxOpciones = Math.max(10, item.cantidad)
            const opcionesCantidad = Array.from(
              { length: maxOpciones },
              (_, i) => i + 1
            )

            return (
              <article
                key={item.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                }}
              >
                <img
                  src={item.imagen}
                  alt={item.nombre}
                  style={{
                    width: '92px',
                    height: '72px',
                    objectFit: 'cover',
                    borderRadius: '10px',
                    border: '1px solid var(--border-color)',
                    flexShrink: 0,
                    backgroundColor: '#ece3d8',
                  }}
                />

                <div
                  style={{
                    flex: 1,
                    minWidth: 0,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.5rem',
                  }}
                >
                  <h2
                    style={{
                      fontSize: '1.12rem',
                      fontWeight: 500,
                      color: 'var(--text-primary)',
                      lineHeight: 1.25,
                    }}
                  >
                    {item.nombre}
                  </h2>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '1.1rem',
                      flexWrap: 'wrap',
                    }}
                  >
                    <select
                      aria-label={`Cantidad de ${item.nombre}`}
                      value={item.cantidad}
                      onChange={(e) =>
                        onCambiarCantidad?.(item.id, Number(e.target.value))
                      }
                      style={{
                        minWidth: '72px',
                        padding: '0.2rem 0.45rem',
                        border: '1.5px solid #1f1a17',
                        borderRadius: '2px',
                        backgroundColor: 'var(--bg-surface)',
                        color: 'var(--text-primary)',
                        fontFamily: 'inherit',
                        fontSize: '0.92rem',
                      }}
                    >
                      {opcionesCantidad.map((num) => (
                        <option key={num} value={num}>
                          {num}
                        </option>
                      ))}
                    </select>

                    <span
                      style={{
                        fontSize: '1.08rem',
                        fontWeight: 800,
                        color: 'var(--text-primary)',
                      }}
                    >
                      ${(item.precio * item.cantidad).toFixed(2)}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onEliminarPlatillo?.(item.id)}
                  aria-label={`Eliminar ${item.nombre} del pedido`}
                  title={`Eliminar ${item.nombre}`}
                  style={{
                    background: 'none',
                    border: 'none',
                    padding: '0.35rem',
                    cursor: 'pointer',
                    color: '#14110f',
                    display: 'grid',
                    placeItems: 'center',
                    flexShrink: 0,
                  }}
                >
                  <svg
                    width="34"
                    height="34"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M9 3v1H4v2h1v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V6h1V4h-5V3H9zm2 5h2v9h-2V8zm-4 0h2v9H7V8zm8 0h2v9h-2V8z" />
                  </svg>
                </button>
              </article>
            )
          })}
        </div>
      )}
    </section>
  )
}

export default Pedidos
