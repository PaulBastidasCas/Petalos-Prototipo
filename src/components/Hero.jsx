import Icon from './Icon.jsx'
import { NEGOCIO, fechasEspeciales, diasHasta } from '../data.js'
import corazon from '../assets/corazon.jpg'

const EJEMPLO = 'Gracias por llenar mis días de color. Te quiero mucho.'

export default function Hero({ dedicatoria, setDedicatoria, irACatalogo }) {
  const proxima = fechasEspeciales()
    .filter((f) => f.fecha)
    .sort((a, b) => a.fecha - b.fecha)[0]
  const dias = diasHasta(proxima.fecha)
  const waLink = `https://wa.me/${NEGOCIO.whatsapp}?text=${encodeURIComponent(
    'Hola Pétalos, quiero hacer un pedido.'
  )}`

  return (
    <section className="hero">
      <div className="hero-copy">
        <p className="hero-place">
          <Icon name="pin" size={16} /> {NEGOCIO.direccion}
        </p>
        <h1>Un detalle para cada ocasión</h1>
        <p className="lead">
          Rosas, girasoles, fresas con chocolate y regalos armados a mano. Elige en línea, escribe
          tu dedicatoria y lo llevamos a la puerta de quien quieras.
        </p>
        <div className="hero-actions">
          <button className="btn primary" onClick={() => irACatalogo()}>
            Ver catálogo
          </button>
          <a className="btn ghost" href={waLink} target="_blank" rel="noreferrer">
            <Icon name="whatsapp" size={18} /> Escribir por WhatsApp
          </a>
        </div>
        <ul className="facts">
          <li>
            <Icon name="clock" size={18} />
            <span>
              <strong>{NEGOCIO.horario}</strong> todos los días
            </span>
          </li>
          <li>
            <Icon name="truck" size={18} />
            <span>
              <strong>Entrega el mismo día</strong> en Otavalo y envíos a todo el país
            </span>
          </li>
        </ul>
      </div>

      <div className="hero-visual">
        <figure className="hero-photo">
          <img src={corazon} alt="Corazón de girasoles y rosas rojas de Pétalos" />
        </figure>
        <div className="tag-card" aria-live="polite">
          <span className="tag-hole" aria-hidden="true" />
          <p className="tag-text">{dedicatoria || EJEMPLO}</p>
          <p className="tag-sign">Pétalos Floristería</p>
        </div>
        <label className="hero-try">
          <span>Prueba cómo se vería tu tarjeta</span>
          <input
            type="text"
            maxLength={110}
            value={dedicatoria}
            onChange={(e) => setDedicatoria(e.target.value)}
            placeholder="Escribe tu dedicatoria…"
          />
        </label>
      </div>

      <button className="season-banner" onClick={() => irACatalogo(proxima.ocasion)}>
        <span className="season-days">
          <strong>{dias}</strong> días
        </span>
        <span className="season-text">
          <strong>{proxima.nombre}</strong> se acerca. {proxima.promo}
        </span>
        <span className="season-cta">Ver arreglos</span>
      </button>
    </section>
  )
}
