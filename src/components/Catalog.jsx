import { OCASIONES, PRODUCTOS, dinero } from '../data.js'

export default function Catalog({ ocasion, setOcasion, abrir }) {
  const lista =
    ocasion === 'todas' ? PRODUCTOS : PRODUCTOS.filter((p) => p.ocasiones.includes(ocasion))

  return (
    <section className="catalog" id="catalogo">
      <div className="section-head">
        <h2>Catálogo</h2>
        <p>Toca un arreglo para elegir tamaño, agregar extras y escribir tu dedicatoria.</p>
      </div>

      <div className="chips" role="tablist" aria-label="Filtrar por ocasión">
        {OCASIONES.map((o) => (
          <button
            key={o.id}
            role="tab"
            aria-selected={ocasion === o.id}
            className={`chip ${ocasion === o.id ? 'on' : ''}`}
            onClick={() => setOcasion(o.id)}
          >
            {o.nombre}
          </button>
        ))}
      </div>

      <ul className="grid">
        {lista.map((p) => (
          <li key={p.id}>
            <button className="product" onClick={() => abrir(p)}>
              <span className="product-img">
                <img src={p.img} alt="" loading="lazy" />
                {p.favorito && <span className="ribbon">Más pedido</span>}
              </span>
              <span className="product-info">
                <span className="product-name">{p.nombre}</span>
                <span className="product-price">desde {dinero(p.precio)}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
