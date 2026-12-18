const PASOS = [
  { t: 'Elige tu arreglo', d: 'Mira precios, tamaños y extras como globos, peluches o chocolates.' },
  { t: 'Escribe la dedicatoria', d: 'La imprimimos en una tarjeta que va junto a las flores.' },
  { t: 'Indica fecha y lugar', d: 'Entregamos el mismo día en Otavalo y enviamos a todo el país.' },
  { t: 'Confirma con un adelanto', d: 'Paga el 50% por transferencia y te avisamos cuando salga en camino.' },
]

export default function HowTo() {
  return (
    <section className="howto">
      <div className="section-head">
        <h2>Cómo pedir</h2>
        <p>Sin llamadas ni esperas: tu pedido llega ordenado al WhatsApp de la tienda.</p>
      </div>
      <ol className="steps">
        {PASOS.map((p, i) => (
          <li key={p.t}>
            <span className="step-n">{i + 1}</span>
            <h3>{p.t}</h3>
            <p>{p.d}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
