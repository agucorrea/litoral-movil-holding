**Usá solo la información de esta guía, no busques imágenes ni logos en internet.**

# Litoral Móvil — Guía de marca

> Litoral Móvil: Agente Oficial Claro con sede en Rosario: líneas, equipos, internet para el hogar y portabilidad. Es una marca del holding Litoral Móvil.

**Estado: versión 0.1, en revisión (28/12/2026).** Basada en las piezas de diciembre de 2026 y los logos del holding, el sitio e Instagram.

- Versión web: https://agucorrea.github.io/litoral-movil-holding/litoral-movil/
- Este archivo: https://agucorrea.github.io/litoral-movil-holding/litoral-movil/marca.md
- Logos: https://agucorrea.github.io/litoral-movil-holding/litoral-movil/logos/ + nombre del archivo
- Variables de diseño: https://agucorrea.github.io/litoral-movil-holding/minorista/tema.css
- Pieza de referencia: https://agucorrea.github.io/litoral-movil-holding/minorista/pieza-planes.html?marca=litoral-movil

Litoral Móvil, AMBA Móvil y Lino Móvil comparten la misma estética: **solo cambian el logo y los datos de contacto**. Línea Móvil es corporativa y tiene otra, negra y dorada: no mezclarlas.

## La estética en una línea

**Rojo pleno de Claro, descuento gigante en amarillo y los planes en filas de lectura rápida.**

## Datos básicos

| Campo | Valor |
|---|---|
| Nombre | Litoral Móvil |
| Qué es | Agente Oficial Claro |
| Público | Personas y familias, y negocios con CUIT |
| Desde | 2007 |
| Sitio | litoralmovil.com.ar |
| Teléfono | 0810-122-5203 |
| WhatsApp | https://wa.me/5491121854428 |
| Instagram | https://www.instagram.com/litoralmovilok/ |
| LinkedIn | https://www.linkedin.com/company/litoralmovil/ |
| Locales | Rosario: Hiper Libertad (Oroño 6000) y San Martín 5436. Horarios: confirmarlos antes de publicar |
| CTA | **Pasate a Claro** en piezas. **Me interesa** en la web. En Instagram, comentar una palabra o escribir por mensaje |

## Nombre

- Se escribe **Litoral Móvil**, con tilde. En minúsculas aparece solo dentro del logo.
- La relación con la operadora se escribe **Agente Oficial Claro**.
- No firmar una pieza de Litoral Móvil con el nombre o el logo de otra marca del holding.

## Logo

| Archivo en `litoral-movil/logos/` | Usar sobre |
|---|---|
| `logo-litoral-movil-blanco.svg` | Rojo. **Es el que va en las piezas** |
| `logo-litoral-movil-rojo.svg` | Blanco o gris muy claro |
| `logo-litoral-movil-negro.svg` | Impresión a una tinta |

`-rojo` es el que usan el sitio y el brochure. La versión negra se derivó del original y está pendiente de aprobación.

- En una historia mide 57 px de alto y va abajo a la derecha, sobre los legales.
- "Pasate a Claro" va abajo a la izquierda, o arriba y centrado en cuadradas y A4.
- Logo de Claro: `https://agucorrea.github.io/litoral-movil-holding/linea-movil/logos/claro/claro-blanco.svg` sobre rojo y `claro-rojo.svg` sobre blanco.
- Usar los archivos tal cual. No redibujar, deformar, recolorear ni agregar efectos.

## Paleta

| Rol | HEX | Variable | Uso |
|---|---|---|---|
| Rojo | `#FE0000` | `--rojo` | Fondo y etiqueta del plan |
| Rojo medio | `#B80000` | `--rojo-medio` | Degradé del fondo |
| Rojo oscuro | `#8A0000` | `--rojo-oscuro` | Caja del precio |
| Amarillo | `#F7E600` | `--amarillo` | Descuento, regalo y palabra clave del beneficio |
| Blanco | `#FFFFFF` | `--blanco` | Textos, precios y logo |
| Negro | `#0B0B0B` | `--negro` | Caja del precio y encabezado, solo en piezas para negocios |
| Rojo del logo | `#E10B17` | `--rojo-logo` | Logo sobre fondo claro |

- El fondo siempre tiene un degradé suave entre los rojos, nunca un plano liso.
- El amarillo no se usa para precios ni textos largos.

## Tipografía

La tipografía es **AMX**, la oficial de Claro. No se distribuye en este repositorio: la usa el equipo de diseño con los archivos autorizados.

Para trabajar sin ella, usar **Fira Sans** (Google Fonts, gratuita) en 300, 400, 700 y 900.

| Rol | Peso | Tamaño en historia |
|---|---|---|
| Descuento | 900 | 340 px. El "%" y el "OFF" van más chicos, apilados a la derecha |
| Condición | 700, mayúsculas | 62 px |
| Bajada | 400, mayúsculas | 56 px |
| Plan y precio | 900 y 700 | 70 a 74 px |
| Beneficios | 300, con la palabra clave en 700 y amarillo | 38 px |
| Legales | Roboto Condensed 400, mayúsculas | 21 px |

Algunas piezas cuadradas y las de Instagram usan cursiva negrita en los titulares.

## Elementos gráficos

| Elemento | Cómo es |
|---|---|
| Fila de plan | Píldora de 790 × 112 px: "PLAN 4GB" sobre rojo a la izquierda, precio sobre rojo oscuro a la derecha |
| Regalo | Etiqueta amarilla con texto rojo, montada arriba a la izquierda de la fila |
| Beneficios | Ícono blanco de línea y texto: "Whatsapp **ILIMITADO**", "Llamadas **ILIMITADAS**" |
| Cabecera de campaña | Panel blanco pegado al borde superior, con esquinas inferiores redondeadas y el descuento en rojo |
| Roaming | Píldora roja oscura con ícono de globo |

## Tipos de pieza

| Pieza | Tamaño | Particularidad |
|---|---|---|
| Historia | 1080 × 1920 | Lista completa de planes, uno por fila |
| Cuadrada | 1080 × 1080 | Planes en grilla de tres columnas |
| A4 | 210 × 297 mm | "Pasate a Claro" arriba y logo de Litoral Móvil centrado abajo |
| Campaña | 1080 × 1080, feed, historia y horizontal | Un plan o tres, con cabecera blanca. Aclara "Fijo por 0 meses" |
| Negocios | 1080 × 1920 | Encabezado "PLANES PARA TU NEGOCIO" y cajas de precio negras |

Orden de lectura: condición → descuento → bajada → planes → beneficios → Claro y Litoral Móvil → legales.

## Voz y tono

- Español rioplatense con voseo: "pasate", "elegí", "traé".
- En piezas, muy directo: a quién le habla, cuánto ahorra y qué se lleva. "SI SOS PERSONAL", "EN EL PLAN QUE ELIJAS".
- En redes, cercano y de barrio, con humor y situaciones cotidianas. Emojis con moderación.
- Hashtags habituales: `#SomosClaro #AgenteOficial #PasateAClaro #ClaroArgentina`.
- Ejemplo publicado: "Fuiste al kiosco por un alfajor y saliste con línea nueva."

## Reglas de contenido

1. No inventar precios, descuentos, gigas, cuotas ni plazos.
2. **El legal tiene que decir el mismo porcentaje y la misma compañía que la pieza.** Revisarlo cada vez que se reutiliza un diseño.
3. Precios y promos cambian: confirmarlos antes de cada pieza. No tomarlos de piezas viejas.
4. Las piezas para negocios aclaran que los precios son sin impuestos y para quién vale la oferta.
5. Los logos de Disney+, Prime Video, YouTube Premium y otras marcas se usan solo si la promo los incluye y con sus archivos oficiales.
6. Este repositorio es público: no subir datos de clientes ni costos internos.

## Logos en imágenes generadas con IA

**La IA nunca dibuja logos ni textos.** Generar solo la escena o el fondo, y sumar después los archivos reales.

Prompt negativo: `text, letters, numbers, logo, brand, signage, readable screen, watermark`

## Pieza de referencia

`pieza-planes.html` es una historia armada con esta guía. Una IA puede copiarla, reemplazar el bloque `datos` y agregar `<base href="https://agucorrea.github.io/litoral-movil-holding/minorista/">` al principio del `<head>`. Con `"negocios": true` usa la versión para negocios.

Vista previa: https://agucorrea.github.io/litoral-movil-holding/litoral-movil/ejemplo.png

## Pendientes

- Horarios y datos vigentes de los locales.
- Aprobar las versiones derivadas del logo.
- Reglas de Claro para agentes oficiales.

## Para asistentes de IA

1. Usar rojo pleno con degradé, el descuento en amarillo y los planes en filas.
2. Usar solo el logo de Litoral Móvil, en blanco sobre rojo.
3. No mezclar datos ni logos con AMBA Móvil, Lino Móvil ni Línea Móvil.
4. No inventar promos, precios, legales ni datos de contacto. Si falta algo, preguntarlo.
5. Controlar que el legal coincida con el descuento y la compañía de la pieza.
