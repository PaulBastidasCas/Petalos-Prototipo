import { useState } from 'react'
import Icon from './Icon.jsx'
import { proximaOcurrencia } from './Club.jsx'
import { ESTADOS, diasHasta, dinero, fechasEspeciales, formatoFecha } from '../data.js'

const MENSAJES = {
  nuevo: (p) => `Hola ${p.cliente}, recibimos tu pedido ${p.numero}. En cuanto llegue tu comprobante lo empezamos a preparar.`,
  preparacion: (p) => `Hola ${p.cliente}, tu pedido ${p.numero} ya se está preparando.`,
  camino: (p) => `Hola ${p.cliente}, tu pedido ${p.numero} ya salió en camino.`,
  entregado: (p) => `Hola ${p.cliente}, tu pedido ${p.numero} fue entregado. ¡Gracias por elegir Pétalos!`,
}

const waNumero = (tel) => {
  const d = tel.replace(/\D/g, '')
  return d.startsWith('0') ? `593${d.slice(1)}` : d
}

export default function Business({ pedidos, setPedidos, club }) {
  const [filtro, setFiltro] = useState('activos')

  const cuenta = (id) => pedidos.filter((p) => p.estado === id).length
  const ventas = pedidos.reduce((s, p) => s + p.total, 0)
  const lista = pedidos.filter((p) =>
    filtro === 'activos' ? p.estado !== 'entregado' : filtro === 'todos' ? true : p.estado === filtro
  )

  const cambiarEstado = (numero, estado) =>
    setPedidos((ps) => ps.map((p) => (p.numero === numero ? { ...p, estado } : p)))

  const recordatorios = club.fechas
    .map((f) => ({ ...f, prox: proximaOcurrencia(f.fecha) }))
    .sort((a, b) => a.prox - b.prox)
  const temporada = fechasEspeciales().filter((f) => f.fecha)

  return (
    <div className="business">
      <div className="biz-head">
        <div>
          <h1>Pedidos</h1>
          <p className="muted">
            {formatoFecha(new Date(), { weekday: 'long', day: 'numeric', month: 'long' })}. Así le
            llegan a la tienda los pedidos hechos desde la web.
          </p>
        </div>
      </div>

      <dl className="stats">
        <div><dt>Nuevos</dt><dd>{cuenta('nuevo')}</dd></div>
        <div><dt>En preparación</dt><dd>{cuenta('preparacion')}</dd></div>
        <div><dt>En camino</dt><dd>{cuenta('camino')}</dd></div>
        <div><dt>Ventas registradas</dt><dd>{dinero(ventas)}</dd></div>
      </dl>

      <div className="biz-layout">
        <section>
          <div className="chips" role="tablist" aria-label="Filtrar pedidos">
            {[
              { id: 'activos', nombre: 'Por entregar' },
              ...ESTADOS,
              { id: 'todos', nombre: 'Todos' },
            ].map((e) => (
              <button
                key={e.id}
                role="tab"
                aria-selected={filtro === e.id}
                className={`chip ${filtro === e.id ? 'on' : ''}`}
                onClick={() => setFiltro(e.id)}
              >
                {e.nombre}
              </button>
            ))}
          </div>

          {lista.length === 0 && (
            <div className="empty soft">
              <Icon name="store" size={30} />
              <p>No hay pedidos en esta lista. Haz un pedido de prueba desde la vista cliente.</p>
            </div>
          )}

          <ul className="orders">
            {lista.map((p) => {
              const idx = ESTADOS.findIndex((e) => e.id === p.estado)
              const sig = ESTADOS[idx + 1]
              return (
                <li key={p.numero} className={`order est-${p.estado}`}>
                  <div className="order-top">
                    <div>
                      <span className="order-num">{p.numero}</span>
                      <h3>{p.cliente}</h3>
                      <p className="muted small">{p.telefono}</p>
                    </div>
                    <div className="order-total">
                      <strong>{dinero(p.total)}</strong>
                      <span className="muted small">{p.pago}</span>
                    </div>
                  </div>

                  <ul className="order-items">
                    {p.items.map((i, k) => (
                      <li key={k}>
                        {i.cantidad} × {i.nombre} <span className="muted">({i.tamano})</span>
                      </li>
                    ))}
                  </ul>

                  <div className="order-grid">
                    <div>
                      <span className="k">Entrega</span>
                      <p>
                        {formatoFecha(p.fecha + 'T12:00', { weekday: 'short', day: 'numeric', month: 'short' })},{' '}
                        {p.franja.toLowerCase()}
                      </p>
                      <p className="muted small">{p.entrega}. {p.direccion}</p>
                    </div>
                    {p.dedicatoria && (
                      <div>
                        <span className="k">Tarjeta</span>
                        <p className="hand">“{p.dedicatoria}”</p>
                        {p.firma && <p className="muted small">Firma: {p.firma}</p>}
                      </div>
                    )}
                  </div>

                  <div className="order-foot">
                    <ol className="status" aria-label="Estado del pedido">
                      {ESTADOS.map((e, i) => (
                        <li key={e.id} className={i <= idx ? 'is-done' : ''}>
                          <button onClick={() => cambiarEstado(p.numero, e.id)} aria-pressed={i === idx}>
                            {e.nombre}
                          </button>
                        </li>
                      ))}
                    </ol>
                    <div className="order-actions">
                      <a
                        className="btn ghost sm"
                        href={`https://wa.me/${waNumero(p.telefono)}?text=${encodeURIComponent(MENSAJES[p.estado](p))}`}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <Icon name="whatsapp" size={16} /> Avisar al cliente
                      </a>
                      {sig && (
                        <button className="btn primary sm" onClick={() => cambiarEstado(p.numero, sig.id)}>
                          Marcar {sig.nombre.toLowerCase()}
                        </button>
                      )}
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>
        </section>

        <aside className="biz-side">
          <h2>Recordatorios del Club</h2>
          <p className="muted small">Fechas que tus clientes registraron. Escríbeles unos días antes.</p>
          {recordatorios.length === 0 ? (
            <p className="muted small side-empty">
              Aún no hay fechas. Registra una en Club Pétalos desde la vista cliente para verla aquí.
            </p>
          ) : (
            <ul className="side-list">
              {recordatorios.map((r) => (
                <li key={r.id}>
                  <strong>{r.motivo} de {r.persona}</strong>
                  <span className="muted small">
                    {formatoFecha(r.prox)}, en {diasHasta(r.prox)} días
                  </span>
                </li>
              ))}
            </ul>
          )}

          <h2>Temporadas</h2>
          <ul className="side-list">
            {temporada.map((t) => (
              <li key={t.id}>
                <strong>{t.nombre}</strong>
                <span className="muted small">
                  {formatoFecha(t.fecha)}, en {diasHasta(t.fecha)} días
                </span>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </div>
  )
}
