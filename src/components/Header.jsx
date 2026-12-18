import Icon from './Icon.jsx'
import { LOGO } from '../data.js'

export default function Header({ vista, setVista, cantidad, abrirCarrito, irACatalogo }) {
  const esNegocio = vista === 'negocio'
  return (
    <>
      <div className="demo-strip">
        <p>Prototipo de demostración. Los precios son referenciales.</p>
        <div className="switch" role="group" aria-label="Cambiar de vista">
          <button
            className={!esNegocio ? 'on' : ''}
            onClick={() => setVista('tienda')}
            aria-pressed={!esNegocio}
          >
            Vista cliente
          </button>
          <button
            className={esNegocio ? 'on' : ''}
            onClick={() => setVista('negocio')}
            aria-pressed={esNegocio}
          >
            Vista del negocio
          </button>
        </div>
      </div>

      <header className="header">
        <button className="brand" onClick={() => setVista('tienda')} aria-label="Ir al inicio">
          <img src={LOGO} alt="" width="44" height="44" />
          <span>
            <strong>Pétalos</strong>
            <small>Floristería</small>
          </span>
        </button>

        {!esNegocio && (
          <nav className="nav" aria-label="Principal">
            <button onClick={irACatalogo} className={vista === 'tienda' ? 'active' : ''}>
              Catálogo
            </button>
            <button onClick={() => setVista('club')} className={vista === 'club' ? 'active' : ''}>
              Club Pétalos
            </button>
          </nav>
        )}

        {!esNegocio && (
          <button className="cart-btn" onClick={abrirCarrito} aria-label={`Ver pedido, ${cantidad} productos`}>
            <Icon name="bag" size={22} />
            {cantidad > 0 && <span className="badge">{cantidad}</span>}
          </button>
        )}
      </header>
    </>
  )
}
