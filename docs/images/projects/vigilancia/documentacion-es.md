# Vigilancia-app · Puesto de Control & Accesos

Aplicación web de **control de accesos y recepción** para registrar visitas, taxis, llamadas y tarjetas. **Java 21 y Spring Boot** sirven la interfaz y la API desde un JAR local en Windows, con persistencia en **H2** e integración con **DIGITEK**.

Documentación elaborada a partir del código de Vigilancia Java (JAR 0.5.2). Los diagramas muestran conexiones lógicas y flujos funcionales.

![Vigilancia, de un vistazo](arquitectura.webp)

## Diagrama general de flujo

![Diagrama general de flujo](flujo-general.svg)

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

## Topología de infraestructura y conexiones

- **Puesto Windows** · Java 21 · Maven · PowerShell. La aplicación se empaqueta como JAR y se ejecuta en el equipo del puesto. El navegador abre la interfaz mediante loopback.
- **Aplicación y persistencia** · Spring Boot 4 · Spring Security · H2. Spring sirve los módulos JavaScript, aplica los permisos y conserva las operaciones en un fichero H2 mediante JDBC.
- **Lecturas de tarjetas** · DIGITEK · SQL Server · JDBC. Una JVM independiente realiza las consultas al SQL Server heredado. Spring llama al conector por HTTPS local y sirve las fotos con una imagen de reserva.
- **Identidad y comunicaciones** · Windows SSO · WebSocket · SMTP. Windows valida la identidad integrada. WebSocket actualiza sesiones habilitadas y SMTP entrega avisos cuando está configurado.

## Catálogo de módulos funcionales

| Módulo | Código de referencia | Función |
| --- | --- | --- |
| Visitas | `VisitasService.java` | Registra llegada, entrada y salida. Permite buscar visitas, consultar quién sigue dentro y detectar coincidencias antes del alta. |
| Taxis | `TaxiService.java` | Gestiona el registro y la consulta de servicios de taxi. |
| Llamadas | `LlamadasController.java` | Gestiona la anotación y la consulta de llamadas del puesto. |
| Tarjetas | `TarjetasController.java` | Consulta las lecturas de DIGITEK y gestiona el registro y las fotos de tarjetas. |
| Usuarios | `UsuarioController.java` | Mantiene cuentas, perfiles, asignaciones y preferencias de contacto. |
| Destinos | `DestinosController.java` | Mantiene los destinos seleccionables al registrar una visita. |
| Autorizados | `AutorizadosController.java` | Mantiene el catálogo de autorizantes y su disponibilidad por turnos y ausencias. |

## Flujo operativo de una visita

- **Identificar**. Abrir sesión con Windows o con una cuenta local.
- **Registrar llegada**. Indicar empresa, nombre, autorizante y destino.
- **Validar**. Comprobar la disponibilidad y revisar coincidencias con visitas abiertas.
- **Registrar entrada**. Marcar el acceso y actualizar la vista de visitas.
- **Registrar salida**. Cerrar el paso y conservar las marcas para su consulta.

## Reglas de negocio y autorización

- **Duplicados y autorizantes**. Una visita abierta con el mismo DNI o matrícula requiere confirmación explícita. Si el autorizante está de baja, el registro se bloquea y se indica el alternativo cuando existe.
- **Permisos por perfil**. Administración, vigilancia y consulta tienen permisos distintos. El perfil de autorización solo ve las visitas asociadas a sus asignaciones. Las identidades Windows nuevas comienzan como invitadas.
- **Eventos tras guardar**. La aplicación persiste el cambio antes de difundirlo. La entrega de avisos depende de la configuración SMTP y de las preferencias del destinatario.

## Despliegue, histórico y verificación

- **Arranque local**. El arranque automatizado en Windows puede iniciar el JAR y el conector DIGITEK. Maven incorpora los recursos web al paquete.
- **Histórico de visitas**. La migración del histórico se ejecuta como proceso independiente. El registro operativo actual se guarda en H2.
- **Verificación de integraciones**. El proyecto incluye pruebas con H2 temporal, tablas de DIGITEK sintéticas, buzón SMTP local y sesiones WebSocket de distintos perfiles.

## Vigilancia, de un vistazo

- [Arquitectura de la aplicación](arquitectura.webp) · [Mermaid](arquitectura.mmd)
- [Ciclo de una visita](visitas.webp) · [Mermaid](visitas.mmd)
- [Operativa del puesto](operativa.webp) · [Mermaid](operativa.mmd)
- [Tarjetas y DIGITEK](digitek.webp) · [Mermaid](digitek.mmd)
- [Identidad y permisos](acceso.webp) · [Mermaid](acceso.mmd)
- [Usuarios y catálogos](catalogos.webp) · [Mermaid](catalogos.mmd)
- [Avisos y baja de correo](correo.webp) · [Mermaid](correo.mmd)
- [Actualización en tiempo real](sincronizacion.webp) · [Mermaid](sincronizacion.mmd)
