# NovaRise Games

🌐 **https://novarisegames.github.io/**

Web oficial de **NovaRise Games**, estudio independiente de videojuegos. Aquí se promociona y se vende nuestro primer juego, **Reinos de Leyenda**, y aquí se irán publicando los proyectos futuros.

## Estructura

```
novarisegames.github.io/
├── index.html        # Portada (español): hero + carrusel de destacados + demos, compra, Cronos, novedades…
├── en/index.html     # Portada en inglés (comparte css, js y assets)
├── reinos-de-leyenda/        # Página propia de Reinos de Leyenda (héroes, así se juega, mapas)
├── tidebound/index.html      # Página propia de Tidebound (épocas y jefes)
├── en/realms-of-legend/      # Página de Reinos en inglés
├── en/tidebound/             # Página de Tidebound en inglés
├── css/
│   └── styles.css    # Estilos
├── js/
│   ├── config.js     # ← Enlace de compra, novedades, héroes, capturas y proyectos (ES + EN)
│   └── main.js       # Lógica de la página
├── prensa/           # Kit de prensa (y en/press/ en inglés)
├── demo/             # Demo de Reinos de Leyenda (5 días) → /demo/
├── tidebound/demo/   # Demo de Tidebound (8 minutos) → /tidebound/demo/
│                     # Arte de Tidebound en assets/img/tidebound/ (épocas y jefes en config.js: TB_ERAS, TB_JEFES)
├── assets/logo/       # Logotipo: icono (brújula estelar) + texto, en SVG/PNG oscuro, claro y vertical; icono de app y favicon
├── assets/img/
│   ├── portada/      # Portadas del juego (ES y EN)
│   ├── heroes/       # Retratos: nombre.webp (miniatura) y nombre-grande.webp (visor)
│   ├── capturas/     # Capturas de partida para "Así se juega"
│   ├── mapas/        # Mapas seleccionables ("Elige tu mapa")
│   └── banner-caballero.webp
└── .nojekyll         # Para que GitHub Pages sirva los archivos tal cual
```

## Asistente de dudas (sin IA)

El botón «¿Dudas?» abajo a la derecha (portadas y páginas de juego) abre un asistente que responde
las preguntas frecuentes en español e inglés. Funciona en el navegador, sin IA, sin cookies y sin enviar
nada. Las respuestas y sus palabras clave están en `js/asistente.js` (lista INT); para añadir una
pregunta nueva, copia un bloque y cambia `k` (palabras clave), `r` (respuesta) y `b` (botones).
GoatCounter cuenta asistente-abierto, asistente-respondida y asistente-sin-respuesta.

## Redes sociales

Facebook (https://www.facebook.com/novarisegames), Instagram (@novarise_games) y TikTok (@novarise_games)
aparecen en la sección «Sigue a NovaRise Games» de la portada, en el pie de todas las páginas de juego,
en el kit de prensa y en los datos para Google (sameAs). Los clics se cuentan en GoatCounter como
red-facebook, red-instagram y red-tiktok. Las publicaciones se programan en Buffer; las imágenes que usan
están en assets/promo/.

## Nova (red social)

`nova/` presenta la red social y `nova/privacidad/` explica sus datos. La aplicación funciona aparte, en
https://nova-red-social.vercel.app, con su propio código y servidor. Hay accesos desde el menú, «Nuestros
proyectos» y el pie de la portada. No se enlaza desde Academy ni desde los juegos infantiles porque es para
personas de 14 años o más. GoatCounter cuenta los clics como `entrar-nova`. Las capturas están en `assets/img/nova/`.

## Horizonte Infinito

[Horizonte Infinito](https://www.youtube.com/@horizonteinfinitonr) es el canal de divulgación científica de NovaRise Games.
Explora la inteligencia artificial y los misterios del universo. Conserva su nombre y su identidad en YouTube.

Las portadas en español e inglés lo presentan en «Nuestros proyectos» (`#horizonte-infinito`),
con acceso desde «Creadores». El enlace también aparece en las redes, los pies de página de los juegos,
el kit de prensa y el asistente. En las páginas que cargan `js/main.js`, GoatCounter registra los clics
como `red-youtube`. No se carga ningún reproductor externo.

## Carrusel de destacados

El carrusel de la portada (estilo Steam) se rellena desde `window.CARRUSEL` en `js/config.js`:
portada, texto, etiquetas, precio, demo, enlace de compra, página del juego y 4 capturas
(`img` = miniatura, `grande` = la que aparece al pasar el ratón). Para añadir un juego nuevo,
añade un bloque más a la lista. Pasa solo cada 6,5 s y se detiene al poner el ratón encima.

## Tareas habituales

**Cambiar el precio o el enlace de compra**: edita `TIENDA` en `js/config.js`. Todos los botones de compra usan ese enlace (ahora, la página de itch.io). El precio que se muestra en los textos de `index.html` hay que cambiarlo también allí.

**Añadir un proyecto nuevo**: añade una entrada a `PROYECTOS` en `js/config.js`:

```js
{ titulo:"Mi nuevo juego", texto:"Descripción corta.", status:"dev",
  chips:["Género","Plataforma"], arte:"misterio", accion:"avisar" }
```

`status` puede ser `live` (disponible), `dev` (en desarrollo) o `soon` (próximamente).

**Añadir o cambiar un héroe**: el reino debe estar en `REINOS` (con su color). Guarda las imágenes en `assets/img/heroes/` y añade una entrada a `HEROES` en `js/config.js`:

```js
{ nombre:"Nombre", clase:"Clase", reino:"Torre Azul", img:"nombre-archivo" }
```

**Añadir una captura de partida**: guarda `nombre.webp` y `nombre-grande.webp` en `assets/img/capturas/` y añade una entrada a `CAPTURAS` en `js/config.js`:

```js
{ img:"nombre", texto:"Pie de foto de la captura." }
```

**Actualizar la demo**: sustituye los archivos de `demo/` por los de la nueva versión. La demo usa un service worker con caché (`sw.js`): cambia el nombre de la caché (`tr-v1` → `tr-v2`…) en cada versión nueva para que los jugadores que ya la abrieron reciban la actualización.

**Publicar una novedad**: añade una entrada al principio de `NOVEDADES` en `js/config.js`:

```js
{ fecha:"2026-12-01", etiqueta:"v0.4", titulo:"Título", titulo_en:"Title",
  texto:"Qué hay de nuevo.", texto_en:"What's new." },
```

**Versión en inglés**: los textos de `js/config.js` tienen su campo `_en` (si falta, se usa el español).
Los textos fijos de la página están en `en/index.html`: si cambias un texto en `index.html`,
cámbialo también allí. Los nombres oficiales en inglés de los reinos están en `REINOS_EN`.

**Añadir un mapa**: guarda `nombre.webp` y `nombre-grande.webp` en `assets/img/mapas/` y añade una entrada a `MAPAS` en `js/config.js`.

**Caché del navegador**: `index.html` y `en/index.html` cargan `styles.css`, `config.js` y `main.js` con `?v=AAAAMMDDHHMM`.
Cada vez que cambies uno de esos archivos, actualiza ese número en las dos páginas para que los visitantes reciban la versión nueva al momento.

## SEO

- Títulos, descripciones, `canonical`, `hreflang` y vista previa para redes en el `<head>` de `index.html` y `en/index.html`.
- Datos estructurados (JSON-LD: Organization, WebSite y un VideoGame por juego, con precio). Si cambias precio o contenido, actualízalos también ahí.
- `sitemap.xml` y `robots.txt` en la raíz. Al añadir una página nueva, añádela al sitemap.
- Imágenes para compartir: `assets/img/social/compartir-es.jpg` y `compartir-en.jpg` (1200×630).
- `404.html`: página de error propia.
- `google56d692fc0045d526.html`: verificación de Google Search Console. **No borrar.**

## Estadísticas (GoatCounter)

Todas las páginas (web, demos y prensa) cuentan visitas con GoatCounter, sin cookies.
Panel: https://novarisegames.goatcounter.com (hay que crear la cuenta con el código `novarisegames`).
Clics registrados como eventos: `compra-reinos-de-leyenda`, `compra-tidebound`, `demo-reinos-de-leyenda`,
`demo-tidebound`, `descarga-presskit`. Los enlaces con `?ref=tiktok`, `?ref=reddit`… aparecen como origen de la visita.

## Prensa

- `prensa/` (español) y `en/press/` (inglés): kit de prensa. Se generan con un script; si cambias datos de los juegos, actualízalos también ahí.
- `prensa/NovaRise-presskit.zip`: imágenes en alta resolución y logo.

## Páginas legales

`aviso-legal/`, `privacidad/`, `en/legal-notice/` y `en/privacy/`. Si cambian los datos del titular, los proveedores
(alojamiento, estadísticas, correo, tienda) o la forma de tratar datos, actualiza estas páginas y su fecha.

## Escaparate de creadores

`comunidad/` y `en/community/`: juegos de otros creadores. El formulario solo prepara un correo a novarisegames26@gmail.com;
la web no guarda nada. Para publicar un juego aprobado:
1. Guarda su portada en `assets/comunidad/` (630×500 ideal, .webp o .jpg).
2. Añade una entrada al principio de `COMUNIDAD` en `js/comunidad.js` (el formato está explicado al principio del archivo).
3. Actualiza el `?v=` de `comunidad.js` en `comunidad/index.html` y `en/community/index.html`.

## Protección de imágenes

- Las imágenes grandes (`*-grande.webp`, las del visor) y las del kit de prensa (`prensa/img/` y el .zip) llevan marca de agua «© NovaRise Games».
  Si añades imágenes nuevas, márcalas igual antes de subirlas.
- La web bloquea el menú contextual, el arrastre y la pulsación larga sobre las imágenes (`js/main.js` y `css/styles.css`).
- Ninguna medida impide una captura de pantalla; la marca de agua es la protección principal.

## Verla en local

Abre `index.html` en el navegador, o arranca un servidor:

```bash
python3 -m http.server 8000
# y entra en http://localhost:8000
```

## Publicación

La web se publica sola con GitHub Pages desde la rama `main` de este repositorio
(`novarisegames/novarisegames.github.io`). Cada cambio que se sube a `main` aparece en
**https://novarisegames.github.io/** en uno o dos minutos.

- Web: https://novarisegames.github.io/
- Demo: https://novarisegames.github.io/demo/
- Tienda: https://novarisegames.itch.io/reinos-de-leyenda

Para usar un dominio propio (por ejemplo `novarisegames.com`), añádelo en **Settings → Pages → Custom domain**.

## Pendiente

- [x] Portada y retratos de héroes
- [x] Primeras capturas de partida
- [ ] Más capturas (batallas, ciudades), tráiler y logo de NovaRise Games
- [x] Demo jugable gratis
- [x] Compra a través de itch.io (1,99 $)
- [x] Correo de contacto: novarisegames26@gmail.com
- [ ] Boletín propio (opcional; ahora se usa «Seguir en itch.io»)
- [x] Aviso legal y política de privacidad (/aviso-legal/, /privacidad/ y en inglés). La web no usa cookies.
- [x] Versión en inglés (/en/)
- [x] Sección de novedades
- [ ] Dominio propio

## Juegos educativos

Sección en `juegos-educativos/` (ES) y `en/educational-games/` (EN), más una banda en la portada (marcador `<!-- EDU:start -->`).
Se genera con `build_educativos.py` (ejecutar después de `build_juegos.py` y `build_cronomapa.py`).
Para añadir un juego: nueva entrada en la lista `EDU`; cuando no haya más juegos en camino, `SHOW_SOON = False`.

## Planeta Nova

Juego en `planeta-nova/jugar/` (copia del kit web del autor, con las direcciones cambiadas a este dominio) y página en `planeta-nova/` y `en/planeta-nova/`, generada con `build_planeta.py`.
El panel docente (`docente.html`) usa Supabase: añade `https://novarisegames.github.io/planeta-nova/jugar/docente.html` en Authentication › URL Configuration › Redirect URLs.
Orden de construcción: `build_juegos.py` → `build_cronomapa.py` → `build_planeta.py` → `build_educativos.py`.

## CRONOMAPA

Guía didáctica en PDF: `cronomapa/guia-docente.pdf` (fuente HTML en /home/claude/cm/guia/guia-es.html, se renderiza con Playwright). (juego educativo gratis)

- **Juego:** `cronomapa/jugar/` (PWA instalable: `index.html`, `sw.js`, `manifest.webmanifest`, iconos, portadas, `brujula.png`, `musica.mp3`, `privacidad.html`). El juego no lleva GoatCounter ni ningún rastreador.
- **Al actualizar el juego:** sustituye los archivos de `cronomapa/jugar/` y sube el número de versión en `sw.js` (`cronomapa-v17` → `cronomapa-v18`…) para que los móviles descarguen la versión nueva.
- **Páginas:** `cronomapa/` y `en/cronomapa/`, generadas con `build_cronomapa.py` (usa como plantilla la página de Tidebound; ejecutar después de `build_juegos.py`).
- **Imágenes de la web:** `assets/img/cronomapa/` (portadas del carrusel, capturas, imágenes para compartir).
- Aparece en el carrusel (`window.CARRUSEL`, con `gratis:true`), en Proyectos, en Novedades, en los menús «Juegos» y «Demos gratis», en el pie y en el asistente.
