import logo from './assets/logo.jpg'
import fresas from './assets/fresas.jpg'
import maderas from './assets/maderas.jpg'
import novia from './assets/novia.jpg'
import luto from './assets/luto.jpg'
import ramillete from './assets/ramillete.jpg'
import girasoles from './assets/girasoles.jpg'
import corazon from './assets/corazon.jpg'
import caja from './assets/caja.jpg'

export const LOGO = logo

export const NEGOCIO = {
  nombre: 'Pétalos Floristería',
  lema: 'Un detalle para cada ocasión',
  direccion: 'Calle Bolívar y Olmedo, centro de Otavalo',
  telefono: '099 591 4822',
  whatsapp: '593995914822',
  horario: 'Abierto hasta las 21:00',
  instagram: 'petalosfloristeria_',
}

export const OCASIONES = [
  { id: 'todas', nombre: 'Todo' },
  { id: 'amor', nombre: 'Amor y aniversario' },
  { id: 'cumple', nombre: 'Cumpleaños' },
  { id: 'madre', nombre: 'Para mamá' },
  { id: 'bodas', nombre: 'Bodas' },
  { id: 'condolencias', nombre: 'Condolencias' },
]

// Precios referenciales para el prototipo: el negocio los ajusta desde su panel.
export const PRODUCTOS = [
  {
    id: 'corazon-fresas',
    nombre: 'Corazón de rosas y fresas con chocolate',
    precio: 45,
    img: fresas,
    ocasiones: ['amor'],
    descripcion: 'Rosas rojas y fresas bañadas en chocolate, en caja de corazón.',
    favorito: true,
  },
  {
    id: 'ramillete-buchon',
    nombre: 'Ramillete buchón',
    precio: 40,
    img: ramillete,
    ocasiones: ['amor', 'madre', 'cumple'],
    descripcion: 'Rosas rojas y rosadas envueltas en papel coreano con lazo.',
  },
  {
    id: 'girasoles-ferrero',
    nombre: 'Ramo de girasoles con Ferrero',
    precio: 38,
    img: girasoles,
    ocasiones: ['cumple', 'madre'],
    descripcion: 'Girasoles, rosas blancas, peluche y bombones Ferrero Rocher.',
    favorito: true,
  },
  {
    id: 'corazon-girasoles',
    nombre: 'Corazón de girasoles y rosas',
    precio: 50,
    img: corazon,
    ocasiones: ['amor', 'madre'],
    descripcion: 'Girasoles sobre una base de rosas rojas, con tarjeta escrita a mano.',
  },
  {
    id: 'madera-dulces',
    nombre: 'Caja de madera con dulces y globos',
    precio: 55,
    img: maderas,
    ocasiones: ['amor', 'cumple'],
    descripcion: 'Rosas, chocolates, vino, peluches y bouquet de globos personalizados.',
  },
  {
    id: 'caja-girasoles',
    nombre: 'Caja de girasoles con bombones',
    precio: 48,
    img: caja,
    ocasiones: ['madre', 'cumple'],
    descripcion: 'Caja negra con girasoles y bombones al centro.',
  },
  {
    id: 'ramo-novia',
    nombre: 'Ramo de novia en rosas blancas',
    precio: 60,
    img: novia,
    ocasiones: ['bodas'],
    descripcion: 'Rosas blancas de tallo corto, mango forrado en satén. Se agenda con anticipación.',
  },
  {
    id: 'arreglo-condolencias',
    nombre: 'Arreglo de condolencias',
    precio: 70,
    img: luto,
    ocasiones: ['condolencias'],
    descripcion: 'Arreglo triangular en lilas y blancos con cinta para el mensaje.',
  },
]

export const TAMANOS = [
  { id: 'clasico', nombre: 'Clásico', extra: 0 },
  { id: 'grande', nombre: 'Grande', extra: 12 },
  { id: 'premium', nombre: 'Premium', extra: 25 },
]

export const EXTRAS = [
  { id: 'globo', nombre: 'Globo metalizado con mensaje', precio: 5 },
  { id: 'peluche', nombre: 'Peluche mediano', precio: 8 },
  { id: 'ferrero', nombre: 'Bombones Ferrero (8 u.)', precio: 7 },
  { id: 'vino', nombre: 'Vino tinto', precio: 14 },
]

export const ENTREGAS = [
  { id: 'otavalo', nombre: 'A domicilio en Otavalo', detalle: 'Zona urbana', precio: 2 },
  { id: 'parroquias', nombre: 'Parroquias cercanas', detalle: 'Peguche, Ilumán, San Pablo, Quichinche…', precio: 4 },
  { id: 'tienda', nombre: 'Retiro en tienda', detalle: 'Bolívar y Olmedo', precio: 0 },
  { id: 'nacional', nombre: 'Envío a otra ciudad', detalle: 'Ibarra, Quito y todo el país', precio: 8 },
]

export const FRANJAS = [
  { id: 'manana', nombre: 'Mañana', horas: '9:00 a 12:00' },
  { id: 'tarde', nombre: 'Tarde', horas: '12:00 a 17:00' },
  { id: 'noche', nombre: 'Noche', horas: '17:00 a 21:00' },
]

export const PAGOS = [
  { id: 'adelanto', nombre: 'Adelanto del 50% por transferencia', detalle: 'El resto al recibir' },
  { id: 'completo', nombre: 'Pago completo por transferencia', detalle: 'Suma 20 puntos extra al Club' },
  { id: 'efectivo', nombre: 'Efectivo al recibir', detalle: 'Solo retiro en tienda o Otavalo' },
]

export const NIVELES = [
  { id: 'brote', nombre: 'Brote', desde: 0, beneficio: '1 punto por cada dólar' },
  { id: 'flor', nombre: 'Flor', desde: 250, beneficio: 'Envío gratis en Otavalo' },
  { id: 'jardin', nombre: 'Jardín', desde: 600, beneficio: '10% en todos tus pedidos' },
]

export const PUNTOS_CANJE = 100 // 100 puntos = $5
export const VALOR_CANJE = 5

function segundoDomingoDeMayo(anio) {
  const d = new Date(anio, 4, 1)
  const primerDomingo = 1 + ((7 - d.getDay()) % 7)
  return new Date(anio, 4, primerDomingo + 7)
}

function proxima(fn) {
  const hoy = new Date()
  hoy.setHours(0, 0, 0, 0)
  const esteAnio = fn(hoy.getFullYear())
  return esteAnio >= hoy ? esteAnio : fn(hoy.getFullYear() + 1)
}

export function fechasEspeciales() {
  return [
    {
      id: 'sanvalentin',
      nombre: 'San Valentín',
      fecha: proxima((a) => new Date(a, 1, 14)),
      promo: 'Reserva hasta el 7 de febrero y te regalamos un globo metalizado con su nombre.',
      ocasion: 'amor',
    },
    {
      id: 'madre',
      nombre: 'Día de la Madre',
      fecha: proxima(segundoDomingoDeMayo),
      promo: '10% de descuento en ramilletes y cajas de girasoles reservando con una semana de anticipación.',
      ocasion: 'madre',
    },
    {
      id: 'aniversario',
      nombre: 'Tu aniversario',
      fecha: null,
      promo: 'Registra la fecha y recibe 15% de descuento ese día, más un recordatorio por WhatsApp 5 días antes.',
      ocasion: 'amor',
    },
  ]
}

export function diasHasta(fecha) {
  const hoy = new Date()
  hoy.setHours(0, 0, 0, 0)
  return Math.round((fecha - hoy) / 86400000)
}

export const formatoFecha = (f, opts = { day: 'numeric', month: 'long' }) =>
  new Date(f).toLocaleDateString('es-EC', opts)

export const dinero = (n) => `$${Number(n).toFixed(2)}`

// Pedidos de ejemplo para la vista del negocio
export const PEDIDOS_DEMO = [
  {
    numero: 'PF-1039',
    cliente: 'María Cachiguango',
    telefono: '098 765 4321',
    items: [{ nombre: 'Ramo de girasoles con Ferrero', tamano: 'Grande', cantidad: 1 }],
    dedicatoria: 'Feliz cumpleaños, hermanita. Que este año florezca todo lo que sueñas.',
    firma: 'Tu ñaña',
    entrega: 'A domicilio en Otavalo',
    direccion: 'Calle Sucre y Quito, casa esquinera blanca',
    fecha: null,
    franja: 'Tarde',
    total: 52,
    pago: 'Adelanto del 50% por transferencia',
    estado: 'preparacion',
  },
  {
    numero: 'PF-1040',
    cliente: 'Andrés Terán',
    telefono: '099 123 4567',
    items: [{ nombre: 'Corazón de rosas y fresas con chocolate', tamano: 'Clásico', cantidad: 1 }],
    dedicatoria: 'Un año contigo y lo volvería a elegir todos los días.',
    firma: 'Andrés',
    entrega: 'Envío a otra ciudad',
    direccion: 'Ibarra, Av. Mariano Acosta',
    fecha: null,
    franja: 'Mañana',
    total: 53,
    pago: 'Pago completo por transferencia',
    estado: 'nuevo',
  },
  {
    numero: 'PF-1038',
    cliente: 'Lucía Pineda',
    telefono: '096 222 3344',
    items: [{ nombre: 'Arreglo de condolencias', tamano: 'Grande', cantidad: 1 }],
    dedicatoria: 'Con cariño y respeto, acompañamos a la familia en este momento.',
    firma: 'Familia Pineda',
    entrega: 'A domicilio en Otavalo',
    direccion: 'Sala de velaciones, Av. Atahualpa',
    fecha: null,
    franja: 'Mañana',
    total: 84,
    pago: 'Pago completo por transferencia',
    estado: 'camino',
  },
]

export const ESTADOS = [
  { id: 'nuevo', nombre: 'Nuevo' },
  { id: 'preparacion', nombre: 'En preparación' },
  { id: 'camino', nombre: 'En camino' },
  { id: 'entregado', nombre: 'Entregado' },
]
