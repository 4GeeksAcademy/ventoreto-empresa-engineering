# Progress — Tablero de control de TrackFlow

> **Última actualización:** 2026-12-08
> **Fase actual:** Hito 0 — Infraestructura base de agentes y documentación de contexto.
> **Regla de mantenimiento:** según [`.agents/AGENTS.md`](../.agents/AGENTS.md), este archivo se actualiza antes de cada commit.

---

## 1. Resumen de estado

| Área | Estado | Comentario |
|---|---|---|
| Contexto de negocio | 🟢 Completado | `projectbrief.md` generado a partir de `BRIEFING.md`. |
| Contexto técnico | 🟢 Completado | `techContext.md` con stack recomendado, decisiones y restricciones. |
| Gobernanza de agentes | 🟢 Completado | `.agents/AGENTS.md` define lectura obligatoria, flujo de commit y zonas protegidas. |
| Infraestructura base de agentes | 🟡 Parcial | Plantillas y READMEs existen en `.agents/`, pero el movimiento desde `agents/` no está commiteado. |
| Repositorio (`.gitignore`, `docker-compose.yml`) | 🔴 Pendiente | `.gitignore` vacío; `docker-compose.yml` no existe. |
| Interfaces (`uis/website`, `uis/backoffice`) | ⚪ No iniciado | Solo READMEs. |
| Servicios (`services/`) | ⚪ No iniciado | Solo README. |
| Datos, MCPs, workflows | ⚪ No iniciado | Solo READMEs. |

Leyenda: 🟢 completado · 🟡 en curso o parcial · 🔴 bloqueado o sin hacer, pero necesario · ⚪ no iniciado.

---

## 2. Completado

### 2.1 Documentación de contexto (`memory-bank/`)

- [x] [`projectbrief.md`](./projectbrief.md): modelo de negocio, problema principal, metas y entregables. Incluye sección de inconsistencias detectadas en el briefing.
- [x] [`techContext.md`](./techContext.md): stack recomendado para frontend, backend, IA y operación; decisiones de monorepo, backend centralizado y base de datos consolidada; restricciones de entorno, seguridad y gobernanza.

### 2.2 Gobernanza de agentes

- [x] [`.agents/AGENTS.md`](../.agents/AGENTS.md): lectura obligatoria de contexto al inicio, flujo previo al commit y zonas protegidas.
- [x] Plantilla de agente: `_template/agent.py`, con sus READMEs (en inglés y español) y el subdirectorio `_template/tests/`.
- [x] Documentación de herramientas: `tools/README.md` y `tools/README.es.md`.

### 2.3 Entorno de desarrollo

- [x] Devcontainer funcional: Ubuntu 24.04, Python 3.12, Node 22, Docker-outside-of-docker, GitHub CLI.
- [x] `postCreateCommand` preparado para `pnpm` (si hay `package.json`) y `uv sync` (si hay `pyproject.toml`).
- [x] Puertos reenviados: 3000, 8000 y 5678.

---

## 3. En curso

### 3.1 Migración de `agents/` a `.agents/` (sin commitear)

**Estado en Git:** los nueve ficheros de `agents/` aparecen como eliminados (`D`) y `.agents/` como no rastreado (`??`).

**Verificación realizada:** el contenido de `.agents/` es idéntico al de `agents/` en HEAD (comparado fichero a fichero). Es un movimiento de carpeta sin preparar, no una pérdida de datos.

**Acción pendiente:**
- [ ] Decidir la ubicación definitiva. `.agents/` contiene directrices de operación y plantillas. `agents/` era la carpeta de agentes de IA que citan los READMEs del monorepo.
- [ ] Si `.agents/` es la ubicación definitiva, actualizar las referencias de los READMEs raíz que aún mencionan `agents/`.
- [ ] Si `agents/` debe volver, restaurarla y mover solo los documentos de gobernanza a `.agents/`.
- [ ] Hacer un commit único que registre el movimiento, para que Git lo siga como renombrado.

### 3.2 Contenido de `memory-bank/` (sin commitear)

- [ ] Commitear `memory-bank/projectbrief.md` y `memory-bank/techContext.md` junto con este archivo.

### 3.3 Decisiones abiertas

| # | Decisión | Opciones | Bloquea |
|---|---|---|---|
| D1 | Ubicación de agentes | Mantener `.agents/` o restaurar `agents/` | 3.1 |
| D2 | Framework de web pública | Next.js o Astro | Inicio de `uis/website/` |
| D3 | Proveedor de autenticación | Auth0, Keycloak o Microsoft Entra ID | Inicio de `services/` y `uis/backoffice/` |
| D4 | Proveedor de LLM y visión | Por confirmar | Agentes de devoluciones y de atención |
| D5 | Nombre del CEO en el briefing | "Thomas Harry" o "Thomas Espinoza" | Solo documentación |
| D6 | Número de transportistas | 7 u 8 (DHL aparece en las listas de EE. UU. y España) | Solo documentación |

---

## 4. Próximos pasos

Ordenados por dependencia. Cada bloque requiere que el anterior esté cerrado, salvo que se indique lo contrario.

### Paso 1 — Cerrar el Hito 0 (infraestructura de repositorio)

- [ ] Resolver D1 y commitear la migración de `agents/` a `.agents/`.
- [ ] Completar `.gitignore`: `.env`, `.venv/`, `node_modules/`, `__pycache__/`, artefactos de build y caché de `uv` y `pnpm`.
- [ ] Añadir `.env.example` sin valores como plantilla de variables de entorno.
- [ ] Commitear `memory-bank/` completo.

### Paso 2 — Base de ejecución local

- [ ] Crear `docker-compose.yml` en la raíz con PostgreSQL (con pgvector) y n8n. Los servicios de API y frontends se añaden después.
- [ ] Verificar que el devcontainer levanta sin errores en un Codespace limpio.
- [ ] Definir el `pyproject.toml` raíz y `package.json` raíz, con aprobación previa (zona protegida según [AGENTS.md](../.agents/AGENTS.md)).

### Paso 3 — Infraestructura de agentes operativa

- [ ] Completar `_template/agent.py` con una interfaz mínima: entrada, salida tipada con Pydantic y registro de trazas.
- [ ] Definir la estructura de `tools/` y un primer ejemplo de herramienta de solo lectura.
- [ ] Preparar `data/eval/` con un conjunto dorado pequeño para la clasificación de devoluciones.
- [ ] Escribir pruebas de la plantilla en `_template/tests/`, solo para el comportamiento nuevo.

### Paso 4 — Servicios (cuando empiece el desarrollo de la API)

- [ ] Crear `services/` con una aplicación FastAPI mínima: health check, OpenAPI y conexión a PostgreSQL.
- [ ] Definir los primeros esquemas de dominio: `inventory`, `returns`, `carriers`.
- [ ] Configurar migraciones con Alembic.
- [ ] Generar tipos TypeScript desde OpenAPI para `packages/shared/`.
- [ ] Añadir telemetría básica con OpenTelemetry.

### Paso 5 — Interfaces (cuando empiece el desarrollo del frontend)

- [ ] Crear `uis/backoffice/` con React, Vite y TypeScript. Primera pantalla: inspección de devoluciones desde móvil.
- [ ] Crear `uis/website/` con el framework elegido en D2. Primera pantalla: seguimiento de paquetes.
- [ ] Incorporar i18n con ES como idioma base y EN como secundario.
- [ ] Conectar los dashboards de operaciones a la API mediante el paquete compartido.

### Paso 6 — Automatización y piloto de negocio

- [ ] Crear el primer flujo en `workflows/` (n8n): alerta de stock bajo.
- [ ] Piloto del agente de inspección de devoluciones (foco de [company-choice.md](../company-choice.md)) con revisión humana para casos de baja confianza.
- [ ] Medir la precisión del piloto contra `data/eval/` antes de ampliarlo a más almacenes.

---

## 5. Riesgos activos

| Riesgo | Impacto | Mitigación |
|---|---|---|
| Subir secretos o dependencias por `.gitignore` vacío | Alto | Completar `.gitignore` en el Paso 1, antes de cualquier commit de código. |
| Estructura de agentes ambigua (`agents/` frente a `.agents/`) | Medio | Resolver D1 antes de que los agentes nuevos dependan de una ruta. |
| Datos personales en fotos de devoluciones y correos | Alto | Acceso restringido, caducidad definida y anonimización en `data/eval/` (ver [techContext.md](./techContext.md), sección 3.3). |
| Cifras contradictorias en el briefing (D5, D6) | Bajo | Confirmar con el equipo antes de usarlas en material externo. |
