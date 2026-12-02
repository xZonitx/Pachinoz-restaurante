const PLATILLOS = [
  {
    id: 1,
    nombre: 'Dragon Roll',
    descripcion: 'Camarón tempura, queso crema y aguacate con salsa de anguila.',
    precio: '$175.00',
    imagen: '/images/platillo-1.jpg',
  },
  {
    id: 2,
    nombre: 'Tonkotsu Ramen',
    descripcion: 'Caldo cremoso de cerdo, chashu, huevo ajitama y cebollín.',
    precio: '$195.00',
    imagen: '/images/platillo-2.jpg',
  },
  {
    id: 3,
    nombre: 'California Tempura',
    descripcion: 'Surimi, aguacate y pepino capeado con aderezo chipotle.',
    precio: '$155.00',
    imagen: '/images/platillo-3.jpg',
  },
  {
    id: 4,
    nombre: 'Spicy Miso Ramen',
    descripcion: 'Base de miso rojo picante, carne sazonada y elote dulce.',
    precio: '$189.00',
    imagen: '/images/platillo-4.jpg',
  },
  {
    id: 5,
    nombre: 'Spicy Tuna Roll',
    descripcion: 'Atún fresco picado con mayo sriracha y ajonjolí tostado.',
    precio: '$168.00',
    imagen: '/images/platillo-5.jpg',
  },
  {
    id: 6,
    nombre: 'Shoyu Ramen Clásico',
    descripcion: 'Caldo ligero de soya artesanal, pollo sellado y bambú.',
    precio: '$178.00',
    imagen: '/images/platillo-6.jpg',
  },
]

function Menu() {
  return (
    <section className="menu-section" aria-labelledby="menu-title">
      <h1 id="menu-title" className="menu-title-pill">
        Menú
      </h1>

      <div className="menu-scroll-wrapper" role="region" aria-label="Platillos del menú">
        <div className="menu-grid">
          {PLATILLOS.map((platillo) => (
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
                  <span className="menu-item-price">{platillo.precio}</span>
                  <button
                    type="button"
                    className="menu-item-add"
                    aria-label={`Agregar ${platillo.nombre}`}
                    title={`Agregar ${platillo.nombre}`}
                  >
                    +
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Menu
