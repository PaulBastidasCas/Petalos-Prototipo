import { useState } from 'react'
import Icon from './Icon.jsx'
import { useModal } from './ProductSheet.jsx'
import {
  ENTREGAS,
  FRANJAS,
  NEGOCIO,
  PAGOS,
  PUNTOS_CANJE,
  VALOR_CANJE,
  dinero,
  formatoFecha,
} from '../data.js'

const PASOS = ['Entrega', 'Tus datos y pago', 'Revisar']
const hoy = () => new Date().toISOString().slice(0, 10)

export default function Checkout({ carrito, club, numero, cerrar, confirmar, verClub }) {
  useModal(cerrar)
  const [paso, setPaso] = useState(0)
  const [errores, setErrores] = useState({})
  const [hecho, setHecho] = useState(null)
  const [f, setF] = useState({
    entrega: 'otavalo',
    fecha: hoy(),
    franja: 'tarde',
    destinatario: '',
    telDestinatario: '',
    direccion: '',
    referencia: '',
    sorpresa: true,
    cliente: club.nombre || '',
    telefono: '',
    pago: 'adelanto',
    canjear: false,
  })
  const set = (k) => (e) =>
    setF((s) => ({ ...s, [k]: e?.target ? (e.target.type === 'checkbox' ? e.target.checked : e.target.value) : e }))

  const entrega = ENTREGAS.find((e) => e.id === f.entrega)
  const franja = FRANJAS.find((x) => x.id === f.franja)
  const pago = PAGOS.find((p) => p.id === f.pago)
  const subtotal = carrito.reduce((s, i) => s + i.unitario * i.cantidad, 0)
  const puedeCanjear = club.puntos >= PUNTOS_CANJE
  const descuento = f.canjear && puedeCanjear ? VALOR_CANJE : 0
  const total = subtotal + entrega.precio - descuento
  const aPagarAhora = f.pago === 'adelanto' ? total / 2 : f.pago === 'completo' ? total : 0
  const puntosGanados = Math.floor(total) + (f.pago === 'completo' ? 20 : 0)
  const conDireccion = f.entrega !== 'tienda'
  const efectivoNoDisponible = f.pago === 'efectivo' && ['parroquias', 'nacional'].includes(f.entrega)

  const validar = () => {
    const e = {}
    if (paso === 0) {
      if (!f.fecha) e.fecha = 'Elige la fecha de entrega.'
      if (conDireccion && !f.destinatario.trim()) e.destinatario = 'Escribe quién recibe el pedido.'
      if (conDireccion && !f.direccion.trim()) e.direccion = 'Necesitamos la dirección para llegar.'
    }
    if (paso === 1) {
      if (!f.cliente.trim()) e.cliente = 'Escribe tu nombre.'
      if (f.telefono.replace(/\D/g, '').length < 9) e.telefono = 'Escribe un número de WhatsApp de 10 dígitos.'
      if (efectivoNoDisponible) e.pago = 'El pago en efectivo es solo para Otavalo o retiro en tienda.'
    }
    setErrores(e)
    if (Object.keys(e).length) {
      requestAnimationFrame(() => {
        const el = document.querySelector('.co-body .has-error input, .co-body .error')
        el?.scrollIntoView({ block: 'center', behavior: 'smooth' })
        if (el?.tagName === 'INPUT') el.focus({ preventScroll: true })
      })
    }
    return Object.keys(e).length === 0
  }

  const siguiente = () => validar() && setPaso((p) => p + 1)

  const onConfirmar = () => {
    const pedido = {
      numero,
      cliente: f.cliente.trim(),
      telefono: f.telefono,
      items: carrito.map((i) => ({ nombre: i.nombre, tamano: i.tamano, cantidad: i.cantidad, extras: i.extras })),
      dedicatoria: carrito.map((i) => i.dedicatoria).filter(Boolean).join(' / '),
      firma: carrito.map((i) => i.firma).filter(Boolean).join(' / '),
      entrega: entrega.nombre,
      direccion: conDireccion ? `${f.direccion}${f.referencia ? ` (${f.referencia})` : ''}` : 'Retira en tienda',
      destinatario: f.destinatario,
      fecha: f.fecha,
      franja: franja.nombre,
      total,
      pago: pago.nombre,
      estado: 'nuevo',
    }
    confirmar(pedido, puntosGanados, descuento ? PUNTOS_CANJE : 0)
    // Guardamos los montos del momento: el carrito se vacía al confirmar.
    setHecho({ ...pedido, aPagarAhora, puntosGanados, conDireccion })
  }

  if (hecho) {
    const { aPagarAhora, puntosGanados, conDireccion } = hecho
    const lineas = [
      `Hola Pétalos, acabo de hacer el pedido ${hecho.numero} desde la web.`,
      '',
      ...hecho.items.map((i) => `• ${i.cantidad} × ${i.nombre} (${i.tamano})`),
      hecho.dedicatoria && `Dedicatoria: “${hecho.dedicatoria}”`,
      `Entrega: ${hecho.entrega}, ${formatoFecha(hecho.fecha + 'T12:00')} en la ${hecho.franja.toLowerCase()}`,
      conDireccion && `Dirección: ${hecho.direccion}`,
      `Total: ${dinero(hecho.total)}. Pago: ${hecho.pago}.`,
      aPagarAhora > 0 && `Adjunto el comprobante de ${dinero(aPagarAhora)}.`,
    ].filter(Boolean)
    const wa = `https://wa.me/${NEGOCIO.whatsapp}?text=${encodeURIComponent(lineas.join('\n'))}`
    return (
      <div className="overlay">
        <div className="sheet checkout done" role="dialog" aria-modal="true" aria-labelledby="ok-title">
          <div className="done-mark">
            <Icon name="check" size={30} />
          </div>
          <h2 id="ok-title">Pedido {hecho.numero} recibido</h2>
          <p className="muted">
            {aPagarAhora > 0
              ? `Para confirmarlo, envía el comprobante de ${dinero(aPagarAhora)} por WhatsApp. Te avisaremos cuando el arreglo salga en camino.`
              : 'Te escribiremos por WhatsApp para confirmar la hora exacta.'}
          </p>
          {aPagarAhora > 0 && (
            <dl className="bank">
              <div><dt>Banco</dt><dd>Datos de la tienda</dd></div>
              <div><dt>Cuenta</dt><dd>Se configura al publicar</dd></div>
              <div><dt>A nombre de</dt><dd>Pétalos Floristería</dd></div>
            </dl>
          )}
          <a className="btn whatsapp block" href={wa} target="_blank" rel="noreferrer">
            <Icon name="whatsapp" size={18} /> Enviar pedido por WhatsApp
          </a>
          <div className="points-earned">
            <strong>+{puntosGanados} puntos</strong> en tu Club Pétalos
            <button className="link-btn" onClick={verClub}>Ver mis puntos</button>
          </div>
          <button className="btn ghost block" onClick={cerrar}>
            Volver a la tienda
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="overlay" onClick={cerrar}>
      <div
        className="sheet checkout"
        role="dialog"
        aria-modal="true"
        aria-labelledby="co-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="drawer-head">
          {paso > 0 ? (
            <button className="icon-btn" onClick={() => setPaso((p) => p - 1)} aria-label="Paso anterior">
              <Icon name="back" />
            </button>
          ) : (
            <span />
          )}
          <h2 id="co-title">{PASOS[paso]}</h2>
          <button className="icon-btn" onClick={cerrar} aria-label="Cerrar">
            <Icon name="close" />
          </button>
        </div>

        <ol className="progress" aria-label="Pasos del pedido">
          {PASOS.map((p, i) => (
            <li key={p} className={i < paso ? 'past' : i === paso ? 'now' : ''} aria-current={i === paso ? 'step' : undefined}>
              <span>{i + 1}</span>
              {p}
            </li>
          ))}
        </ol>

        <div className="co-body">
          {paso === 0 && (
            <>
              <fieldset>
                <legend>¿Cómo lo entregamos?</legend>
                <div className="options">
                  {ENTREGAS.map((e) => (
                    <label key={e.id} className={`option ${f.entrega === e.id ? 'on' : ''}`}>
                      <input type="radio" name="entrega" checked={f.entrega === e.id} onChange={() => set('entrega')(e.id)} />
                      <span className="grow">
                        <strong>{e.nombre}</strong>
                        <small>{e.detalle}</small>
                      </span>
                      <span>{e.precio ? dinero(e.precio) : 'Gratis'}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <fieldset>
                <legend>¿Cuándo?</legend>
                <div className="two">
                  <Field label="Fecha" error={errores.fecha}>
                    <input type="date" min={hoy()} value={f.fecha} onChange={set('fecha')} />
                  </Field>
                  <Field label="Horario">
                    <select value={f.franja} onChange={set('franja')}>
                      {FRANJAS.map((x) => (
                        <option key={x.id} value={x.id}>{x.nombre}, {x.horas}</option>
                      ))}
                    </select>
                  </Field>
                </div>
              </fieldset>

              {conDireccion && (
                <fieldset>
                  <legend>¿Quién lo recibe?</legend>
                  <div className="two">
                    <Field label="Nombre" error={errores.destinatario}>
                      <input value={f.destinatario} onChange={set('destinatario')} placeholder="Ej.: Rosa Maldonado" />
                    </Field>
                    <Field label="Teléfono (opcional)">
                      <input inputMode="tel" value={f.telDestinatario} onChange={set('telDestinatario')} placeholder="09…" />
                    </Field>
                  </div>
                  <Field label="Dirección" error={errores.direccion}>
                    <input value={f.direccion} onChange={set('direccion')} placeholder="Calle principal y secundaria" />
                  </Field>
                  <Field label="Referencia (opcional)">
                    <input value={f.referencia} onChange={set('referencia')} placeholder="Ej.: frente al parque, puerta café" />
                  </Field>
                  <label className="check plain">
                    <input type="checkbox" checked={f.sorpresa} onChange={set('sorpresa')} />
                    <span className="box"><Icon name="check" size={14} /></span>
                    <span>Es sorpresa: no llamar a quien recibe antes de llegar</span>
                  </label>
                </fieldset>
              )}
            </>
          )}

          {paso === 1 && (
            <>
              <fieldset>
                <legend>Tus datos</legend>
                <div className="two">
                  <Field label="Tu nombre" error={errores.cliente}>
                    <input value={f.cliente} onChange={set('cliente')} autoComplete="name" />
                  </Field>
                  <Field label="Tu WhatsApp" error={errores.telefono}>
                    <input inputMode="tel" value={f.telefono} onChange={set('telefono')} placeholder="099 000 0000" autoComplete="tel" />
                  </Field>
                </div>
              </fieldset>
              <fieldset>
                <legend>Forma de pago</legend>
                <div className="options">
                  {PAGOS.map((p) => (
                    <label key={p.id} className={`option ${f.pago === p.id ? 'on' : ''}`}>
                      <input type="radio" name="pago" checked={f.pago === p.id} onChange={() => set('pago')(p.id)} />
                      <span className="grow">
                        <strong>{p.nombre}</strong>
                        <small>{p.detalle}</small>
                      </span>
                    </label>
                  ))}
                </div>
                {errores.pago && <p className="error">{errores.pago}</p>}
              </fieldset>
              <fieldset>
                <legend>Club Pétalos</legend>
                <label className={`check option ${!puedeCanjear ? 'disabled' : ''}`}>
                  <input type="checkbox" disabled={!puedeCanjear} checked={f.canjear} onChange={set('canjear')} />
                  <span className="box"><Icon name="check" size={14} /></span>
                  <span className="grow">
                    <strong>Usar {PUNTOS_CANJE} puntos: −{dinero(VALOR_CANJE)}</strong>
                    <small>Tienes {club.puntos} puntos</small>
                  </span>
                </label>
              </fieldset>
            </>
          )}

          {paso === 2 && (
            <div className="review">
              <ul className="cart-list compact">
                {carrito.map((i) => (
                  <li key={i.key}>
                    <img src={i.img} alt="" />
                    <div className="grow">
                      <p className="cart-name">{i.cantidad} × {i.nombre}</p>
                      <p className="muted small">{i.tamano}{i.extras.length > 0 && `, con ${i.extras.join(', ').toLowerCase()}`}</p>
                      {i.dedicatoria && <p className="cart-note">“{i.dedicatoria}”{i.firma && ` — ${i.firma}`}</p>}
                    </div>
                    <strong>{dinero(i.unitario * i.cantidad)}</strong>
                  </li>
                ))}
              </ul>
              <dl className="summary">
                <div><dt>Entrega</dt><dd>{entrega.nombre}, {formatoFecha(f.fecha + 'T12:00', { weekday: 'long', day: 'numeric', month: 'long' })}, {franja.horas}</dd></div>
                {conDireccion && <div><dt>Para</dt><dd>{f.destinatario}, {f.direccion}</dd></div>}
                <div><dt>Pago</dt><dd>{pago.nombre}</dd></div>
              </dl>
            </div>
          )}
        </div>

        <div className="sheet-foot column">
          <div className="totals">
            <div className="row-between"><span>Arreglos</span><span>{dinero(subtotal)}</span></div>
            <div className="row-between"><span>Entrega</span><span>{entrega.precio ? dinero(entrega.precio) : 'Gratis'}</span></div>
            {descuento > 0 && <div className="row-between accent"><span>Puntos del Club</span><span>−{dinero(descuento)}</span></div>}
            <div className="row-between total-row"><span>Total</span><strong>{dinero(total)}</strong></div>
            {f.pago === 'adelanto' && paso > 0 && (
              <div className="row-between muted small"><span>Adelanto para confirmar</span><span>{dinero(aPagarAhora)}</span></div>
            )}
          </div>
          {paso < 2 ? (
            <button className="btn primary block" onClick={siguiente}>Continuar</button>
          ) : (
            <button className="btn primary block" onClick={onConfirmar}>Confirmar pedido</button>
          )}
        </div>
      </div>
    </div>
  )
}

function Field({ label, error, children }) {
  return (
    <label className={`field ${error ? 'has-error' : ''}`}>
      <span>{label}</span>
      {children}
      {error && <small className="error">{error}</small>}
    </label>
  )
}
