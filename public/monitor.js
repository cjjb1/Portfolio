window.I18N.es.monitor = {
  "chartTitle": "Curva de velocidad ilustrativa",
  "chartExpand": "Ampliar gráfico",
  "home": "Inicio",
  "back": "Volver al catálogo",
  "contact": "Contacto",
  "cat": "Producción industrial",
  "status": "Aplicación interna",
  "pitch": "Plataforma web de <strong>monitorización de rotativas</strong> que muestra el estado de los trabajos, tiempos de operación y parada, impresiones brutas y netas y velocidad. Integra la captura industrial en <strong>Rust</strong> con <strong>IBM i, MySQL y un visor PHP</strong>.",
  "preview": "Panel operativo",
  "previewDesc": "Captura del monitor de velocidades con la operación, los contadores, el estado y la gráfica de cada rotativa.",
  "previewExpand": "Ampliar captura",
  "arch": "Arquitectura técnica",
  "archDesc": "De las señales de máquina al panel web.",
  "flowTitle": "Diagrama general de flujo",
  "flowDesc": "Recorrido de la telemetría y del contexto de producción, desde la planta hasta el navegador.",
  "gallery": "Colección visual",
  "galleryIntro": "Ocho láminas manuscritas. Cada una incluye un diagrama de flujo y su fuente editable en Mermaid.",
  "sheetsIndex": "Índice de láminas",
  "expand": "Ampliar lámina",
  "flowExpand": "Ampliar diagrama",
  "flow": "Ver diagrama de flujo",
  "editable": "Descargar fuente Mermaid",
  "source": "Las láminas y el gráfico de velocidad usan datos ilustrativos.",
  "presses": "Rotativas monitorizadas",
  "refresh": "Sondeo del panel",
  "windows": "Ventana histórica máxima",
  "doc": "Documentación técnica",
  "docDownload": "Descargar documentación técnica (Markdown)",
  "overview": "<strong>Monitor</strong> separa la adquisición industrial de la consulta web. La aplicación de planta conserva el estado actual y el historial de eventos. El visor reúne esos datos con las referencias del trabajo y los presenta en una vista adaptada a sala y móvil.",
  "topology": "Topología de infraestructura y conexiones",
  "topologyTag": "Arquitectura de integración",
  "modules": "Catálogo de módulos funcionales",
  "modulesTag": "Arquitectura de software",
  "pipeline": "Flujo operativo de producción",
  "pipelineTag": "Ciclo de vida",
  "rules": "Reglas de lectura y visualización",
  "rulesTag": "Lógica operativa",
  "scope": "Operación e integridad de datos",
  "scopeTag": "Alcance del visor",
  "stack": "Stack tecnológico",
  "close": "Cerrar imagen",
  "ctaTitle": "¿Necesitas un panel para tu operación?",
  "ctaDesc": "Monitorización industrial, integración con sistemas de planta y visualización de datos de producción.",
  "pageDescription": "Monitor es un proyecto end-to-end de telemetría y visualización de rotativas industriales mediante Rust, MySQL y PHP.",
  "ctaContact": "Contactar",
  "previous": "Anterior",
  "next": "Siguiente",
  "catalogNav": "Navegación entre proyectos",
  "title-arquitectura": "Arquitectura de extremo a extremo",
  "desc-arquitectura": "Desde la señal de la rotativa hasta el navegador, con SeQeL como capturador industrial y MySQL como punto de intercambio.",
  "title-captura": "Captura de señales y velocidad",
  "desc-captura": "NI-DAQmx recoge el contador y la señal digital de pliego bueno. SeQeL calcula la velocidad instantánea en ventanas de 5 segundos.",
  "title-encargos": "Encargos, pliegos y planificación",
  "desc-encargos": "SeQeL obtiene el encargo y el pliego de IBM i por ODBC. La ficha de máquina muestra operación, formato y previsto junto a la producción.",
  "title-contadores": "Bruto, neto y previsto",
  "desc-contadores": "El bruto recoge las impresiones acumuladas. El neto representa la producción contabilizada como buena y el previsto aporta la referencia del trabajo.",
  "title-estados": "Estados, tiempos y paradas",
  "desc-estados": "Las transiciones se guardan como eventos. El panel resume hora, duración y observaciones de los cambios recientes por máquina.",
  "title-historico": "Curva histórica de velocidad",
  "desc-historico": "PHP combina eventos y muestras de velocidad. El navegador superpone las lecturas en vivo donde hay cobertura y muestra ventanas de 1, 8 o 24 horas.",
  "title-panel": "Panel de producción en vivo",
  "desc-panel": "La API JSON entrega el estado de todas las rotativas en un sondeo. El panel compara la velocidad actual con la requerida cuando existe una referencia.",
  "title-operacion": "Operación y despliegue",
  "desc-operacion": "El capturador Windows se configura por planta. El visor PHP sobre IIS consulta MySQL en modo de solo lectura y puede reconstruir el histórico con eventos si faltan muestras.",
  "infra0Name": "Captura de planta",
  "infra0Desc": "Lee el contador de impresiones y la línea digital de pliego bueno mediante la biblioteca del fabricante.",
  "infra1Name": "SeQeL",
  "infra1Desc": "Interpreta señales, calcula velocidades y cruza el estado con el trabajo y la planificación de IBM i.",
  "infra2Name": "Persistencia operativa",
  "infra2Desc": "Separa el estado actual por máquina de los eventos, las muestras de velocidad y los tickets de producción.",
  "infra3Name": "Visor web",
  "infra3Desc": "Sirve el panel y sus respuestas JSON. Canvas combina muestras en vivo y tramos reconstruidos.",
  "module0Name": "Lectura de máquina",
  "module0Desc": "Abre las tareas NI-DAQmx y obtiene contador y señal digital.",
  "module1Name": "Estado y velocidades",
  "module1Desc": "Procesa cambios de señal, bruto, neto y ventanas de velocidad.",
  "module2Name": "Integración IBM i",
  "module2Desc": "Recupera operación, encargo, pliego, formato y previsto por ODBC.",
  "module3Name": "Eventos y tickets",
  "module3Desc": "Actualiza el estado actual y guarda eventos, anclas de velocidad y tickets.",
  "module4Name": "API del visor",
  "module4Desc": "Agrupa el estado de las máquinas, calcula tramos históricos y consulta la velocidad requerida.",
  "module5Name": "Panel y gráfica",
  "module5Desc": "Sondea la API y pinta series en Canvas con escala por máquina.",
  "step0Name": "Capturar",
  "step0Desc": "Leer contador y línea de pliego bueno.",
  "step1Name": "Interpretar",
  "step1Desc": "Calcular la velocidad y detectar transiciones.",
  "step2Name": "Contextualizar",
  "step2Desc": "Actualizar encargo y planificación de IBM i.",
  "step3Name": "Persistir",
  "step3Desc": "Guardar estado, eventos, muestras y tickets.",
  "step4Name": "Visualizar",
  "step4Desc": "Servir datos JSON y actualizar el panel.",
  "rules0Name": "Gráfica por intervalos",
  "rules0Desc": "El histórico estima impresiones por hora a partir del incremento del contador y del tiempo entre registros. Los reinicios y picos se tratan antes del dibujo.",
  "rules1Name": "Lecturas en vivo",
  "rules1Desc": "El navegador da prioridad a las muestras en vivo donde hay cobertura y guarda hasta seis horas de esas muestras de forma local.",
  "rules2Name": "Velocidad requerida",
  "rules2Desc": "La referencia cruza datos de encargo con el histórico de velocidades medias por cliente, máquina, publicación y pliego.",
  "scope0Name": "Separación de responsabilidades",
  "scope0Desc": "SeQeL escribe los datos de producción. El visor v4 consulta y presenta información en modo de solo lectura.",
  "scope1Name": "Franja histórica",
  "scope1Desc": "Los eventos y las muestras de velocidad se guardan por separado. El visor puede reconstruir el gráfico solo con eventos si la consulta conjunta falla.",
  "scope2Name": "Vigencia de datos",
  "scope2Desc": "La edad de la actualización permite distinguir una lectura reciente de una máquina con datos obsoletos."
};

window.I18N.en.monitor = {
  "chartTitle": "Illustrative speed chart",
  "chartExpand": "Enlarge chart",
  "home": "Home",
  "back": "Back to the catalog",
  "contact": "Contact",
  "cat": "Industrial production",
  "status": "Internal application",
  "pitch": "A <strong>web press monitoring platform</strong> for job status, run and stop durations, gross and net impressions and speed. It connects a <strong>Rust</strong> industrial collector to <strong>IBM i, MySQL and a PHP viewer</strong>.",
  "preview": "Production dashboard",
  "previewDesc": "Screenshot of the speed monitor showing each press's operation, counters, state and chart.",
  "previewExpand": "Enlarge screenshot",
  "arch": "Technical architecture",
  "archDesc": "From machine signals to the web dashboard.",
  "flowTitle": "System flowchart",
  "flowDesc": "Telemetry and production context from the plant to the browser.",
  "gallery": "Visual collection",
  "galleryIntro": "Eight handwritten sheets. Each includes a flowchart and its editable Mermaid source.",
  "sheetsIndex": "Sheet index",
  "expand": "Enlarge sheet",
  "flowExpand": "Enlarge diagram",
  "flow": "View flowchart",
  "editable": "Download Mermaid source",
  "source": "The sheets and speed chart use illustrative data.",
  "presses": "Monitored presses",
  "refresh": "Dashboard polling",
  "windows": "Maximum history window",
  "doc": "Technical documentation",
  "docDownload": "Download technical documentation (Markdown)",
  "overview": "<strong>Monitor</strong> separates industrial acquisition from web viewing. The plant application records current state and event history. The viewer combines that data with job references in a display adapted to wall screens and mobile devices.",
  "topology": "Infrastructure and connections",
  "topologyTag": "Integration architecture",
  "modules": "Functional module catalog",
  "modulesTag": "Software architecture",
  "pipeline": "Production workflow",
  "pipelineTag": "Lifecycle",
  "rules": "Reading and visualization rules",
  "rulesTag": "Operational logic",
  "scope": "Operations and data integrity",
  "scopeTag": "Viewer scope",
  "stack": "Technology stack",
  "close": "Close image",
  "ctaTitle": "Need a dashboard for your operations?",
  "ctaDesc": "Industrial monitoring, plant system integration and production data visualization.",
  "pageDescription": "Monitor is an end-to-end industrial press telemetry and visualization project using Rust, MySQL and PHP.",
  "ctaContact": "Get in touch",
  "previous": "Previous",
  "next": "Next",
  "catalogNav": "Project navigation",
  "title-arquitectura": "End-to-end architecture",
  "desc-arquitectura": "From press signals to the browser, with SeQeL as the industrial collector and MySQL as the exchange point.",
  "title-captura": "Signal and speed acquisition",
  "desc-captura": "NI-DAQmx reads the counter and good-sheet signal. SeQeL calculates instantaneous speed over five-second windows.",
  "title-encargos": "Jobs, sheets and scheduling",
  "desc-encargos": "SeQeL reads jobs and sheets from IBM i over ODBC. The press view shows operation, format and planned quantity alongside production.",
  "title-contadores": "Gross, net and planned output",
  "desc-contadores": "Gross output is the accumulated impression count. Net output counts good production, and planned quantity provides the job target.",
  "title-estados": "States, durations and stops",
  "desc-estados": "Transitions are saved as events. The dashboard summarizes the time, duration and notes for recent changes per press.",
  "title-historico": "Historical speed chart",
  "desc-historico": "PHP combines events and speed samples. The browser overlays live readings where available and offers 1, 8 or 24-hour views.",
  "title-panel": "Live production dashboard",
  "desc-panel": "The JSON API returns the state of all presses in one poll. The dashboard compares current and target speed when a reference exists.",
  "title-operacion": "Operations and deployment",
  "desc-operacion": "The Windows collector is configured per plant. The PHP viewer on IIS reads MySQL and can reconstruct history from events if samples are unavailable.",
  "infra0Name": "Plant acquisition",
  "infra0Desc": "Reads the impression counter and good-sheet digital line through the vendor library.",
  "infra1Name": "SeQeL",
  "infra1Desc": "Interprets signals, calculates speeds and matches machine state with IBM i job and scheduling data.",
  "infra2Name": "Operational storage",
  "infra2Desc": "Stores current state per press separately from events, speed samples and production tickets.",
  "infra3Name": "Web viewer",
  "infra3Desc": "Serves the dashboard and JSON responses. Canvas combines live samples with reconstructed intervals.",
  "module0Name": "Press acquisition",
  "module0Desc": "Opens NI-DAQmx tasks and reads the counter and digital signal.",
  "module1Name": "State and speeds",
  "module1Desc": "Processes signal changes, gross and net counts, and speed windows.",
  "module2Name": "IBM i integration",
  "module2Desc": "Retrieves operation, job, sheet, format and planned output via ODBC.",
  "module3Name": "Events and tickets",
  "module3Desc": "Updates current state and stores events, speed anchors and tickets.",
  "module4Name": "Viewer API",
  "module4Desc": "Groups press status, reconstructs historical intervals and looks up target speed.",
  "module5Name": "Dashboard and chart",
  "module5Desc": "Polls the API and draws Canvas speed series using a per-press scale.",
  "step0Name": "Capture",
  "step0Desc": "Read the counter and good-sheet line.",
  "step1Name": "Interpret",
  "step1Desc": "Calculate speed and detect transitions.",
  "step2Name": "Add context",
  "step2Desc": "Refresh job and scheduling data from IBM i.",
  "step3Name": "Store",
  "step3Desc": "Store state, events, samples and tickets.",
  "step4Name": "Display",
  "step4Desc": "Serve JSON data and update the dashboard.",
  "rules0Name": "Interval-based chart",
  "rules0Desc": "The historical series estimates impressions per hour from counter increments and elapsed time. Resets and spikes are handled before drawing.",
  "rules1Name": "Live readings",
  "rules1Desc": "The browser prioritizes live samples where coverage exists and stores up to six hours of those samples locally.",
  "rules2Name": "Target speed",
  "rules2Desc": "The reference matches job data with historical average speed by customer, press, publication and sheet.",
  "scope0Name": "Separation of responsibilities",
  "scope0Desc": "SeQeL writes production data. The v4 viewer reads and presents it.",
  "scope1Name": "Historical coverage",
  "scope1Desc": "Events and speed samples are stored separately. The viewer can reconstruct the chart from events alone if the combined query fails.",
  "scope2Name": "Data freshness",
  "scope2Desc": "The age of the last update distinguishes fresh readings from stale press data."
};

const monitorDialog = document.getElementById('lightbox');
if (document.body.dataset.page === 'monitor' && monitorDialog) {
  const language = () => document.documentElement.lang === 'en' ? 'en' : 'es';
  const localizedAssets = document.querySelectorAll('[data-monitor-file]');
  const syncMonitorAssets = () => {
    const lang = language();
    document.querySelector('meta[name="description"]').content = window.I18N[lang].monitor.pageDescription;
    localizedAssets.forEach(element => {
      const file = element.dataset.monitorFile.replace(/\.([a-z]+)$/, `-${lang}.$1`);
      element.setAttribute(element.tagName === 'IMG' ? 'src' : 'href', `images/projects/monitor/${file}`);
    });
  };
  syncMonitorAssets();
  new MutationObserver(syncMonitorAssets).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['lang']
  });

  const closeButton = monitorDialog.querySelector('.lightbox-close');
  const openOriginal = monitorDialog.querySelector('#lightbox-download');
  const dialogImage = monitorDialog.querySelector('#lightbox-img');
  let trigger;

  document.querySelectorAll('[data-monitor-zoom]').forEach(link => {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      trigger = link;
      const key = link.dataset.monitorZoom.split('.')[1];
      const title = window.I18N[language()].monitor[key];
      openLightbox(link.getAttribute('href'), title);
      dialogImage.alt = title;
      closeButton.focus();
    });
  });

  new MutationObserver(() => {
    if (!monitorDialog.classList.contains('active') && trigger) {
      trigger.focus();
      trigger = undefined;
    }
  }).observe(monitorDialog, { attributes: true, attributeFilter: ['class'] });

  monitorDialog.addEventListener('keydown', event => {
    if (event.key !== 'Tab') return;
    event.preventDefault();
    (document.activeElement === closeButton ? openOriginal : closeButton).focus();
  });
}
