import { useState } from 'react'
import Icon from './Icon.jsx'
import {
  NIVELES,
  PUNTOS_CANJE,
  VALOR_CANJE,
  diasHasta,
  fechasEspeciales,
  formatoFecha,
} from '../data.js'

export function proximaOcurrencia(iso) {
  const [, m, d] = iso.split('-').map(Number)
  const hoy = new Date()
  hoy.setHours(0, 0, 0, 0)
  let f = new Date(hoy.getFullYear(), m - 1, d)
  if (f < hoy) f = new Date(hoy.getFullYear() + 1, m - 1, d)
  return f
}

export default function Club({ club, setClub, irACatalogo }) {
  const [nueva, setNueva] = useState({ motivo: 'Aniversario', persona: '', fecha: '' })
  const [error, setError] = useState('')

  const nivelIdx = NIVELES.reduce((acc, n, i) => (club.puntos >= n.desde ? i : acc), 0)
  const nivel = NIVELES[nivelIdx]
  const siguiente = NIVELES[nivelIdx + 1]
  const progreso = siguiente
    ? ((club.puntos - nivel.desde) / (siguiente.desde - nivel.desde)) * 100
    : 100

  const guardarFecha = (e) => {
    e.preventDefault()
    if (!nueva.persona.trim() || !nueva.fecha) {
      setError('Completa para quién es y la fecha.')
      return
    }
    setError('')
    setClub((c) => ({ ...c, fechas: [...c.fechas, { ...nueva, id: Date.now() }] }))
    setNueva({ motivo: 'Aniversario', persona: '', fecha: '' })
  }

  const fechas = [...club.fechas].sort(
    (a, b) => proximaOcurrencia(a.fecha) - proximaOcurrencia(b.fecha)
  )

  return (
    <div className="club">
      <section className="club-hero">
        <div>
          <h1>Club Pétalos</h1>
          <p className="lead">
            Cada compra suma puntos. Cámbialos por descuentos, sube de nivel y recibe un recordatorio
            antes de las fechas que no puedes olvidar.
          </p>
        </div>

        <div className="member-card">
          <div className="mc-top">
            <span className="mc-brand">Pétalos</span>
            <span className="mc-level">Nivel {nivel.nombre}</span>
          </div>
          <p className="mc-points">
            {club.puntos}
            <small>puntos</small>
          </p>
          <div className="mc-bar" role="progressbar" aria-valuenow={Math.round(progreso)} aria-valuemin="0" aria-valuemax="100">
            <span style={{ width: `${progreso}%` }} />
          </div>
          <p className="mc-next">
            {siguiente
              ? `Te faltan ${siguiente.desde - club.puntos} puntos para el nivel ${siguiente.nombre}`
              : 'Tienes el nivel más alto'}
          </p>
          <p className="mc-name">{club.nombre || 'Cliente Pétalos'}</p>
        </div>
      </section>

      <section className="club-block">
        <div className="section-head">
          <h2>Fechas que vienen</h2>
          <p>Promociones para reservar con tiempo y evitar el apuro del último día.</p>
        </div>
        <ul className="dates">
          {fechasEspeciales().map((f) => {
            const dias = f.fecha ? diasHasta(f.fecha) : null
            return (
              <li key={f.id} className={`date-card ${f.id}`}>
                <div className="date-when">
                  {f.fecha ? (
                    <>
                      <span className="date-day">{f.fecha.getDate()}</span>
                      <span>{formatoFecha(f.fecha, { month: 'long' })}</span>
                    </>
                  ) : (
                    <>
                      <span className="date-day">
                        <Icon name="bell" size={30} />
                      </span>
                      <span>tu fecha</span>
                    </>
                  )}
                </div>
                <div className="grow">
                  <h3>{f.nombre}</h3>
                  {dias !== null && <p className="muted small">Faltan {dias} días</p>}
                  <p>{f.promo}</p>
                  {f.fecha ? (
                    <button className="link-btn" onClick={() => irACatalogo(f.ocasion)}>
                      Ver arreglos para {f.nombre}
                    </button>
                  ) : (
                    <a className="link-btn" href="#mis-fechas">
                      Registrar mi aniversario
                    </a>
                  )}
                </div>
              </li>
            )
          })}
        </ul>
      </section>

      <section className="club-block two-col" id="mis-fechas">
        <div>
          <div className="section-head">
            <h2>Mis fechas especiales</h2>
            <p>Te escribimos por WhatsApp 5 días antes, con 15% de descuento para ese día.</p>
          </div>
          <form className="date-form" onSubmit={guardarFecha}>
            <label className="field">
              <span>Motivo</span>
              <select value={nueva.motivo} onChange={(e) => setNueva({ ...nueva, motivo: e.target.value })}>
                <option>Aniversario</option>
                <option>Cumpleaños</option>
                <option>Otra fecha</option>
              </select>
            </label>
            <label className="field">
              <span>¿De quién?</span>
              <input
                value={nueva.persona}
                onChange={(e) => setNueva({ ...nueva, persona: e.target.value })}
                placeholder="Ej.: Mi esposa, Carla"
              />
            </label>
            <label className="field">
              <span>Fecha</span>
              <input type="date" value={nueva.fecha} onChange={(e) => setNueva({ ...nueva, fecha: e.target.value })} />
            </label>
            {error && <p className="error">{error}</p>}
            <button className="btn primary" type="submit">
              Guardar fecha
            </button>
          </form>
        </div>

        <div>
          {fechas.length === 0 ? (
            <div className="empty soft">
              <Icon name="bell" size={30} />
              <p>Guarda tu primera fecha y nosotros te la recordamos.</p>
            </div>
          ) : (
            <ul className="saved-dates">
              {fechas.map((f) => {
                const prox = proximaOcurrencia(f.fecha)
                return (
                  <li key={f.id}>
                    <div className="grow">
                      <strong>
                        {f.motivo} de {f.persona}
                      </strong>
                      <p className="muted small">
                        {formatoFecha(prox)}, en {diasHasta(prox)} días. Recordatorio activo.
                      </p>
                    </div>
                    <button
                      className="icon-btn"
                      aria-label={`Eliminar ${f.motivo} de ${f.persona}`}
                      onClick={() => setClub((c) => ({ ...c, fechas: c.fechas.filter((x) => x.id !== f.id) }))}
                    >
                      <Icon name="trash" size={18} />
                    </button>
                  </li>
                )
              })}
            </ul>
          )}
        </div>
      </section>

      <section className="club-block">
        <div className="section-head">
          <h2>Niveles</h2>
          <p>
            Ganas 1 punto por cada dólar. {PUNTOS_CANJE} puntos equivalen a ${VALOR_CANJE} de
            descuento en tu siguiente pedido.
          </p>
        </div>
        <ul className="levels">
          {NIVELES.map((n) => (
            <li key={n.id} className={n.id === nivel.id ? 'current' : ''}>
              <h3>{n.nombre}</h3>
              <p className="muted small">Desde {n.desde} puntos</p>
              <p>{n.beneficio}</p>
              {n.id === nivel.id && <span className="you">Tu nivel</span>}
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
