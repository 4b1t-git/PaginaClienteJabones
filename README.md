# Prototipo de tienda LinaNaturals

Prototipo frontend de una tienda para un emprendimiento de jabones botánicos elaborados en lotes pequeños. El proyecto utiliza Vite, React y TypeScript, con ilustraciones SVG originales almacenadas localmente y sin recursos remotos.

## Instalación

Requiere Node.js 22.13+ (o 24+).

```bash
npm install
npm run dev
```

Abre la dirección local que muestra Vite en la terminal.

## Comandos

```bash
npm run dev           # Inicia el servidor de desarrollo
npm run typecheck     # Ejecuta el compilador de TypeScript
npm run lint          # Revisa el código con ESLint
npm test              # Ejecuta los tests con Vitest
npm run format        # Formatea el código con Prettier
npm run format:check  # Verifica el formato sin modificar archivos
npm run build         # Valida los tipos y crea la compilación de producción
npm run preview       # Sirve localmente la compilación de producción
```

Cada pull request ejecuta formato, lint, typecheck, tests y build en GitHub Actions (`.github/workflows/ci.yml`). El despliegue a GitHub Pages también ejecuta lint y tests antes de publicar.

## Funcionamiento del prototipo

- El catálogo muestra productos disponibles, agotados y próximos lanzamientos.
- Los próximos lanzamientos incluyen una cuenta regresiva en tiempo real. Cuando llega la fecha de lanzamiento, el producto puede comprarse si tiene existencias.
- **Inventario del prototipo**, disponible en el encabezado y el pie de página, abre un editor local para modificar el nombre, precio, existencias, estado y fecha de lanzamiento de cada producto.
- Los cambios del catálogo y el contenido del carrito se guardan en `localStorage`. **Restablecer datos de demostración** recupera el catálogo original y asigna una nueva fecha futura al producto Sol Cítrico.
- Los controles de cantidad del carrito respetan las existencias actuales. Los productos no disponibles deben eliminarse o ajustarse antes de finalizar la compra.
- El proceso de compra es una demostración: no solicita datos de pago, no procesa cobros y no crea pedidos reales.
- La página muestra el próximo miércoles de despacho mediante un cálculo de fecha UTC. Esta fecha representa una ventana de despacho, no una promesa de entrega.

## Datos y recursos

- Catálogo de demostración: `src/data/products.ts`
- Reglas de estado de los productos: `src/utils/catalog.ts`
- Cálculo del próximo miércoles: `src/utils/dates.ts`
- Fotos WebP e ilustraciones SVG locales: `public/images/`
- Sistema visual y comportamiento adaptable: `src/styles.css`

Claves de almacenamiento local:

- `field-and-form.catalog-overrides.v2`: solo guarda los cambios hechos en el editor de inventario (nombre, precio, peso, existencias, estado y fecha). El catálogo base siempre se lee desde `src/data/products.ts`, así que un jabón nuevo aparece automáticamente para todos los visitantes.
- `field-and-form.cart.v1`: contenido del carrito.

La versión anterior guardaba el catálogo completo en `field-and-form.catalog.v1`; esa clave se elimina al cargar la página.

Elimina estas claves desde las herramientas de desarrollo del navegador para borrar todos los datos guardados del prototipo.

## Fotos de productos

Cada foto se publica en WebP con tres anchos, que el navegador elige según el tamaño de pantalla (`srcset`):

- `nombre.webp`: ancho original (alrededor de 1100 px), calidad 90
- `nombre-640.webp`: 640 px
- `nombre-320.webp`: 320 px

Para agregar las fotos de un jabón nuevo a partir de los originales (PNG o JPG), con [`cwebp`](https://developers.google.com/speed/webp/docs/cwebp) instalado:

```bash
for f in public/images/nuevo-jabon/*.png; do
  b="${f%.png}"
  cwebp -m 6 -sharp_yuv -q 90 "$f" -o "$b.webp"
  cwebp -m 6 -sharp_yuv -q 86 -resize 640 0 "$f" -o "$b-640.webp"
  cwebp -m 6 -sharp_yuv -q 82 -resize 320 0 "$f" -o "$b-320.webp"
  rm "$f"
done
```

Luego referencia `images/nuevo-jabon/nuevo-jabon-front.webp` en `src/data/products.ts`. No subas los PNG originales: pesan alrededor de 2 MB cada uno.

## Requisitos pendientes para producción

Este proyecto todavía no es un sistema de comercio electrónico listo para producción. Una implementación real requiere un CMS o una base de datos, administración autenticada y autorizada, control transaccional del inventario, API de productos y pedidos, impuestos y reglas de envío regionales, un proveedor de pagos con webhooks verificados, correos transaccionales, integraciones de preparación y despacho, revisión de analítica y privacidad, validación de datos, protección contra abuso, gestión de secretos y una auditoría completa de seguridad, accesibilidad y calidad.
