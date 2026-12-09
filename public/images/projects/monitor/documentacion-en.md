# Monitor · Technical documentation

**Monitor** separates industrial acquisition from web viewing. The plant application records current state and event history. The viewer combines that data with job references in a display adapted to wall screens and mobile devices.

## Infrastructure and connections

- **Plant acquisition** (NI-DAQmx · Windows). Reads the impression counter and good-sheet digital line through the vendor library.

- **SeQeL** (Rust · IBM i · ODBC). Interprets signals, calculates speeds and matches machine state with IBM i job and scheduling data.

- **Operational storage** (MySQL). Stores current state per press separately from events, speed samples and production tickets.

- **Web viewer** (IIS · PHP · JavaScript). Serves the dashboard and JSON responses. Canvas combines live samples with reconstructed intervals.

## Functional module catalog

| Module | Source file | Responsibility |
| --- | --- | --- |
| Press acquisition | `daqmx.rs` | Opens NI-DAQmx tasks and reads the counter and digital signal. |
| State and speeds | `maquina.rs` | Processes signal changes, gross and net counts, and speed windows. |
| IBM i integration | `as400.rs` | Retrieves operation, job, sheet, format and planned output via ODBC. |
| Events and tickets | `mysql.rs` | Updates current state and stores events, speed anchors and tickets. |
| Viewer API | `monitor_v4.php` | Groups press status, reconstructs historical intervals and looks up target speed. |
| Dashboard and chart | `monitor_v4.js` | Polls the API and draws Canvas speed series using a per-press scale. |

## Production workflow

1. **Capture.** Read the counter and good-sheet line.

2. **Interpret.** Calculate speed and detect transitions.

3. **Add context.** Refresh job and scheduling data from IBM i.

4. **Store.** Store state, events, samples and tickets.

5. **Display.** Serve JSON data and update the dashboard.

![System flowchart](flujo-general-en.svg)

[Download Mermaid source](flujo-general-en.mmd)

## Data contract

- `contadores` holds the latest snapshot per press, including current speed, gross and net impressions and planned quantity.

- `logseqel` stores state transitions with timestamp, press, counters and notes.

- `logseqel_muestras` stores speed anchors separately from operational events.

- The PHP viewer serves `estado` and `historial` through POST and supplements the current state from job metadata and historical average speeds.

## Reading and visualization rules

- **Interval-based chart.** The historical series estimates impressions per hour from counter increments and elapsed time. Resets and spikes are handled before drawing.

- **Live readings.** The browser prioritizes live samples where coverage exists and stores up to six hours of those samples locally.

- **Target speed.** The reference matches job data with historical average speed by customer, press, publication and sheet.

## Operations and data integrity

- **Separation of responsibilities.** SeQeL writes production data. The v4 viewer reads and presents it.

- **Historical coverage.** Events and speed samples are stored separately. The viewer can reconstruct the chart from events alone if the combined query fails.

- **Data freshness.** The age of the last update distinguishes fresh readings from stale press data.

## Visual collection

- [End-to-end architecture](./arquitectura-sketchnote.webp). From press signals to the browser, with SeQeL as the industrial collector and MySQL as the exchange point.

- [Signal and speed acquisition](./captura-sketchnote.webp). NI-DAQmx reads the counter and good-sheet signal. SeQeL calculates instantaneous speed over five-second windows.

- [Jobs, sheets and scheduling](./encargos-sketchnote.webp). SeQeL reads jobs and sheets from IBM i over ODBC. The press view shows operation, format and planned quantity alongside production.

- [Gross, net and planned output](./contadores-sketchnote.webp). Gross output is the accumulated impression count. Net output counts good production, and planned quantity provides the job target.

- [States, durations and stops](./estados-sketchnote.webp). Transitions are saved as events. The dashboard summarizes the time, duration and notes for recent changes per press.

- [Historical speed chart](./historico-sketchnote.webp). PHP combines events and speed samples. The browser overlays live readings where available and offers 1, 8 or 24-hour views.

- [Live production dashboard](./panel-sketchnote.webp). The JSON API returns the state of all presses in one poll. The dashboard compares current and target speed when a reference exists.

- [Operations and deployment](./operacion-sketchnote.webp). The Windows collector is configured per plant. The PHP viewer on IIS reads MySQL and can reconstruct history from events if samples are unavailable.

The sheets and dashboard preview use illustrative data.
