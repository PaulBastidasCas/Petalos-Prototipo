import { useEffect, useState } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Catalog from './components/Catalog.jsx'
import HowTo from './components/HowTo.jsx'
import ProductSheet from './components/ProductSheet.jsx'
import Cart from './components/Cart.jsx'
import Checkout from './components/Checkout.jsx'
import Club from './components/Club.jsx'
import Business from './components/Business.jsx'
import Footer from './components/Footer.jsx'
import { PEDIDOS_DEMO } from './data.js'

// Guarda estado en el navegador para que la demo recuerde el carrito y los pedidos.
function useLocal(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const raw = localStorage.getItem(key)
      return raw ? JSON.parse(raw) : initial
    } catch {
      return initial
    }
  })
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      /* almacenamiento no disponible: la demo sigue en memoria */
    }
  }, [key, value])
  return [value, setValue]
}

const hoyISO = () => new Date().toISOString().slice(0, 10)

export default function App() {
  const [vista, setVista] = useState('tienda')
  const [ocasion, setOcasion] = useState('todas')
  const [producto, setProducto] = useState(null)
  const [carritoAbierto, setCarritoAbierto] = useState(false)
  const [checkoutAbierto, setCheckoutAbierto] = useState(false)
  const [dedicatoriaInicial, setDedicatoriaInicial] = useState('')
  const [carrito, setCarrito] = useLocal('pf-carrito', [])
  const [pedidos, setPedidos] = useLocal(
    'pf-pedidos',
    PEDIDOS_DEMO.map((p) => ({ ...p, fecha: p.fecha || hoyISO() }))
  )
  const [club, setClub] = useLocal('pf-club', { nombre: '', puntos: 140, fechas: [] })

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [vista])

  const irACatalogo = (oc) => {
    if (oc) setOcasion(oc)
    setVista('tienda')
    requestAnimationFrame(() =>
      document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' })
    )
  }

  const agregar = (item) => {
    setCarrito((c) => [...c, { ...item, key: Date.now() + Math.random() }])
    setProducto(null)
    setCarritoAbierto(true)
  }

  const confirmarPedido = (pedido, puntosGanados, puntosUsados) => {
    setPedidos((p) => [pedido, ...p])
    setClub((c) => ({
      ...c,
      nombre: c.nombre || pedido.cliente,
      puntos: c.puntos - puntosUsados + puntosGanados,
    }))
    setCarrito([])
  }

  const cantidad = carrito.reduce((n, i) => n + i.cantidad, 0)

  return (
    <>
      <Header
        vista={vista}
        setVista={setVista}
        cantidad={cantidad}
        abrirCarrito={() => setCarritoAbierto(true)}
        irACatalogo={() => irACatalogo()}
      />

      <main>
        {vista === 'tienda' && (
          <>
            <Hero
              dedicatoria={dedicatoriaInicial}
              setDedicatoria={setDedicatoriaInicial}
              irACatalogo={irACatalogo}
            />
            <Catalog ocasion={ocasion} setOcasion={setOcasion} abrir={setProducto} />
            <HowTo />
          </>
        )}
        {vista === 'club' && (
          <Club club={club} setClub={setClub} irACatalogo={irACatalogo} />
        )}
        {vista === 'negocio' && (
          <Business pedidos={pedidos} setPedidos={setPedidos} club={club} />
        )}
      </main>

      <Footer setVista={setVista} />

      {producto && (
        <ProductSheet
          producto={producto}
          dedicatoriaInicial={dedicatoriaInicial}
          cerrar={() => setProducto(null)}
          agregar={agregar}
        />
      )}
      {carritoAbierto && (
        <Cart
          carrito={carrito}
          setCarrito={setCarrito}
          cerrar={() => setCarritoAbierto(false)}
          seguirComprando={() => {
            setCarritoAbierto(false)
            irACatalogo()
          }}
          continuar={() => {
            setCarritoAbierto(false)
            setCheckoutAbierto(true)
          }}
        />
      )}
      {checkoutAbierto && (
        <Checkout
          carrito={carrito}
          club={club}
          numero={`PF-${1041 + pedidos.length - PEDIDOS_DEMO.length}`}
          cerrar={() => setCheckoutAbierto(false)}
          confirmar={confirmarPedido}
          verClub={() => {
            setCheckoutAbierto(false)
            setVista('club')
          }}
        />
      )}
    </>
  )
}
