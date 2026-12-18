# Pétalos Floristería · prototipo de tienda web

Prototipo en React + Vite para Pétalos Floristería (Otavalo).

## Qué incluye

- **Catálogo** con precios, filtros por ocasión y fotos del catálogo de WhatsApp de la tienda.
- **Pedido con dedicatoria**: tamaño, extras (globo, peluche, Ferrero, vino) y vista previa de la tarjeta.
- **Entrega a domicilio**: Otavalo, parroquias cercanas, retiro en tienda o envío nacional, con fecha y horario.
- **Pago con adelanto del 50%** y envío del pedido ya armado al WhatsApp de la tienda (+593 99 591 4822).
- **Club Pétalos**: puntos por compra, canje en el pedido, niveles, promociones de San Valentín y Día de la Madre, y registro de aniversarios con recordatorio.
- **Vista del negocio**: lista de pedidos con estados (nuevo, en preparación, en camino, entregado), botón para avisar al cliente por WhatsApp y recordatorios del Club.

Todo funciona en el navegador (sin servidor). Los datos de la demo se guardan en `localStorage`.

## Ejecutar

```bash
npm install
npm run dev
```

## Publicar

```bash
npm run build          # carpeta dist/ para Vercel o Netlify
npm run build:single   # un solo archivo HTML en dist-single/
```

## Para pasar a producción

- Reemplazar las fotos de `src/assets/` por las originales en alta resolución.
- Ajustar precios y productos en `src/data.js`.
- Conectar una base de datos (por ejemplo Supabase) para pedidos, clientes y puntos.
- Agregar los datos bancarios reales en la pantalla de confirmación.
