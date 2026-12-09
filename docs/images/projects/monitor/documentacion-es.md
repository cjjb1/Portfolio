# Monitor · Documentación técnica

**Monitor** separa la adquisición industrial de la consulta web. La aplicación de planta conserva el estado actual y el historial de eventos. El visor reúne esos datos con las referencias del trabajo y los presenta en una vista adaptada a sala y móvil.

## Topología de infraestructura y conexiones

- **Captura de planta** (NI-DAQmx · Windows). Lee el contador de impresiones y la línea digital de pliego bueno mediante la biblioteca del fabricante.

- **SeQeL** (Rust · IBM i · ODBC). Interpreta señales, calcula velocidades y cruza el estado con el trabajo y la planificación de IBM i.

- **Persistencia operativa** (MySQL). Separa el estado actual por máquina de los eventos, las muestras de velocidad y los tickets de producción.

- **Visor web** (IIS · PHP · JavaScript). Sirve el panel y sus respuestas JSON. Canvas combina muestras en vivo y tramos reconstruidos.

## Catálogo de módulos funcionales

| Módulo | Archivo | Responsabilidad |
| --- | --- | --- |
| Lectura de máquina | `daqmx.rs` | Abre las tareas NI-DAQmx y obtiene contador y señal digital. |
| Estado y velocidades | `maquina.rs` | Procesa cambios de señal, bruto, neto y ventanas de velocidad. |
| Integración IBM i | `as400.rs` | Recupera operación, encargo, pliego, formato y previsto por ODBC. |
| Eventos y tickets | `mysql.rs` | Actualiza el estado actual y guarda eventos, anclas de velocidad y tickets. |
| API del visor | `monitor_v4.php` | Agrupa el estado de las máquinas, calcula tramos históricos y consulta la velocidad requerida. |
| Panel y gráfica | `monitor_v4.js` | Sondea la API y pinta series en Canvas con escala por máquina. |

## Flujo operativo de producción

1. **Capturar.** Leer contador y línea de pliego bueno.

2. **Interpretar.** Calcular la velocidad y detectar transiciones.

3. **Contextualizar.** Actualizar encargo y planificación de IBM i.

4. **Persistir.** Guardar estado, eventos, muestras y tickets.

5. **Visualizar.** Servir datos JSON y actualizar el panel.

![Diagrama general de flujo](flujo-general-es.svg)

[Descargar fuente Mermaid](flujo-general-es.mmd)

## Contrato de datos

- `contadores` conserva el estado más reciente por rotativa, con velocidad, impresiones brutas y netas y previsión.

- `logseqel` almacena transiciones con fecha, máquina, contadores y observaciones.

- `logseqel_muestras` guarda las anclas de velocidad separadas de los eventos operativos.

- El visor PHP sirve `estado` e `historial` por POST y completa el estado con datos del encargo y velocidades medias históricas.

## Reglas de lectura y visualización

- **Gráfica por intervalos.** El histórico estima impresiones por hora a partir del incremento del contador y del tiempo entre registros. Los reinicios y picos se tratan antes del dibujo.

- **Lecturas en vivo.** El navegador da prioridad a las muestras en vivo donde hay cobertura y guarda hasta seis horas de esas muestras de forma local.

- **Velocidad requerida.** La referencia cruza datos de encargo con el histórico de velocidades medias por cliente, máquina, publicación y pliego.

## Operación e integridad de datos

- **Separación de responsabilidades.** SeQeL escribe los datos de producción. El visor v4 consulta y presenta información en modo de solo lectura.

- **Franja histórica.** Los eventos y las muestras de velocidad se guardan por separado. El visor puede reconstruir el gráfico solo con eventos si la consulta conjunta falla.

- **Vigencia de datos.** La edad de la actualización permite distinguir una lectura reciente de una máquina con datos obsoletos.

## Colección visual

- [Arquitectura de extremo a extremo](./arquitectura-sketchnote.webp). Desde la señal de la rotativa hasta el navegador, con SeQeL como capturador industrial y MySQL como punto de intercambio.

- [Captura de señales y velocidad](./captura-sketchnote.webp). NI-DAQmx recoge el contador y la señal digital de pliego bueno. SeQeL calcula la velocidad instantánea en ventanas de 5 segundos.

- [Encargos, pliegos y planificación](./encargos-sketchnote.webp). SeQeL obtiene el encargo y el pliego de IBM i por ODBC. La ficha de máquina muestra operación, formato y previsto junto a la producción.

- [Bruto, neto y previsto](./contadores-sketchnote.webp). El bruto recoge las impresiones acumuladas. El neto representa la producción contabilizada como buena y el previsto aporta la referencia del trabajo.

- [Estados, tiempos y paradas](./estados-sketchnote.webp). Las transiciones se guardan como eventos. El panel resume hora, duración y observaciones de los cambios recientes por máquina.

- [Curva histórica de velocidad](./historico-sketchnote.webp). PHP combina eventos y muestras de velocidad. El navegador superpone las lecturas en vivo donde hay cobertura y muestra ventanas de 1, 8 o 24 horas.

- [Panel de producción en vivo](./panel-sketchnote.webp). La API JSON entrega el estado de todas las rotativas en un sondeo. El panel compara la velocidad actual con la requerida cuando existe una referencia.

- [Operación y despliegue](./operacion-sketchnote.webp). El capturador Windows se configura por planta. El visor PHP sobre IIS consulta MySQL en modo de solo lectura y puede reconstruir el histórico con eventos si faltan muestras.

Las láminas y el gráfico de velocidad usan datos ilustrativos.
