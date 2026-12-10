# Vigilancia-app · Guardhouse & Facility Access Control

A web application for **facility access and front-desk operations**, recording visits, taxis, calls and cards. **Java 21 and Spring Boot** serve the interface and API from a local Windows JAR backed by **H2** and integrated with **DIGITEK**.

Documentation based on the Vigilancia Java code (JAR 0.5.2). Diagrams show logical connections and functional workflows.

![Vigilancia at a glance](arquitectura.webp)

## Overall flowchart

![Overall flowchart](flujo-general.svg)

```mermaid
flowchart TD
 A[Puesto de control · Navegador] --> B{Iniciar sesión}
 B -->|Windows| C[Identidad integrada]
 B -->|Cuenta local| D[Credenciales locales]
 C --> E[Spring Boot · Resolver perfil]
 D --> E
 E <-->|Permisos y asignaciones| F[(H2)]
 E --> G{Módulo}
 G -->|Visitas| H[Registrar llegada y validar]
 H --> I{Visita abierta con mismo identificador}
 I -->|Sí| J[Solicitar confirmación]
 I -->|No| K[Guardar visita]
 J -->|Confirmar| K
 J -->|Cancelar| H
 K --> L[Marcar entrada] --> M[Marcar salida]
 K -->|Si está habilitado| N[Aviso SMTP]
 K --> O[WebSocket según permisos]
 K --> F
 M --> F
 G -->|Tarjetas| P[Conector DIGITEK] --> Q[(SQL Server)]
 G -->|Taxis, llamadas y catálogos| F
```

## Infrastructure and connections

- **Windows workstation** · Java 21 · Maven · PowerShell. The application is packaged as a JAR and runs on the guardhouse workstation. The browser opens it over loopback.
- **Application and persistence** · Spring Boot 4 · Spring Security · H2. Spring serves the JavaScript modules, applies permissions and stores operations in a local H2 file through JDBC.
- **Card lookups** · DIGITEK · SQL Server · JDBC. A separate JVM queries the legacy SQL Server. Spring calls the connector over local HTTPS and serves card photos with a fallback image.
- **Identity and communications** · Windows SSO · WebSocket · SMTP. Windows validates the integrated identity. WebSocket updates eligible sessions and SMTP sends alerts when configured.

## Functional module catalog

| Module | Source file | Responsibility |
| --- | --- | --- |
| Visits | `VisitasService.java` | Records arrival, check-in and departure. Supports searching, checking who is still inside and detecting matches before creating a visit. |
| Taxis | `TaxiService.java` | Manages taxi service records and lookups. |
| Calls | `LlamadasController.java` | Manages guardhouse call records and lookups. |
| Cards | `TarjetasController.java` | Retrieves DIGITEK reads and manages card records and photos. |
| Users | `UsuarioController.java` | Maintains accounts, profiles, assignments and contact preferences. |
| Destinations | `DestinosController.java` | Maintains destinations selectable when registering a visit. |
| Authorizers | `AutorizadosController.java` | Maintains the authorizer catalog and availability across shifts and absences. |

## Visit workflow

- **Sign in**. Start a session through Windows or with a local account.
- **Record arrival**. Enter the company, visitor name, authorizer and destination.
- **Validate**. Check availability and review matches with open visits.
- **Record check-in**. Record entry and update the visits view.
- **Record departure**. Close the visit and keep the timestamps for later lookup.

## Business and authorization rules

- **Duplicates and authorizers**. An open visit with the same ID or vehicle plate requires explicit confirmation. An inactive authorizer blocks registration and the application shows an alternate when available.
- **Profile-based permissions**. Administrators, guards and read-only users have distinct permissions. Authorizers only see visits linked to their assignments. New Windows identities start as guests.
- **Events after saving**. The application persists the change before broadcasting it. Alert delivery depends on SMTP configuration and recipient preferences.

## Deployment, history and verification

- **Local startup**. Windows startup automation can launch the JAR and DIGITEK connector. Maven embeds web resources in the package.
- **Visit history**. History migration runs as a separate process. Current guardhouse records are stored in H2.
- **Integration verification**. The project includes tests with temporary H2 storage, synthetic DIGITEK tables, a local SMTP mailbox and WebSocket sessions with different profiles.

## Vigilancia at a glance

- [Application architecture](arquitectura.webp) · [Mermaid](arquitectura.mmd)
- [Visit lifecycle](visitas.webp) · [Mermaid](visitas.mmd)
- [Guardhouse operations](operativa.webp) · [Mermaid](operativa.mmd)
- [Cards and DIGITEK](digitek.webp) · [Mermaid](digitek.mmd)
- [Identity and permissions](acceso.webp) · [Mermaid](acceso.mmd)
- [Users and catalogs](catalogos.webp) · [Mermaid](catalogos.mmd)
- [Email alerts and unsubscribe](correo.webp) · [Mermaid](correo.mmd)
- [Live updates](sincronizacion.webp) · [Mermaid](sincronizacion.mmd)
