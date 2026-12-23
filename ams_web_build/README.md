# AMS Corporate — Web nueva

Contenido y maquetación completos para el rediseño de amscorporate.es.

## Archivos incluidos

**Páginas HTML (13 archivos):**
- `index.html` — Home
- `reestructuracion.html` — Servicio: Reestructuración
- `insolvencia.html` — Servicio: Insolvencia
- `informes-periciales.html` — Servicio: Informes periciales
- `asesoramiento-financiero.html` — Servicio: Asesoramiento financiero
- `experiencia.html` — Página de detalle de operaciones (no está en el menú principal; se accede desde el enlace "Ver detalle de nuestra experiencia" en la home y desde equipo.html)
- `equipo.html` — Fichas del equipo profesional
- `analisis.html` — Sección de blog: "Casos destacados" (con datos reales tomados de experiencia.html) + aviso de "Próximamente" para los artículos técnicos
- `contacto.html` — Contacto y formulario (con checkbox de consentimiento RGPD y honeypot antispam)
- `aviso-legal.html` — **Nueva.** Adaptada del aviso legal publicado en la web actual
- `politica-privacidad.html` — **Nueva.** Adaptada de la política de privacidad publicada en la web actual
- `politica-de-cookies.html` — **Nueva.** Adaptada de la política de cookies publicada en la web actual

**Recursos:**
- `styles.css` — Hoja de estilos común (actualizada: banner de cookies, columna Legal en el footer, skip-link, avatares de equipo, casos destacados, checkbox RGPD)
- `logo.png` — Logotipo institucional
- `favicon-16/32/48/180/192/512.png` — **Nuevos.** Generados a partir del logo sobre fondo navy
- `og-image.png` — **Nueva.** Imagen para vista previa al compartir en redes/WhatsApp (1200×630)
- `robots.txt` — **Nuevo.** Permite el rastreo completo + referencia al sitemap
- `sitemap.xml` — **Nuevo.** Listado de las 13 páginas

## Cambios de esta revisión (17/09/2026)

Todo lo siguiente se añadió a partir de la comparación con la web publicada (amscorporate.es):

1. **Formulario de contacto**: sigue sin backend (eso se conecta en WordPress, ver más abajo), pero ahora incluye checkbox de consentimiento RGPD obligatorio, campo honeypot antispam oculto, y una nota con la site key pública de reCAPTCHA v2 que ya usa la web actual, por si se quiere reutilizar.
2. **SEO técnico**: Open Graph, Twitter Cards, `<link rel="canonical">` y JSON-LD (`LegalService`) en todas las páginas — la web actual no tenía nada de esto.
3. **Favicon**: generado a partir del logotipo (la web actual sí tenía uno propio; esta versión no lo tenía).
4. **Páginas legales**: Aviso legal, Política de privacidad y Política de cookies — la web nueva no las tenía, aunque la web actual sí las publica. Los textos son una adaptación de los que ya están en amscorporate.es, con la fecha y algunos matices por revisar (ver aviso dentro de cada página).
   - ⚠️ **Importante**: la política de privacidad vigente identifica a la empresa como "AMS Corporate Strategy Services, S.L." (sin "P."), mientras que esta web nueva usa "S.L.P." en todas las páginas. He mantenido "S.L.P." por consistencia con el resto del sitio, pero **hay que confirmar con el asesor jurídico cuál es la forma societaria correcta** antes de publicar.
5. **Cookies**: banner propio (aceptar/rechazar, guardado en `localStorage`) ya que esta versión estática no tiene backend de WordPress. La web actual usa CookieYes; al integrar en WordPress, sustituir este banner por el plugin definitivo y ajustar el texto de `politica-de-cookies.html` en consecuencia. No se ha añadido Google Analytics porque la web actual tampoco lo tiene.
6. **Análisis**: la sección vacía ("Próximamente") ahora incluye una cuadrícula de "Casos destacados" con 3 operaciones reales (mismos datos que experiencia.html) para que la página no se vea vacía mientras no haya artículos.
7. **Accesibilidad**: añadido skip-link ("Ir al contenido principal") para navegación por teclado/lector de pantalla.
8. **Equipo**: avatares con iniciales (no hay fotos reales todavía) y enlace a la página de Experiencia.
9. **LinkedIn**: enlazado en el footer de todas las páginas y en el texto de analisis.html (URL: https://es.linkedin.com/company/amscorporate).
10. **Footer**: cuarta columna "Legal" con los tres documentos legales; el copyright ahora se genera con JavaScript (`new Date().getFullYear()`) en vez de estar fijado en "2026".
11. **Testimonios/casos de cliente con nombre**: deliberadamente NO se han añadido citas ni logos de clientes — pendiente de que el despacho aporte contenido real y autorizado.
12. **robots.txt**: ⚠️ la web actual tiene un `robots.txt` que bloquea a todos los rastreadores excepto Googlebot, Bingbot y MSNbot (`User-agent: *` → `Disallow: /`). Es casi con toda seguridad un error heredado que perjudica el SEO (bloquea rastreadores modernos, herramientas de terceros, previsualizaciones de redes sociales, etc.). El `robots.txt` de esta carpeta permite el rastreo completo; conviene corregir también el de la web en producción.

## Notas para la integración en WordPress

1. **Estructura de navegación.** Menú principal: Inicio · Servicios (con submenú de las 4 áreas) · Equipo · Análisis · Contacto. La página de Experiencia queda fuera del menú principal por decisión editorial. Las 3 páginas legales van enlazadas solo desde el footer (comportamiento estándar).

2. **Formulario de contacto.** El formulario de `contacto.html` no está conectado a ningún backend. Debe conectarse mediante el plugin de formularios de WordPress (Contact Form 7, WPForms o similar) o al gestor de correo del hosting. Revisar si se reutiliza la site key de reCAPTCHA indicada en el comentario del formulario.

3. **Tipografías.** Usa Google Fonts (Cormorant Garamond + Source Sans 3), cargadas desde `<link>` en el `<head>` de cada página.

4. **Paleta de colores.** Definida como variables CSS al inicio de `styles.css`. Los tonos principales están tomados del logotipo institucional (azul marino y granate).

5. **Responsive.** Todas las páginas son responsive. Puntos de ruptura en 900px y 720px.

6. **Blog (analisis.html).** Ahora muestra "Casos destacados" + "Próximamente". Cuando haya artículos publicados, sustituir ambos bloques por un listado de tarjetas de artículos.

7. **Sección Cifras (home).** Los datos son: +100 operaciones, +1.000 M€ de pasivo agregado, 11 plazas judiciales, 23 años de trayectoria. Actualizar cuando corresponda.

8. **Cookies/Analytics.** Sustituir el banner propio por el plugin de cookies que se use en WordPress (la web actual usa CookieYes) y añadir Google Analytics/GA4 si se decide instalarlo — actualmente no hay analítica en ninguna versión de la web.

9. **Canonical/OG URLs.** Apuntan a `https://www.amscorporate.es/<archivo>.html` como marcador de posición. Cuando WordPress asigne las URLs definitivas (la web actual usa slugs como `/reestructuraciones/`, `/afinanciero/`, etc.), actualizar `canonical`, `og:url`, `sitemap.xml` y el JSON-LD.

## Notas para el mantenimiento

Los textos han sido cerrados con Izaskun Villar. Cualquier modificación debe validarse antes con ella o con el Socio Director.

Los textos legales (aviso-legal.html, politica-privacidad.html, politica-de-cookies.html) son una adaptación de los publicados en la web actual y deben revisarse con el asesor jurídico antes de publicarse, en particular la forma societaria (S.L. vs S.L.P.) y la fecha de última actualización.

## Vídeo de fondo fijo (home)
- La home usa dos bandas con vídeo fijo (`video/hero.mp4`, `video/cifras.mp4`) y el texto se desplaza por encima.
- Los clips actuales son PROVISIONALES, generados con IA (Dreamina). Para sustituirlos por vídeo real basta con reemplazar esos dos archivos (y los `*-poster.jpg`) manteniendo los nombres. Recomendado: H.264, 1280x720 o similar, 30 fps, sin audio, < 3 MB.
- En móvil y con "reducir movimiento" activado el efecto fijo se desactiva y el vídeo queda como fondo normal / imagen estática.
- Antes de publicar, decidir si se mantienen clips sintéticos con personas que no son del despacho.

## Auditoría SEO (informe de Iñigo Ibargutxi, oct. 2026): qué se ha aplicado
- Títulos y meta descripciones nuevos en las 9 páginas (con "Bilbao" y la expresión clave), también en Open Graph/Twitter.
- Subtítulos (H2) con palabras clave en todas las páginas de servicio, equipo, experiencia y contacto; jerarquía H1>H2>H3 sin saltos en las páginas puntuadas. Los H4 decorativos de portada y experiencia ya no son encabezados.
- Reestructuración: apartados propios para experto (art. 679), asesoramiento al deudor y al acreedor. Informes periciales: nuevo apartado "Ratificación y defensa del informe en sala". **Estos textos son breves y se basan en lo ya publicado: Alfonso debe validarlos.**
- Datos estructurados JSON-LD: portada (sitio + despacho), servicios, migas de pan, equipo (4 personas), contacto. Región "Bizkaia". No se incluye "foundingDate" hasta confirmar el año.
- URLs limpias (sin .html). Enlaces, canónicas, og:url y sitemap actualizados. Al abrir los HTML con doble clic en local, los enlaces entre páginas ya no funcionan; usar un servidor (Netlify, WordPress).
- sitemap.xml: sin páginas legales ni Análisis, con fecha real.
- `_redirects` (Netlify): /servicios, /reestructuraciones, /afinanciero, /ams-equipo y las URLs con .html. En WordPress hay que crear las mismas redirecciones 301 (plugin Redirection o similar). Faltan por revisar en Search Console otras URLs antiguas con tráfico.
- Fotos del equipo: WebP con respaldo PNG, dimensiones, carga diferida y alt con el cargo.
- Análisis: marcada `noindex` y fuera del sitemap hasta que haya artículos publicados.

### Pendiente (depende del despacho)
- Confirmado por Izaskun (18/12/2026): teléfono 944 23 37 00, "desde 2002" (24 años) y 13 plazas judiciales (se añaden Bergara y Zaragoza a la lista de Experiencia).
- Siguen sin cerrar: número de concursos como administrador (175/150/100), "1990" frente a 2002 en el documento de Alfonso, y el pasivo "+1.000 M€" sin respaldo.
- Microempresas, autónomos y personas físicas: decidir si se ofrecen como servicio antes de crear su página.
- Los 11 artículos del blog (validación jurídica de Alfonso) y páginas nuevas (acreedores, despachos de abogados, preconcurso, venta de unidad productiva...).
- Proteger el entorno de pruebas (contraseña o noindex en el hosting) y retirar la protección al lanzar.
- Probar el envío real del formulario, instalar Search Console y Analytics antes del cambio y pasar PageSpeed.

## Notas sobre las páginas legales (retiradas del texto visible)
- **aviso-legal.html**: este texto adapta el aviso legal publicado actualmente en amscorporate.es. Antes de publicarlo, confirmad con el asesor jurídico del despacho la denominación social exacta (la política de privacidad vigente usa "AMS Corporate Strategy Services, S.L.", sin "P.", mientras que esta web nueva usa "S.L.P." en todas las páginas) y el CIF.
- **politica-privacidad.html**: este texto adapta la política de privacidad publicada actualmente en amscorporate.es (última actualización 15/12/2022 en la web vigente). Antes de publicarla, revisadla con el asesor jurídico del despacho: conviene actualizar la fecha, confirmar la denominación social y el CIF, y valorar si las finalidades de tratamiento siguen reflejando el uso real de los datos.
- **politica-de-cookies.html**: este texto adapta la política de cookies publicada actualmente en amscorporate.es. La web actual usa el plugin CookieYes (categorías: necesarias, funcionales, analíticas y publicitarias) sobre WordPress; esta versión estática no incluye analítica ni cookies de publicidad — solo el banner de aviso y la categoría "necesarias" que gestiona su propia preferencia. Cuando se integre en WordPress con el plugin de cookies definitivo, sustituir este texto por el que genere dicho plugin.

## Página nueva: microempresas-personas-fisicas (23/12/2026)
- Texto conservador, solo con referencias que el informe SEO daba por confirmadas (Libro tercero TRLC, deber de solicitar el concurso en dos meses, art. 5). **Alfonso debe validarlo antes de publicar.**
- Enlazada desde el menú Servicios, el pie de página, la página Insolvencia y el sitemap.

## Páginas nuevas (23/12/2026): asesoramiento-acreedor y despachos-de-abogados
- Textos construidos solo con lo ya publicado en la web (IBR, recuperabilidad, operación de asesoramiento a acreedor, colaboración con el asesor jurídico, ratificación en sala). **Alfonso debe validarlos.**
- Enlazadas desde el menú Servicios, el pie, Reestructuración, Informes periciales, el sitemap y la nueva sección de la portada "Para empresas, acreedores y despachos de abogados".

## Visión 360 (23/12/2026)
- Nueva página /por-que-ams-corporate (texto basado en lo que describe el informe SEO y la web; Alfonso debe validarlo), enlazada desde la portada, el pie y con una frase de remate en cada página de servicio.

## Equipo y cifras (23/12/2026)
- Biografías ampliadas en /equipo (formación, trayectoria, cargos), a partir del CV de Alfonso Gómez Bilbao (22/12/2026) y de las presentaciones 2026.
- Cifras actualizadas: "+200" procedimientos concursales (CV: 223 designaciones como administrador concursal; presentaciones: 200+).
- Plazas judiciales: 12 (confirmado por Izaskun 23/12/2026; sin Bergara). Distinto del "ámbito de actuación" (20 provincias, 11 CCAA), que ahora aparece como bloque aparte en Experiencia.
- No publicados a propósito: móvil de Alfonso, Anexo 1 (relación de concursos) y nombres de clientes de "Transacciones destacadas" de las presentaciones (confidencialidad).

## Blog: 3 primeros artículos (23/12/2026)
- /que-es-la-insolvencia, /deber-de-solicitar-el-concurso, /como-presentar-un-concurso-de-acreedores (temas 1, 2 y 3 del informe SEO). Listados en /analisis.
- **Llevan `noindex` (y /analisis también) hasta que Alfonso valide el texto jurídico.** Para publicarlos: quitar la línea `<meta name="robots" content="noindex, follow">` de esas 4 páginas y añadir las 3 URLs (y /analisis) a sitemap.xml.
- Referencias legales usadas: art. 2 TRLC (insolvencia actual/inminente), art. 5 (dos meses), art. 585 (probabilidad). A validar por Alfonso: "dos años" en probabilidad de insolvencia, competencia del juzgado (centro de intereses principales), contenido de la memoria y que se menciona la calificación sin citar artículos.
- Autor mostrado: "AMS Corporate" y fecha 23/12/2026 (cambiar si se prefiere firmar con nombre).

## Ampliación de textos de servicio (23/12/2026)
- Reescritas con párrafos desarrollados (a partir de las presentaciones 2026): Reestructuración, Insolvencia, Informes periciales, Asesoramiento financiero, Microempresas/personas físicas, Acreedores, Despachos de abogados y Por qué AMS Corporate.
- Microempresas: el contenido explicativo (procedimiento simplificado, buena fe en la exoneración, plan de continuación/liquidación) es general y sin citar artículos; Alfonso debe validarlo.
