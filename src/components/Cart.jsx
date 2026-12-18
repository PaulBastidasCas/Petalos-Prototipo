import Icon from './Icon.jsx'
import { useModal } from './ProductSheet.jsx'
import { dinero } from '../data.js'

export default function Cart({ carrito, setCarrito, cerrar, continuar, seguirComprando }) {
  useModal(cerrar)
  const subtotal = carrito.reduce((s, i) => s + i.unitario * i.cantidad, 0)
  const quitar = (key) => setCarrito((c) => c.filter((i) => i.key !== key))

  return (
    <div className="overlay" onClick={cerrar}>
      <aside
        className="drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="drawer-head">
          <h2 id="cart-title">Tu pedido</h2>
          <button className="icon-btn" onClick={cerrar} aria-label="Cerrar">
            <Icon name="close" />
          </button>
        </div>

        {carrito.length === 0 ? (
          <div className="empty">
            <Icon name="gift" size={36} />
            <p>Aún no has elegido un arreglo.</p>
            <button className="btn primary" onClick={seguirComprando}>
              Ver catálogo
            </button>
          </div>
        ) : (
          <>
            <ul className="cart-list">
              {carrito.map((i) => (
                <li key={i.key}>
                  <img src={i.img} alt="" />
                  <div className="grow">
                    <p className="cart-name">
                      {i.cantidad > 1 && `${i.cantidad} × `}
                      {i.nombre}
                    </p>
                    <p className="muted small">
                      {i.tamano}
                      {i.extras.length > 0 && `, con ${i.extras.join(', ').toLowerCase()}`}
                    </p>
                    {i.dedicatoria && <p className="cart-note">“{i.dedicatoria}”</p>}
                  </div>
                  <div className="cart-side">
                    <strong>{dinero(i.unitario * i.cantidad)}</strong>
                    <button className="link-btn" onClick={() => quitar(i.key)}>
                      Quitar
                    </button>
                  </div>
                </li>
              ))}
            </ul>
            <div className="drawer-foot">
              <div className="row-between total-row">
                <span>Subtotal</span>
                <strong>{dinero(subtotal)}</strong>
              </div>
              <p className="muted small">El costo de entrega se calcula en el siguiente paso.</p>
              <button className="btn primary block" onClick={continuar}>
                Continuar con el pedido
              </button>
              <button className="btn ghost block" onClick={seguirComprando}>
                Agregar otro arreglo
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}
