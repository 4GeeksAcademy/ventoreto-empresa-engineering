# Tech Context — TrackFlow

> **Fuentes:** [`BRIEFING.md`](../BRIEFING.md) (necesidades de negocio), [`company-choice.md`](../company-choice.md) (foco del estudiante: Operaciones de Almacén y Logística Inversa con inspección de devoluciones por imagen), [`.devcontainer/devcontainer.json`](../.devcontainer/devcontainer.json) (entorno real) y los READMEs de cada carpeta del monorepo.
>
> **Estado real del repositorio (2026-12-08):** `uis/`, `services/`, `infra/`, `packages/`, `shared/`, `data/`, `mcps/`, `scripts/`, `workflows/` y `docs/` contienen solo documentación. Las rutas `uis/website/`, `uis/backoffice/` y `services/` **aún no existen**. Todo lo que aquí figura como stack es una **recomendación** pendiente de implementación, salvo lo marcado como *ya configurado*.

---

## 1. Stack tecnológico recomendado

### 1.1 Lo que ya está fijado por el entorno

| Elemento | Valor | Origen |
|---|---|---|
| SO base | Ubuntu 24.04 | `devcontainer.json` (*ya configurado*) |
| Python | 3.12 | `devcontainer.json` (*ya configurado*) |
| Node.js | 22, con Corepack y pnpm | `devcontainer.json` (*ya configurado*) |
| Gestor Python | `uv` (`uv sync` si existe `pyproject.toml`) | `devcontainer.json` (*ya configurado*) |
| Puertos reenviados | 3000 (frontend), 8000 (API FastAPI), 5678 (n8n) | `devcontainer.json` (*ya configurado*) |
| Paquete compartido | `@repo/shared-types` en `packages/shared/` (tipos TypeScript) | `packages/shared/package.json` (*ya existe*) |

Estas decisiones se respetan y no se cambian sin acuerdo del equipo.

### 1.2 Frontend (`uis/`)

Se recomienda **TypeScript en todo el frontend**, porque ya existe el paquete de tipos compartidos en TypeScript.

| Proyecto | Recomendación | Motivo |
|---|---|---|
| `uis/backoffice/` (aplicación interna) | **React + Vite + TypeScript** con TanStack Query para datos de la API y una librería de componentes accesible (p. ej. shadcn/ui sobre Radix) | Es una SPA autenticada, sin necesidad de SEO. Cubre los dashboards de operaciones de almacén, devoluciones, transportistas, comercial, personas y dirección, y la inspección asistida (subida de fotos desde el móvil del operario). |
| `uis/website/` (web pública, incluido el portal de seguimiento de paquetes) | **Next.js (App Router) o Astro** | El portal público de seguimiento y la web corporativa necesitan renderizado en servidor o estático para carga rápida y buen SEO. Next.js es preferible si el portal necesita actualizarse en tiempo real con el mismo stack que el backoffice. |
| Dashboards en tiempo real | Cliente WebSocket o SSE + gráficos (p. ej. Recharts o ECharts) | Requisito de KPIs en tiempo real y alertas por umbral del briefing. |
| Internacionalización | i18next o next-intl con **ES como idioma base** y EN como segundo idioma | El briefing pide ES + EN, con ES como idioma base. |

**Decisión abierta:** elegir un único framework de web pública (Next.js o Astro). Hasta entonces, el backoffice es la prioridad.

### 1.3 Backend (`services/`)

Según el [README de la raíz](../README.md), el backend es **una única API FastAPI centralizada**, no microservicios.

| Capa | Recomendación | Motivo |
|---|---|---|
| Framework API | **FastAPI** con routers por dominio: `inventory`, `orders`, `carriers`, `returns`, `customers`, `people`, `telemetry`, `executive` | Documentación OpenAPI automática, tipado con Pydantic y encaje con el ecosistema de IA del curso. |
| Validación y modelos | **Pydantic v2** | Contratos de entrada y salida explícitos, reutilizables para generar tipos TypeScript. |
| Persistencia | **PostgreSQL** como base de datos principal, con **SQLAlchemy 2.x** y **Alembic** para migraciones | El briefing señala que hoy hay bases de datos en dos proveedores cloud distintos. Consolidar en un único PostgreSQL simplifica el inventario unificado y la telemetría. |
| Búsqueda semántica (RAG) | **pgvector** dentro de PostgreSQL | Evita un vector store separado. Sirve para la base de conocimiento de atención al cliente y para las políticas de RR. HH. y logística. |
| Tareas en segundo plano | Trabajadores separados solo si son necesarios (p. ej. ingesta de correos, informe semanal de las 7:00). Opciones: Celery con Redis, o una cola ligera | El README pide no crear workers antes de necesitarlos. |
| Tiempo real | WebSockets o SSE desde FastAPI | Estado de inventario, seguimiento de paquetes y KPIs en vivo. |
| Autenticación | OAuth2/OIDC con un proveedor gestionado (p. ej. Auth0, Keycloak o Microsoft Entra ID) con roles por área | El backoffice tiene acceso a datos de personas y de finanzas; hace falta RBAC y trazabilidad. |
| Calidad | `ruff` (lint y formato), `mypy` o `pyright`, `pytest` con `httpx` para pruebas de API | Herramientas estándar para Python 3.12. |

### 1.4 IA y datos

| Necesidad del briefing | Recomendación | Ubicación |
|---|---|---|
| Clasificación del estado de producto devuelto por foto (*Como nuevo*, *Dañado*, etc.) | Modelo de visión multimodal vía API, o clasificador de imagen propio entrenado con fotos etiquetadas. Empezar por el primero para tener línea base. | `agents/` + `data/eval/` |
| Ingesta de pedidos desde correo | Extracción estructurada con LLM sobre correos en formatos variados, con validación Pydantic y revisión humana de los casos dudosos | `data/pipelines/` + `services/` |
| Agente de atención y agente interno de RR. HH. | Agentes con RAG sobre políticas y FAQs de logística, con respuestas que citen su fuente | `agents/` + `services/` |
| Recomendación de transportista explicable | Reglas y scoring con datos históricos de rendimiento; el LLM solo explica la recomendación | `services/` |
| Evaluación de calidad | Conjuntos dorados por tarea (p. ej. clasificación de devoluciones y respuestas RAG) y métricas versionadas | `data/eval/` |
| Pipelines de datos para dashboards | Pipelines Python en `data/pipelines/`, con salida en `data/process/` consumida por la API | `data/` |
| Automatización | **n8n** (puerto 5678) para flujos entre sistemas: aprobación → etiqueta → programación de recogida, alertas de stock bajo, informe semanal | `workflows/` |
| Acceso a sistemas externos desde agentes | Servidores **MCP** para los transportistas, el WMS y el CRM | `mcps/` |

### 1.5 Telemetría y operación

- **OpenTelemetry** para trazas, métricas y logs, exportados a un backend centralizado (p. ej. Grafana con Loki, Tempo y Prometheus). Un único punto para los dos países.
- **Alertas automáticas** por umbral y por error de endpoint, notificadas por canal de guardia y no por WhatsApp.
- **Health checks** y **backups** automatizados, definidos como tareas en `scripts/` o `workflows/`.

### 1.6 Infraestructura

- **Docker** por servicio, con imágenes en `infra/`.
- **docker-compose.yml en la raíz** para desarrollo local (API, PostgreSQL, Redis si aplica, n8n, frontends). **Aún no existe.**
- **Despliegue:** contenedores en un proveedor cloud con una sola región por país o una región común. Terraform en `infra/` cuando haya algo que desplegar.
- **CI/CD:** GitHub Actions. El briefing señala que hoy desplegar tarda 1–2 semanas, así que el objetivo es despliegue continuo a staging y despliegue controlado a producción.

---

## 2. Decisiones arquitectónicas clave

### 2.1 Monorepo con responsabilidades separadas

Un solo repositorio para toda la empresa, organizado por responsabilidad (ver [README](../README.md)):

| Carpeta | Responsabilidad | Gestor |
|---|---|---|
| `uis/` | Interfaces (`website/`, `backoffice/`) | pnpm |
| `services/` | API FastAPI centralizada | uv |
| `packages/` | Código reutilizable entre apps (`@repo/shared-types`) | pnpm |
| `shared/` | Esquemas, plantillas y activos no empaquetables | — |
| `data/` | Datos crudos, pipelines, procesados y evaluación | uv |
| `agents/`, `skills/`, `mcps/` | Capacidades de IA | uv |
| `workflows/` | Automatización n8n | — |
| `infra/`, `scripts/`, `internal/` | Operación y herramientas | según caso |

**Motivo:** un solo modelo de dominio (SKU, almacén, transportista, devolución, cliente, empleado) compartido por todas las piezas, y una única fuente de verdad para tipos y contratos.

**Requisito derivado:** el repositorio es **políglota** (TypeScript + Python). Hay que decidir cómo se comparten los contratos entre ambos lados:

- **Opción recomendada:** la API FastAPI genera un esquema OpenAPI, y de él se generan los tipos TypeScript en `packages/shared/types/`. Así `@repo/shared-types` deja de escribirse a mano.
- **Alternativa:** definir los esquemas en `shared/schemas/` (JSON Schema) y generar ambos lados.

### 2.2 Un único backend centralizado, no microservicios

Todas las APIs de negocio viven en una sola aplicación FastAPI con routers por dominio. Se extrae un worker separado solo cuando haya un motivo real (carga, horario o aislamiento de fallos), tal como indica el README.

### 2.3 Una base de datos consolidada

Un PostgreSQL con esquemas por dominio (`inventory`, `orders`, `carriers`, `returns`, `customers`, `people`) en lugar de bases dispersas en dos proveedores. Esto es lo que habilita el inventario unificado entre LA y Zaragoza, y la telemetría entre países.

**Consecuencia:** la migración desde los dos WMS y el ERP heredado se hace por **capas anticorrupción** (adaptadores de lectura en `services/`), no reescribiendo los sistemas de origen. Los datos de origen se guardan en `data/raw/` con su procedencia documentada.

### 2.4 Multi-país y multi-idioma desde el diseño

- **Zona horaria, moneda y unidades** guardadas en UTC, EUR/USD y unidades métricas/imperiales explícitas. Ningún cálculo asume un único país.
- **Mensajes y contenidos traducibles** desde el principio (ES base, EN secundario).
- **Reglas por cliente y por país** configurables (p. ej. reglas de devolución, marco laboral de RR. HH.), no codificadas.

### 2.5 Trazabilidad de decisiones de IA

Cada clasificación o recomendación de IA guarda: modelo y versión, entrada (referencia a la foto o al correo), salida, confianza y decisión final humana. Esto permite auditar y medir la precisión contra `data/eval/`. La inspección de devoluciones mantiene **revisión humana** para los casos de baja confianza.

### 2.6 Interfaces para operarios en móvil

La inspección de devoluciones se usa desde el teléfono del operario. El flujo de subida de foto debe funcionar en navegador móvil (PWA o responsive de `uis/backoffice`) y tolerar conexiones de red débiles en el almacén.

---

## 3. Restricciones técnicas y de entorno

### 3.1 Gobernanza del repositorio ([`.agents/AGENTS.md`](../.agents/AGENTS.md))

- **Zonas protegidas:** la estructura raíz (`/uis/website`, `/uis/backoffice`, `/services`), las dependencias principales de los ficheros de paquetes (`package.json`, `requirements.txt`, `pyproject.toml`) y las reglas de `.agents/` no se modifican sin autorización explícita del desarrollador.
- **Consecuencia práctica:** crear `uis/website/`, `uis/backoffice/`, `services/`, un `pyproject.toml` raíz o un `package.json` raíz (necesario para `pnpm install` del devcontainer) requiere **aprobación previa**.
- **Flujo antes de cada commit:** validación local (tests o linters), verificación de fronteras, actualización de [`memory-bank/progress.md`](./progress.md) y mensaje de commit descriptivo.

### 3.2 Entorno de desarrollo

- **Codespaces / devcontainer** con Ubuntu 24.04, Python 3.12 y Node 22. El código debe funcionar en esas versiones exactas.
- **`postCreateCommand`** ejecuta `pnpm install` si hay `package.json` y `uv sync` si hay `pyproject.toml`. Cualquier nuevo gestor de paquetes debe añadirse a ese comando.
- **Puertos:** 3000, 8000 y 5678 están reenviados. Otros servicios que se expongan necesitan declararse en `forwardPorts`.
- **`.gitignore` vacío:** el repositorio no excluye todavía `.env`, `.venv/`, `node_modules/`, `__pycache__/` ni artefactos de build. **Antes de añadir código, hay que completar el `.gitignore`** para no subir secretos ni dependencias.

### 3.3 Seguridad y secretos

- **Ningún secreto en el código:** claves de APIs de transportistas, WMS, CRM, LLM y bases de datos van en variables de entorno o en un gestor de secretos. Se versiona solo un `.env.example` sin valores.
- **Datos personales:** el sistema maneja datos de clientes finales (direcciones, nombres, incidencias) y de empleados (contratos, datos de RR. HH.). Hay que minimizarlos, cifrarlos en tránsito y en reposo y documentar las reglas de PII que indica el README de `data/raw/`.
- **Cumplimiento:** marcos aplicables por región. RGPD en España y UE, y CCPA/CPRA en California. Un dato personal en `data/raw/` o en un dataset de evaluación se anonimiza antes de compartirlo.
- **Fotos de devoluciones:** pueden contener datos personales (etiquetas con dirección, rostros en el fondo). Almacenarlas con acceso restringido y caducidad definida.
- **Proveedores de IA:** no enviar datos personales ni contratos a un LLM externo sin anonimizar o sin acuerdo de tratamiento de datos. Los agentes que traten datos de RR. HH. deben ejecutarse con datos minimizados.

### 3.4 Disponibilidad y rendimiento

- **Operación 24/7:** el agente de atención, el portal de seguimiento y el dashboard de operaciones deben estar siempre disponibles, sobre todo a partir de las 18:00, cuando los clientes esperan paquetes. Esto exige health checks, reinicios automáticos y ausencia de un único punto de fallo en la API.
- **Datos casi en tiempo real:** los KPIs de dirección y de operaciones no pueden tener más de unos minutos de retraso, frente a los 1–2 días del informe manual actual.
- **Integraciones externas:** las APIs de los 8 transportistas tienen límites de peticiones y disponibilidad variable. Hay que aplicar caché, reintentos con backoff y circuit breakers.

### 3.5 Calidad y pruebas

- Las pruebas se escriben solo para comportamiento nuevo o corregido, según las directrices del repositorio.
- Los agentes de IA y los pipelines se miden con `data/eval/` (conjuntos dorados), no solo con pruebas unitarias.

### 3.6 Idioma y convenciones

- Los nombres de campos, tablas y endpoints se escriben en **inglés técnico** (`sku`, `warehouse_id`, `carrier_code`, `return_status`). Las etiquetas visibles al usuario se traducen en la capa de presentación (ES base, EN).
- Los documentos de negocio y de gobernanza del repositorio se escriben en **español**, tal como están los existentes.

---

## 4. Pendientes técnicos

1. Crear la estructura `uis/website/`, `uis/backoffice/` y `services/` (requiere autorización, ver 3.1).
2. Completar `.gitignore` antes del primer commit de código.
3. Decidir el framework de la web pública (Next.js vs Astro).
4. Definir el proveedor de autenticación y de LLM/visión.
5. Crear `docker-compose.yml` en la raíz, referenciado por el README pero inexistente.
6. Definir el mecanismo de generación de tipos TypeScript desde OpenAPI para `@repo/shared-types`.
7. Confirmar con el equipo la cifra de transportistas (7 u 8) y el nombre del CEO, pendientes del `BRIEFING.md` (ver [projectbrief](./projectbrief.md)).
