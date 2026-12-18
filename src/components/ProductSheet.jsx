import { useEffect, useState } from 'react'
import Icon from './Icon.jsx'
import { EXTRAS, TAMANOS, dinero } from '../data.js'

export function useModal(cerrar) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && cerrar()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [cerrar])
}

export default function ProductSheet({ producto, dedicatoriaInicial, cerrar, agregar }) {
  useModal(cerrar)
  const [tamano, setTamano] = useState(TAMANOS[0])
  const [extras, setExtras] = useState([])
  const [cantidad, setCantidad] = useState(1)
  const [dedicatoria, setDedicatoria] = useState(dedicatoriaInicial)
  const [firma, setFirma] = useState('')
  const [sinTarjeta, setSinTarjeta] = useState(false)

  const unitario =
    producto.precio +
    tamano.extra +
    extras.reduce((s, id) => s + EXTRAS.find((e) => e.id === id).precio, 0)

  const toggleExtra = (id) =>
    setExtras((x) => (x.includes(id) ? x.filter((i) => i !== id) : [...x, id]))

  const onAgregar = () =>
    agregar({
      id: producto.id,
      nombre: producto.nombre,
      img: producto.img,
      tamano: tamano.nombre,
      extras: extras.map((id) => EXTRAS.find((e) => e.id === id).nombre),
      dedicatoria: sinTarjeta ? '' : dedicatoria.trim(),
      firma: sinTarjeta ? '' : firma.trim(),
      unitario,
      cantidad,
    })

  return (
    <div className="overlay" onClick={cerrar}>
      <div
        className="sheet product-sheet"
        role="dialog"
        aria-modal="true"
        aria-labelledby="ps-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="icon-btn close" onClick={cerrar} aria-label="Cerrar">
          <Icon name="close" />
        </button>

        <div className="ps-media">
          <img src={producto.img} alt={producto.nombre} />
        </div>

        <div className="ps-body">
          <h2 id="ps-title">{producto.nombre}</h2>
          <p className="muted">{producto.descripcion}</p>

          <fieldset>
            <legend>Tamaño</legend>
            <div className="seg">
              {TAMANOS.map((t) => (
                <label key={t.id} className={tamano.id === t.id ? 'on' : ''}>
                  <input
                    type="radio"
                    name="tamano"
                    checked={tamano.id === t.id}
                    onChange={() => setTamano(t)}
                  />
                  <span>{t.nombre}</span>
                  <small>{dinero(producto.precio + t.extra)}</small>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend>Agrega un detalle</legend>
            <div className="extras">
              {EXTRAS.map((e) => (
                <label key={e.id} className={`check ${extras.includes(e.id) ? 'on' : ''}`}>
                  <input
                    type="checkbox"
                    checked={extras.includes(e.id)}
                    onChange={() => toggleExtra(e.id)}
                  />
                  <span className="box">
                    <Icon name="check" size={14} />
                  </span>
                  <span className="grow">{e.nombre}</span>
                  <span className="muted">+{dinero(e.precio)}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend>Tarjeta con dedicatoria</legend>
            {!sinTarjeta && (
              <>
                <div className="tag-card inline">
                  <span className="tag-hole" aria-hidden="true" />
                  <p className="tag-text">{dedicatoria || 'Tu mensaje aparecerá aquí.'}</p>
                  {firma && <p className="tag-sign">{firma}</p>}
                </div>
                <textarea
                  rows={3}
                  maxLength={160}
                  value={dedicatoria}
                  onChange={(e) => setDedicatoria(e.target.value)}
                  placeholder="Ej.: Feliz aniversario, mi amor. Gracias por estos tres años."
                  aria-label="Dedicatoria"
                />
                <div className="row-between">
                  <input
                    type="text"
                    value={firma}
                    onChange={(e) => setFirma(e.target.value)}
                    placeholder="Firma: de parte de…"
                    aria-label="Firma"
                  />
                  <small className="muted counter">{dedicatoria.length}/160</small>
                </div>
              </>
            )}
            <label className="check plain">
              <input
                type="checkbox"
                checked={sinTarjeta}
                onChange={(e) => setSinTarjeta(e.target.checked)}
              />
              <span className="box">
                <Icon name="check" size={14} />
              </span>
              <span>Enviar sin tarjeta (anónimo)</span>
            </label>
          </fieldset>
        </div>

        <div className="sheet-foot">
          <div className="qty" aria-label="Cantidad">
            <button onClick={() => setCantidad((c) => Math.max(1, c - 1))} aria-label="Quitar uno">
              <Icon name="minus" size={16} />
            </button>
            <span>{cantidad}</span>
            <button onClick={() => setCantidad((c) => c + 1)} aria-label="Agregar uno">
              <Icon name="plus" size={16} />
            </button>
          </div>
          <button className="btn primary grow" onClick={onAgregar}>
            Agregar al pedido · {dinero(unitario * cantidad)}
          </button>
        </div>
      </div>
    </div>
  )
}
