# Connect English

## Proyecto

Connect English es una PWA móvil instalable para practicar inglés mediante fichas. Su sitio de producción se publica en [Render](https://englishapp-i6jf.onrender.com/). La experiencia incluye búsqueda, filtros, favoritos, traducción bajo demanda y pronunciación individual o continua.

## Catálogo de estudio

| Sección | Fichas |
| --- | ---: |
| Frases originales, agrupadas en 80 categorías | 2.010 |
| Construcción de frases | 300 |
| Tiempos verbales | 600 |
| Vocabulario | 2.000 |
| Preguntas y respuestas | 1.100 |
| **Total** | **6.010** |

Las cuatro últimas secciones proceden del manual A2–B1. Una entrada de vocabulario sin traducción se marca como pendiente.

## Arquitectura

Render sirve `dist` como sitio estático. El navegador carga HTML, JavaScript, Tailwind CSS y los archivos de datos. Web Speech API accede a las voces disponibles en el dispositivo. `localStorage` conserva la posición de cada sección, los favoritos y los ajustes de voz. `IndexedDB` guarda las sesiones para calcular el tiempo acumulado.

[Ver diagrama general](flujo-general-es.svg) · [Descargar Mermaid](flujo-general-es.mmd)

## Módulos funcionales

| Archivo | Módulo | Responsabilidad |
| --- | --- | --- |
| `index.html` | Menú e interfaz móvil | Presenta las cinco secciones, los controles de estudio y el acceso a la instalación. |
| `app.js` | Motor de estudio | Filtra fichas, revela traducciones, gestiona favoritos y retoma cada sección. Integra la Web Speech API para lectura individual y manos libres. |
| `data.js` | Frases por categoría | Contiene 2.010 frases y sus traducciones distribuidas en 80 categorías. |
| `manual-data.js` | Fichas del manual A2–B1 | Contiene 4.000 ejemplos de construcción, tiempos verbales, vocabulario y preguntas con respuestas modelo cuando proceden. |
| `import_manual.py` | Importación de contenido | Transforma el manual Excel en datos JavaScript listos para la aplicación. |
| `usage-timer.js` | Tiempo de estudio | Cuenta la actividad visible o con manos libres y persiste el tiempo acumulado en IndexedDB. |
| `pwa.js` | Instalación y aviso de actualización | Gestiona la instalación disponible en el navegador y ofrece activar la nueva versión descargada. |
| `sw.js` | Caché sin conexión | Precarga interfaz, fuentes, iconos y fichas para servir una versión coherente sin conexión. |
| `build.cjs` | Compilación y versionado | Prepara los recursos públicos en dist y genera la clave de caché a partir de la versión y los archivos publicados. |

## Flujo y distribución

1. El estudiante abre una sección. Puede retomar el avance, empezar de nuevo o seleccionar fichas mediante búsqueda y filtros.
2. Lee o escucha en inglés y revela la traducción en español cuando la necesita. El modo manos libres alterna ambos idiomas y avanza entre fichas.
3. La aplicación conserva el punto de estudio en el dispositivo. El tiempo cuenta mientras está visible o el modo manos libres está activo.
4. La primera carga en línea permite al service worker preparar la interfaz y las fichas para estudiar sin conexión. La disponibilidad de voces depende del navegador y del dispositivo.
5. Node.js prepara `dist` y calcula una clave de caché por versión y contenido. Render publica los archivos estáticos y la interfaz ofrece aplicar las actualizaciones disponibles.

El importador Python genera `manual-data.js` a partir del Excel A2–B1. El Excel, el importador y las pistas MP3 auxiliares se mantienen en el repositorio de la aplicación. La PWA usa las voces del dispositivo para la pronunciación.

## Diagramas editables

- [Arquitectura de la PWA](arquitectura-es.mmd)
- [Cinco secciones de estudio](catalogo-es.mmd)
- [Tarjetas y repaso](tarjetas-es.mmd)
- [Pronunciación y manos libres](pronunciacion-es.mmd)
- [Progreso y tiempo de uso](progreso-es.mmd)
- [Instalación y estudio sin conexión](offline-es.mmd)
- [Del manual a las fichas](contenido-es.mmd)
- [Publicación y actualizaciones](despliegue-es.mmd)
