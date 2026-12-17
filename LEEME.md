# Telar · Asistente de investigación — versión 1.2.0

Un desarrollo de Demián Suárez · CONICET – SCyT Chubut – UNPSJB – INSHIS

Contacto: demiansuarez67@gmail.com

Telar integra el análisis de bases de datos y encuestas, textos (crónicas fechadas, notas y documentos), entrevistas y codificación cualitativa en una sola herramienta. Funciona entera en el navegador: **los archivos de cada persona se procesan en su computadora y no se envían a ningún servidor.**

## Qué hay en esta carpeta

| Archivo o carpeta | Para qué sirve |
|---|---|
| `index.html` | La aplicación |
| `manifest.webmanifest`, `sw.js`, `icons/` | Lo que permite instalarla y usarla sin conexión |
| `vendor/` | Librerías incluidas (Excel, gráficos, Word, PDF), para no depender de internet |
| `fonts/` | Tipografías incluidas (no se consulta a Google Fonts) |
| `vendor/leaflet/`, `vendor/mapa/` | Mapa interactivo (Leaflet) y cartografía incluida (Natural Earth), que funcionan sin conexión |
| `vendor/tesseract/` | Motor de OCR (texto desde imágenes) y datos del idioma español. Se descarga solo la primera vez que se usa |
| `sample-project.js` | El proyecto de ejemplo, con datos ficticios |
| `lector-worker.js` | Lee las planillas grandes en segundo plano, para que la app no se congele mientras tanto |
| `guia-de-uso.pdf` | La guía de uso, que se abre desde «Cómo usarla», en la parte inferior de la app |
| `LICENCIAS-DE-TERCEROS.txt` | Licencias de las librerías y tipografías incluidas |

**Importante:** la carpeta tiene que publicarse completa. Si se mueve solo `index.html`, la app no encuentra sus librerías.

## Probarla en tu computadora

Hacé doble clic en `index.html`. Funciona todo, salvo la instalación como aplicación y el uso sin conexión, que solo se activan cuando la app está publicada en internet (por `https`).

## Publicarla en GitHub Pages (gratis)

1. Creá una cuenta en [github.com](https://github.com) si no tenés una.
2. Creá un repositorio nuevo (botón **New**), por ejemplo `telar`. Puede ser público. *Con una cuenta gratuita, GitHub Pages solo funciona con repositorios públicos: el código de la app queda visible, pero los datos de quienes la usan nunca pasan por ahí.*
3. En el repositorio, **Add file → Upload files** y arrastrá **todo el contenido** de esta carpeta (no la carpeta en sí: `index.html` tiene que quedar en la raíz). Confirmá con **Commit changes**.
4. Andá a **Settings → Pages**. En *Source* elegí **Deploy from a branch**, rama `main` y carpeta `/ (root)`. Guardá.
5. En uno o dos minutos la app queda publicada en `https://TU-USUARIO.github.io/telar/`. Esa es la dirección para compartir.

Con la app publicada:

- En Chrome o Edge aparece el botón **📲 Instalar** en el encabezado. En iPhone o iPad: Compartir → **Agregar a inicio**.
- Después de abrirla una vez, funciona sin internet.
- Instalada en Chrome o Edge de escritorio, se puede abrir un `.xlsx`, `.csv`, `.docx` o `.sav` directamente con Telar.

Si más adelante el Instituto ofrece un servidor propio, sirve cualquier hosting estático con `https`: se sube la misma carpeta.

## Lector de PDF con citas (desde la 1.1)

En Bibliografía, el botón **Leer** de cada referencia abre su PDF dentro de Telar. Al seleccionar un fragmento aparece **Guardar cita**: se guardan el texto, la página y la referencia, y la cita sale en APA 7, por ejemplo *(Pérez, 2021, p. 45)*. En «Empieza en p.» se indica qué página impresa corresponde a la página 1 del PDF, para que las citas salgan con la página del libro o la revista.

- El PDF se guarda **en el navegador** (no dentro del archivo .telar), para que el proyecto siga liviano. Las citas sí quedan en el .telar.
- En otra computadora, al tocar Leer se pide elegir el PDF otra vez; Telar reconoce por su huella (SHA-256) si es el mismo archivo y, si no lo es, avisa que las páginas pueden no coincidir.
- Las citas se copian listas para pegar, se buscan, se llevan al informe y se codifican con los códigos del proyecto (en Códigos aparecen como «Citas de bibliografía»).
- Los PDF escaneados (sin texto) se pueden leer, pero para citarlos hay que pasarlos antes por el OCR.

## Lector de Word, páginas web y texto pegado (desde la 1.1)

En Bibliografía, «Subir PDF, Word o página web» acepta .pdf, .docx, .odt, .txt y .html. Para una página web: en el navegador, Ctrl+S y elegir «Página web, solo HTML»; Telar completa título, autor, fecha, sitio y enlace. Si no se guardó la página, «Leer o citar» permite pegar el texto. En estos textos la cita se ubica por sección y párrafo (APA); se puede cambiar por la página de la versión impresa. «Cita a mano» sirve para libros en papel o videos (página, párrafo o minuto). Como con los PDF, el archivo queda solo en el navegador: el proyecto guarda las citas.

## Bibliografía y códigos II (desde la 1.2)

Ideas tomadas de Zotero y Atlas.ti. En Bibliografía: agregar por DOI, ISBN o enlace; importar RIS, BibTeX o CSL JSON; buscar y unir duplicadas; referencias relacionadas; estilos APA 7, Chicago autor-fecha y MLA 9 (project.bibStyle); ficha de lectura (r.fichaNotas); colores en las citas (c.color, nombres en project.citaColors); lectura cómoda en el lector (fondo y tamaño, guardado en el navegador). En Códigos: tabla código-documento, de superposición a código, red de códigos con relaciones (project.codeRelations) y vínculos entre fragmentos (project.fragLinks).

## Versión de prueba (repositorio aparte)

Las versiones nuevas se prueban antes en un segundo repositorio de la misma cuenta de GitHub (por ejemplo «Testeo»), con un aviso permanente de «Versión de prueba». Para que no se mezclen con la oficial, la versión de prueba guarda todo con otros nombres: proyectos en `testeo_acq_app`, preferencias con el prefijo `testeo_` y copia sin conexión en `testeo-<versión>`.

Al pasar una versión de prueba a la oficial hay que cambiar tres cosas:

1. En `index.html`: `APP_CHANNEL = ''` y el número en `APP_VERSION` (por ejemplo `1.1.0`).
2. En `sw.js`: `NS = 'telar'` y el mismo número en `VERSION`.
3. Usar el `manifest.webmanifest` de la oficial (el de prueba se llama «Telar (versión de prueba)»).

## Guardar el proyecto en un archivo (.telar)

Con **💾 Guardar** (o Ctrl+S) todo el proyecto se guarda en un archivo `.telar`, que se abre con **📂 Abrir**. En Chrome y Edge se guarda siempre sobre el mismo archivo y, si se activa, automáticamente mientras se trabaja; en otros navegadores se descarga una copia cada vez. Puede protegerse con contraseña. Las sesiones `.json` exportadas con versiones anteriores también se abren con **📂 Abrir**.

## Formatos que lee

Planillas `.xlsx`, `.xls`, `.ods` y `.csv`; SPSS `.sav`; Stata `.dta` (versiones 8 a 18); documentos `.docx`, `.odt` y `.txt`; imágenes y PDF escaneados (OCR). El informe se descarga en Word (`.docx`), PDF o HTML.

## Texto desde imágenes (OCR)

Las fotos, capturas de pantalla y PDF escaneados se leen con el motor Tesseract, incluido en `vendor/tesseract/`. Se suben desde "Cargar datos", se pegan con Ctrl+V o se abren con el botón **📷 Texto desde imagen (OCR)** de la solapa Textos. Todo se procesa en la computadora. El OCR funciona con la app publicada o instalada; abriendo `index.html` con doble clic, el navegador no permite cargar el motor.

## Configurar el formulario de comentarios

1. Creá un Formulario de Google (o el que prefieras) con las preguntas de abajo.
2. Copiá su enlace para compartir (botón **Enviar** → ícono de enlace).
3. Abrí `index.html` con un editor de texto y buscá, cerca del comienzo del código, la línea:

   ```js
   const FEEDBACK_URL = '';
   ```

   Pegá el enlace entre las comillas y guardá:

   ```js
   const FEEDBACK_URL = 'https://forms.gle/xxxxxxxx';
   ```

4. Volvé a subir `index.html` al repositorio.

Mientras esa línea esté vacía, el botón "Abrir el formulario" de "Informe de problema" explica que el formulario todavía no está configurado.

### Preguntas sugeridas para el formulario

1. ¿Cuál es tu disciplina o área de investigación?
2. ¿Con qué tipo de material trabajaste en Telar? (bases de eventos, encuestas, relatos o crónicas, entrevistas, matrices de codificación, archivos de SPSS, bibliografía)
3. ¿Qué querías hacer y pudiste hacerlo? (sí / en parte / no)
4. ¿Algo no funcionó o dio un resultado que te pareció incorrecto? Si podés, pegá el **Informe de problema** que genera la app (no incluye tus datos).
5. ¿Qué te resultó confuso o difícil de encontrar?
6. ¿Qué función te gustaría que tuviera? (por ejemplo: codificar con otras personas en tiempo real, otras pruebas estadísticas, otros formatos de archivo)
7. ¿La usarías en una investigación real? ¿Qué te falta para hacerlo?
8. En general, del 1 al 5, ¿qué tan útil te resultó?
9. ¿Querés que te avisemos de las próximas versiones? (correo, opcional)

## Publicar una versión nueva

1. En `index.html`, cambiá `APP_VERSION` (por ejemplo, de `'0.9.0'` a `'0.9.1'`).
2. En `sw.js`, cambiá `VERSION` al mismo número.
3. Subí los archivos al repositorio.

**Si cambia la guía de uso:** reemplazá `guia-de-uso.pdf` y cambiá `GUIA_VERSION` en `index.html` y en `sw.js` (por ejemplo, a `'1.0.0'`). Así la app descarga la guía nueva; si `GUIA_VERSION` no cambia, sigue usando la que ya tiene guardada.

Quienes ya tengan la app abierta o instalada ven el aviso **"Hay una versión nueva de Telar — Actualizar"**. Al actualizar, su trabajo se guarda antes de recargar.

## Privacidad

- Los archivos se leen en la computadora de cada persona; nada se sube a ningún servidor.
- Lo que cada persona hace queda guardado solo en su navegador, salvo en **modo privado**, que no guarda datos.
- La única consulta externa es la búsqueda opcional de datos bibliográficos en CrossRef (solo se envía el DOI o el título buscado).
- El **Informe de problema** solo incluye información técnica (versión, navegador, cantidades y tipos de columnas) y se revisa antes de enviarlo.

## Cómo citarla

Suárez, D. (2026). Telar · Asistente de investigación (versión 1.0.0) [Software]. CONICET – SCyT Chubut – UNPSJB – INSHIS. https://demiansuarez67-design.github.io/Telar/

La cita figura también en la pantalla "Acerca de Telar" (con un botón para copiarla), al final de cada informe y del anexo metodológico, y en los paquetes para reproducir en R, SPSS y Stata. Los datos de autoría, cita y licencia están al comienzo del código de `index.html` (`APP_AUTHOR`, `APP_AFFIL`, `APP_CITATION`, `APP_LICENSE`, `APP_PATENT`).

## Licencias

© 2026 Demián Suárez. Todos los derechos reservados. El uso de Telar es gratuito; no se permite copiar, modificar ni redistribuir su código sin autorización.

Las librerías y tipografías incluidas tienen licencias libres (Apache 2.0, MIT, BSD y SIL Open Font License); el detalle está en `LICENCIAS-DE-TERCEROS.txt`.


## Novedades de cada versión

El archivo `novedades.json` contiene la lista de novedades de cada versión. Cuando hay una actualización, Telar la muestra en el aviso que aparece arriba ("Ver novedades"). Con cada versión nueva se agrega su entrada al comienzo de la lista y se sube junto con `index.html` y `sw.js`.
