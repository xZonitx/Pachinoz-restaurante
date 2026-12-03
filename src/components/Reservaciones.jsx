import { useEffect, useState } from 'react'

const STORAGE_KEY = 'pachinoz_reservaciones'

const SUCURSALES_OPCIONES = [
  'Santa Teresa',
  'Zapotlanejo',
  'Guadalajara Centro',
]

const PERSONAS_OPCIONES = [1, 2, 3, 4, 5, 6, 7, 8, 10, 12]

function leerReservacionesGuardadas() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function Reservaciones() {
  const [nombre, setNombre] = useState('')
  const [personas, setPersonas] = useState('')
  const [fecha, setFecha] = useState('')
  const [hora, setHora] = useState('')
  const [sucursal, setSucursal] = useState('')
  const [notas, setNotas] = useState('')
  const [error, setError] = useState('')
  const [confirmacion, setConfirmacion] = useState('')
  const [reservaciones, setReservaciones] = useState(leerReservacionesGuardadas)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(reservaciones))
    } catch {
      // Ignorar si localStorage no está disponible
    }
  }, [reservaciones])

  const limpiarMensajes = () => {
    if (error) setError('')
    if (confirmacion) setConfirmacion('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const nombreLimpio = nombre.trim()
    if (!nombreLimpio) {
      setError('Por favor ingresa tu nombre.')
      setConfirmacion('')
      return
    }
    if (!personas) {
      setError('Por favor selecciona el número de personas.')
      setConfirmacion('')
      return
    }
    if (!fecha) {
      setError('Por favor selecciona la fecha de la reservación.')
      setConfirmacion('')
      return
    }
    if (!hora) {
      setError('Por favor selecciona la hora de la reservación.')
      setConfirmacion('')
      return
    }
    if (!SUCURSALES_OPCIONES.includes(sucursal)) {
      setError('Por favor selecciona una sucursal.')
      setConfirmacion('')
      return
    }

    const nuevaReservacion = {
      id: Date.now(),
      nombre: nombreLimpio,
      personas: Number(personas),
      fecha,
      hora,
      sucursal,
      notas: notas.trim(),
    }

    setReservaciones((prev) => [nuevaReservacion, ...prev])
    setError('')
    setConfirmacion(
      `¡Reservación confirmada para ${nuevaReservacion.nombre} (${nuevaReservacion.personas} ${
        nuevaReservacion.personas === 1 ? 'persona' : 'personas'
      }) en ${nuevaReservacion.sucursal} el ${nuevaReservacion.fecha} a las ${nuevaReservacion.hora}!`
    )

    setNombre('')
    setPersonas('')
    setFecha('')
    setHora('')
    setSucursal('')
    setNotas('')
  }

  const fieldCardStyle = {
    display: 'flex',
    alignItems: 'center',
    backgroundColor: 'var(--bg-surface)',
    border: '1px solid var(--border-color)',
    borderRadius: '18px',
    padding: '0.75rem 1.1rem',
    boxShadow: 'var(--shadow-sm)',
  }

  const iconSlotStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    paddingRight: '0.85rem',
    marginRight: '0.85rem',
    borderRight: '1.5px solid #c7beb5',
    color: '#9e9790',
    flexShrink: 0,
  }

  const inputBaseStyle = {
    width: '100%',
    border: 'none',
    backgroundColor: 'transparent',
    color: 'var(--text-primary)',
    fontFamily: 'inherit',
    fontSize: '1.02rem',
  }

  return (
    <section
      aria-labelledby="reservaciones-title"
      style={{
        width: '100%',
        maxWidth: '820px',
        margin: '0 auto',
        display: 'flex',
        flexDirection: 'column',
        gap: '1.75rem',
      }}
    >
      <div style={{ textAlign: 'center' }}>
        <h1
          id="reservaciones-title"
          className="section-title"
          style={{ marginBottom: '0.25rem' }}
        >
          Reservaciones
        </h1>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '1.1rem 1.75rem',
        }}
      >
        <div style={fieldCardStyle}>
          <span style={iconSlotStyle} aria-hidden="true">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 3a3.2 3.2 0 1 1-3.2 3.2A3.2 3.2 0 0 1 12 5zm0 14.2a7.4 7.4 0 0 1-5.8-2.85c.05-1.92 3.86-2.97 5.8-2.97s5.75 1.05 5.8 2.97A7.4 7.4 0 0 1 12 19.2z" />
            </svg>
          </span>
          <input
            id="reserva-nombre"
            type="text"
            aria-label="Nombre de usuario"
            placeholder="Nombre de usuario"
            value={nombre}
            onChange={(e) => {
              setNombre(e.target.value)
              limpiarMensajes()
            }}
            required
            style={inputBaseStyle}
          />
        </div>

        <div style={fieldCardStyle}>
          <span style={iconSlotStyle} aria-hidden="true">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
              <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5s-3 1.34-3 3 1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
            </svg>
          </span>
          <select
            id="reserva-personas"
            aria-label="Número de personas"
            value={personas}
            onChange={(e) => {
              setPersonas(e.target.value)
              limpiarMensajes()
            }}
            required
            style={inputBaseStyle}
          >
            <option value="">Número de personas</option>
            {PERSONAS_OPCIONES.map((num) => (
              <option key={num} value={num}>
                {num} {num === 1 ? 'persona' : 'personas'}
              </option>
            ))}
          </select>
        </div>

        <div style={fieldCardStyle}>
          <span style={iconSlotStyle} aria-hidden="true">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19 4h-1V2h-2v2H8V2H6v2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 16H5V9h14v11zM7 11h3v3H7zm4 0h3v3h-3zm4 0h2v3h-2z" />
            </svg>
          </span>
          <input
            id="reserva-fecha"
            type="date"
            aria-label="Fecha de reservación"
            value={fecha}
            onChange={(e) => {
              setFecha(e.target.value)
              limpiarMensajes()
            }}
            required
            style={inputBaseStyle}
          />
        </div>

        <div style={fieldCardStyle}>
          <span style={iconSlotStyle} aria-hidden="true">
            <svg
              width="26"
              height="26"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="9" />
              <polyline points="12 7 12 12 15.5 14" />
            </svg>
          </span>
          <input
            id="reserva-hora"
            type="time"
            aria-label="Hora de reservación"
            value={hora}
            onChange={(e) => {
              setHora(e.target.value)
              limpiarMensajes()
            }}
            required
            style={inputBaseStyle}
          />
        </div>

        <div style={{ ...fieldCardStyle, gridColumn: '1 / -1' }}>
          <span style={iconSlotStyle} aria-hidden="true">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 14.5 9 2.5 2.5 0 0 1 12 11.5z" />
            </svg>
          </span>
          <select
            id="reserva-sucursal"
            aria-label="Sucursal"
            value={sucursal}
            onChange={(e) => {
              setSucursal(e.target.value)
              limpiarMensajes()
            }}
            required
            style={inputBaseStyle}
          >
            <option value="">Selecciona una sucursal</option>
            {SUCURSALES_OPCIONES.map((opcion) => (
              <option key={opcion} value={opcion}>
                Sucursal - {opcion}
              </option>
            ))}
          </select>
        </div>

        <div
          style={{
            ...fieldCardStyle,
            gridColumn: '1 / -1',
            alignItems: 'flex-start',
            padding: '0.9rem 1.1rem',
          }}
        >
          <span
            style={{
              ...iconSlotStyle,
              borderRight: 'none',
              paddingRight: '0.35rem',
              marginRight: '0.65rem',
              paddingTop: '0.15rem',
            }}
            aria-hidden="true"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" />
            </svg>
          </span>
          <textarea
            id="reserva-notas"
            rows={3}
            aria-label="Notas adicionales"
            placeholder="Notas adicionales (ej. preferencia de mesa, ocasión especial)"
            value={notas}
            onChange={(e) => {
              setNotas(e.target.value)
              limpiarMensajes()
            }}
            style={{
              ...inputBaseStyle,
              resize: 'vertical',
              lineHeight: 1.45,
            }}
          />
        </div>

        {error && (
          <p
            role="alert"
            style={{
              gridColumn: '1 / -1',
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

        {confirmacion && (
          <p
            role="status"
            aria-live="polite"
            style={{
              gridColumn: '1 / -1',
              backgroundColor: '#edf7ed',
              color: '#1b5e20',
              border: '1px solid #81c784',
              borderRadius: '10px',
              padding: '0.85rem 1rem',
              fontSize: '0.95rem',
              fontWeight: 600,
              textAlign: 'center',
            }}
          >
            {confirmacion}
          </p>
        )}

        <div
          style={{
            gridColumn: '1 / -1',
            display: 'flex',
            justifyContent: 'center',
            marginTop: '0.25rem',
          }}
        >
          <button type="submit" className="btn btn-primary">
            Confirmar reservación
          </button>
        </div>
      </form>

      {reservaciones.length > 0 && (
        <div
          aria-labelledby="reservaciones-guardadas-title"
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            marginTop: '0.5rem',
          }}
        >
          <h2
            id="reservaciones-guardadas-title"
            style={{
              fontSize: '1.25rem',
              fontWeight: 700,
              color: 'var(--text-primary)',
              textAlign: 'center',
            }}
          >
            Reservaciones guardadas ({reservaciones.length})
          </h2>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '1rem',
            }}
          >
            {reservaciones.map((reserva) => (
              <article
                key={reserva.id}
                className="section-card"
                style={{
                  padding: '1.35rem 1.4rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.65rem',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.5rem',
                  }}
                >
                  <span className="section-badge" style={{ marginBottom: 0 }}>
                    {reserva.sucursal}
                  </span>
                  <span
                    style={{
                      fontSize: '0.88rem',
                      fontWeight: 700,
                      color: 'var(--text-secondary)',
                    }}
                  >
                    {reserva.personas}{' '}
                    {reserva.personas === 1 ? 'persona' : 'personas'}
                  </span>
                </div>

                <div>
                  <span className="detail-label">Nombre</span>
                  <p className="detail-value" style={{ fontWeight: 700 }}>
                    {reserva.nombre}
                  </p>
                </div>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '0.75rem',
                  }}
                >
                  <div>
                    <span className="detail-label">Fecha</span>
                    <p className="detail-value">{reserva.fecha}</p>
                  </div>
                  <div>
                    <span className="detail-label">Hora</span>
                    <p className="detail-value">{reserva.hora}</p>
                  </div>
                </div>

                <div>
                  <span className="detail-label">Notas adicionales</span>
                  <p className="detail-value">
                    {reserva.notas || 'Sin notas adicionales'}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}

export default Reservaciones
