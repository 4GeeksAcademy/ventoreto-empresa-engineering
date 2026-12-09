# Project Brief — TrackFlow

> **Fuente:** este documento sintetiza [`BRIEFING.md`](../BRIEFING.md), el briefing de la empresa TrackFlow. `CONTEXT.md` de la raíz sigue siendo el placeholder del template y no se usa como fuente.

---

## 1. Modelo de negocio y propuesta de valor

### 1.1 Qué es la empresa

TrackFlow es una empresa de **entrega de última milla y gestión de almacenes** (fulfillment logístico).

- **Fundación:** 2009, Los Ángeles (Estados Unidos).
- **Tamaño:** ~130 empleados.
- **Facturación:** ~9 M€ anuales.
- **Mercados:** Estados Unidos y España.
- **Almacenes:** Los Ángeles y Zaragoza.
- **Dirección:** CEO fundador con base en Los Ángeles; CTO y la mayor parte del equipo técnico en Zaragoza.

### 1.2 Modelo de negocio

TrackFlow es un proveedor **B2B** de logística para **marcas de e-commerce**. Su cliente es la marca, no el consumidor final, aunque el servicio llega hasta el consumidor final.

- **Contratos:** anuales. Las renovaciones dependen de que el cliente perciba que su operación logística funciona bien.
- **Ingresos:** cobro por la operación logística que TrackFlow ejecuta para cada marca.

### 1.3 Servicio que presta

Para cada marca cliente, TrackFlow cubre el ciclo completo de la logística:

1. **Almacenaje** del inventario de la marca en sus almacenes.
2. **Preparación y empaquetado** de los pedidos (picking y packing).
3. **Envío** a través de una red de transportistas.
4. **Gestión de devoluciones** cuando el producto vuelve.

Desde que se hace un pedido hasta que se entrega o se devuelve, la operación logística es responsabilidad de TrackFlow.

### 1.4 Propuesta de valor

- **Para las marcas:** liberan a su equipo de la logística y se centran en fabricar y vender. TrackFlow asume la operación de punta a punta.
- **Para los consumidores finales:** reciben su pedido y pueden devolverlo, con seguimiento del paquete.
- **Ventaja competitiva declarada:** buenos clientes, un equipo de operaciones capacitado y una propuesta de valor clara. Lo que falta es infraestructura para escalar.

### 1.5 Estructura organizativa

| Área | Responsable | Equipo | Función principal |
|---|---|---|---|
| Operaciones de Almacén | Ana Whitfield | ~70 operarios + 2 jefes de almacén | Recepción, picking, empaquetado y entrega a transportistas en LA y Zaragoza |
| Última Milla y Gestión de Transportistas | Carlos Vega | 6 coordinadores logísticos | Asignación de transportista, seguimiento y gestión de incidencias |
| Logística Inversa | Sofía Ramos | 5 personas | Aprobación, recogida, inspección y decisión sobre devoluciones |
| Experiencia del Cliente | Valentina Cruz | 15 agentes | Atención a marcas (B2B) y consumidores finales (B2C) |
| Comercial y Relación con Clientes | Miguel Torres | 4 account managers + 4 de desarrollo de negocio | Retención de clientes, nuevas cuentas, renovaciones |
| Personas | Rafael Sanz | 3 personas (Zaragoza) | Contratación, onboarding, políticas y consultas del personal en dos marcos laborales |
| Tecnología (TrackFlow Tech) | Andrés Kim (CTO) | 7 personas (Zaragoza) | Construcción y mantenimiento de sistemas, integraciones y automatizaciones |
| Dirección Ejecutiva | CEO | — | Gestión del negocio y toma de decisiones |

---

## 2. Problema principal que resuelve el proyecto

### 2.1 Diagnóstico

TrackFlow tiene clientes, personas capacitadas y una propuesta de valor clara, pero **no tiene la infraestructura para gestionar a escala un negocio logístico en dos países.** La consecuencia es que la empresa es más lenta, comete más errores y es menos rentable de lo que debería, y la brecha con la competencia crece mientras otros automatizan.

### 2.2 Síntomas por área

- **Operaciones de Almacén**
  - Los dos almacenes usan sistemas distintos (software comercial en uno y una hoja de cálculo avanzada en el otro).
  - No hay visibilidad de inventario en tiempo real a nivel global, y los dos almacenes no pueden ver el inventario del otro.
  - Los pedidos llegan por correo en formatos distintos y se transcriben a mano.
  - El picking se hace con listas impresas.
  - Las discrepancias de inventario son frecuentes y se detectan tarde.
- **Última Milla**
  - La asignación de transportista es manual.
  - El seguimiento obliga a consultar uno por uno los portales de cada transportista.
  - No existen datos históricos de rendimiento: tasa de entrega a tiempo, incidencias por ruta ni coste por kilo.
- **Logística Inversa**
  - Las devoluciones son el 18–25% del volumen.
  - Cada devolución pasa por revisión manual, sin criterios de aprobación automática.
  - La inspección del producto devuelto es subjetiva e inconsistente.
  - No hay visibilidad sobre qué productos se devuelven más ni por qué.
- **Experiencia del Cliente**
  - Los 15 agentes atienden B2B y B2C por correo, WhatsApp y teléfono, sin sistema de tickets unificado.
  - Alrededor del 80% de las consultas es repetitivo y podría automatizarse.
  - No existe base de conocimiento.
  - No hay cobertura fuera del horario de oficina.
  - Las consultas de estado se responden consultando un documento de Word en Google Drive.
- **Comercial**
  - No hay CRM: las cuentas se siguen en hojas personales y cadenas de correo.
  - Los informes mensuales a clientes son manuales (un PDF por cliente).
  - No hay visibilidad sobre qué clientes corren riesgo de no renovar.
- **Personas**
  - La incorporación se gestiona por correo, con un PDF de bienvenida distinto por país.
  - Nadie verifica que la nueva persona entienda los procesos del negocio.
  - Los accesos a sistemas tardan días porque dependen de que alguien los solicite.
  - Las consultas sobre vacaciones y políticas se responden de forma distinta según quién conteste.
  - No hay indicadores de plantilla, rotación ni tiempo de contratación por país.
- **Tecnología**
  - Arquitectura en mosaico: dos sistemas de almacén, un ERP heredado de principios de la década de 2010 e integraciones no documentadas.
  - Scripts de Python punto a punto sin documentar.
  - Bases de datos en dos proveedores cloud distintos.
  - No hay telemetría centralizada: los fallos se detectan por WhatsApp.
  - Desplegar una funcionalidad nueva tarda entre una y dos semanas.
- **Dirección Ejecutiva**
  - El informe semanal lo prepara cada director a mano, con 3–4 horas de trabajo por director cada domingo por la noche.
  - Los datos llegan con 1–2 días de antigüedad.
  - No hay una visión unificada del negocio por país.
  - Las decisiones estratégicas se toman con datos parciales.

### 2.3 Problema raíz

**Falta de una capa de datos e integración unificada entre los dos países.** Los síntomas de todas las áreas se derivan de que los datos de inventario, pedidos, transportistas, devoluciones, clientes y personas viven en sistemas aislados, sin telemetría ni estructura común. Por eso la automatización y la toma de decisiones dependen de procesos manuales.

### 2.4 Mandato

Thomas (CEO) ha creado la unidad interna **TrackFlow Tech**, con el encargo de construir los sistemas, integraciones y automatizaciones inteligentes que conviertan a TrackFlow en la empresa logística moderna que necesita ser. El equipo del proyecto forma parte de esa unidad.

---

## 3. Metas principales y entregables esperados

### 3.1 Metas de negocio (lo que el sistema debe lograr)

1. **Visibilidad unificada:** inventario en tiempo real de cualquier SKU en cualquiera de los dos almacenes.
2. **Ingesta automática de pedidos:** interpretar los pedidos que llegan por correo sin transcripción manual.
3. **Asignación óptima de transportistas:** recomendar el transportista según destino, peso y urgencia, con seguimiento unificado de los 8 transportistas.
4. **Devoluciones automatizadas:** aprobación automática con reglas configurables por cliente, flujo de recogida automatizado e inspección asistida por IA.
5. **Atención automatizada:** resolver automáticamente la mayor parte de consultas repetitivas, con base de conocimiento semántica y cobertura fuera de horario.
6. **Gestión comercial con datos:** CRM unificado, informes de cliente automáticos y predicción de riesgo de renovación.
7. **Personas estructurado:** incorporación con comprobaciones de comprensión, accesos automatizados, consultas de políticas y KPIs por país.
8. **Operación observable:** telemetría centralizada, monitorización en tiempo real y automatizaciones operativas (backups, health checks, alertas).
9. **Dirección con datos al día:** KPIs ejecutivos en tiempo real y un informe semanal generado automáticamente cada lunes a las 7:00.

### 3.2 Entregables por componente

| Componente | Entregables indicados en el briefing |
|---|---|
| **Almacén** | API de inventario unificada (stock en tiempo real por SKU y almacén); pipeline de ingesta de pedidos desde correo; dashboard de operaciones de almacén; alertas de stock bajo para clientes y compras. |
| **Transportistas** | Motor de selección de transportista (destino, peso, urgencia); endpoint de seguimiento unificado; portal público de seguimiento para destinatarios; dashboard de rendimiento de transportistas. |
| **Logística inversa** | Motor de aprobación automática de devoluciones con reglas por cliente; flujo de recogida (aprobación → etiqueta → programación con el transportista); inspección asistida por IA (el operario fotografía el producto y la IA clasifica su estado); dashboard de devoluciones con análisis de patrones. |
| **Experiencia del cliente** | Agente de primera línea para consultas de seguimiento y estado de devoluciones; base de conocimiento semántica indexada para RAG; sistema de tickets unificado; dashboard en tiempo real; análisis de sentimiento. Soporte multilingüe (ES + EN) opcional, con un idioma base. |
| **Comercial** | Integración con CRM y perfiles unificados; informes PDF generados por agente; dashboard de salud de cliente con riesgo de renovación; alertas a 90 y 30 días; agente que sugiera servicios a prospectos. |
| **Personas** | Flujo de onboarding estructurado con comprobaciones de comprensión; solicitudes de acceso automatizadas; portal de RR. HH. (vacaciones y políticas); dashboard de indicadores por país; agente interno que responda políticas desde la documentación oficial. Soporte ES + EN opcional. |
| **Tecnología** | Telemetría y logging centralizados; pipeline de datos que alimente todos los dashboards; monitorización en tiempo real con alertas; agente de documentación técnica; tareas automatizadas (backups, health checks, notificaciones de incidencias). |
| **Dirección** | Dashboard ejecutivo global (volumen de envíos, entregas a tiempo, costes, devoluciones, CSAT); informe semanal automático; vistas comparativas por país; alertas por umbral; asistente de IA en lenguaje natural. |

### 3.3 Retos de IA identificados en el briefing

- Clasificación del estado de productos devueltos a partir de imágenes.
- Búsqueda semántica sobre políticas logísticas en dos idiomas.
- Selección de transportista con recomendaciones explicables.
- Agregador de seguimiento en tiempo real que consulte las APIs de los 8 transportistas.
- Agente de primera línea para atención al cliente.
- Asistente de IA en lenguaje natural para dirección.

### 3.4 Requisitos transversales

- **Operación 24/7:** el agente de atención, el portal de seguimiento y el dashboard de operaciones deben estar siempre disponibles, porque los clientes esperan sus paquetes a partir de las 18:00.
- **Bilingüe:** dos países, dos idiomas y dos marcos regulatorios. El soporte ES + EN es recomendable, empezando por un idioma base.
- **Datos estructurados y medibles:** métricas de transportistas, inventario por SKU, eventos de envíos y clasificación de devoluciones deben modelarse como datos consistentes entre países.

---

## 4. Inconsistencias detectadas en `BRIEFING.md`

Estas discrepancias están en la fuente y conviene confirmarlas con el equipo antes de fijar nombres o modelos de datos:

1. **Nombre del CEO:** aparece como **Thomas Harry** en la introducción y como **Thomas Espinoza** en la sección de Dirección Ejecutiva. Este documento usa "CEO" sin apellido.
2. **Transportistas:** la introducción menciona UPS, FedEx, MRW y SEUR. La sección de Última Milla lista UPS, FedEx y DHL en EE. UU. y MRW, SEUR y DHL en España, más dos locales. Si DHL cuenta como un único transportista, el total es 7, no 8. Si son contratos distintos por país, el total es 8.
