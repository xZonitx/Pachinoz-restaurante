import { useState } from 'react'
import Navbar from './components/Navbar'
import Inicio from './components/Inicio'
import Menu from './components/Menu'
import Pedidos from './components/Pedidos'
import Reservaciones from './components/Reservaciones'
import Sucursales from './components/Sucursales'
import Contacto from './components/Contacto'
import Footer from './components/Footer'

const SECTIONS = {
  inicio: Inicio,
  menu: Menu,
  pedidos: Pedidos,
  reservaciones: Reservaciones,
  sucursales: Sucursales,
  contacto: Contacto,
}

function App() {
  const [activeSection, setActiveSection] = useState('inicio')
  const [pedido, setPedido] = useState([])

  const handleAgregarPlatillo = (platillo) => {
    setPedido((prevPedido) => {
      const existente = prevPedido.find((item) => item.id === platillo.id)
      if (existente) {
        return prevPedido.map((item) =>
          item.id === platillo.id
            ? { ...item, cantidad: item.cantidad + 1 }
            : item
        )
      }
      return [...prevPedido, { ...platillo, cantidad: 1 }]
    })
  }

  const handleCambiarCantidad = (id, nuevaCantidad) => {
    setPedido((prevPedido) => {
      if (nuevaCantidad <= 0) {
        return prevPedido.filter((item) => item.id !== id)
      }
      return prevPedido.map((item) =>
        item.id === id ? { ...item, cantidad: nuevaCantidad } : item
      )
    })
  }

  const handleEliminarPlatillo = (id) => {
    setPedido((prevPedido) => prevPedido.filter((item) => item.id !== id))
  }

  const handleLimpiarPedido = () => {
    setPedido([])
  }

  const ActiveComponent = SECTIONS[activeSection] || Inicio

  return (
    <div className="app-layout">
      <Navbar activeSection={activeSection} onNavigate={setActiveSection} />

      <main className={activeSection === 'inicio' ? 'main-content main-content--full' : 'main-content'}>
        <ActiveComponent
          onNavigate={setActiveSection}
          pedido={pedido}
          onAgregarPlatillo={handleAgregarPlatillo}
          onCambiarCantidad={handleCambiarCantidad}
          onEliminarPlatillo={handleEliminarPlatillo}
          onLimpiarPedido={handleLimpiarPedido}
        />
      </main>

      <Footer />
    </div>
  )
}

export default App
