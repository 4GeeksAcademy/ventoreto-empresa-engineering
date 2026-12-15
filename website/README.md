# TrackFlow - Sitio Web y Formulario de Aplicación

Sitio web profesional para TrackFlow - Soluciones de Logística y Gestión de Almacenes.

## 📋 Contenidos del Proyecto

```
website/
├── index.html              # Landing page principal
├── application.html        # Formulario de solicitud
├── validation.js           # Validación completa del formulario
└── README.md              # Este archivo
```

## ✨ Características Implementadas

### Landing Page (index.html)

✅ **Estructura HTML5 Semántica**
- `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`
- Etiquetas semánticas para mejor accesibilidad y SEO

✅ **Diseño Responsive**
- Mobile-first approach
- Breakpoints: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3`
- Menú móvil con toggle interactivo
- Totalmente funcional en dispositivos pequeños, tablets y desktops

✅ **Accesibilidad**
- Atributos `aria-label` en botones y enlaces
- Atributos `role` donde es necesario
- Contraste de colores adecuado (WCAG AA)
- Navegación por teclado

✅ **SEO Optimizado**
- Metaetiquetas: description, keywords, author
- Schema.org JSON-LD para información de empresa (Organization)
- Títulos significativos y estructura jerárquica de headings
- Imágenes con atributos `alt` descriptivos

✅ **Secciones del Sitio**
1. **Header/Navigation** - Navegación clara con logo y menú móvil
2. **Hero Section** - Presentación principal con CTA
3. **Características Principales** - 6 características clave con iconos
4. **Beneficios Clave** - 4 beneficios principales con checkmarks
5. **¿Por Qué Nosotros?** - Información de la empresa y números clave
6. **Cómo Funciona** - 4 pasos del proceso
7. **CTA Final** - Llamado a la acción principal
8. **Footer** - Información de contacto y enlaces

✅ **Tailwind CSS**
- Uso exclusivo de clases utilitarias de Tailwind
- Colores consistentes: azul como color primario
- Espaciado coherente con escala de Tailwind
- Estados de hover y transiciones suaves

---

### Formulario de Aplicación (application.html)

✅ **Estructura Organizada**
- Secciones claramente definidas con `<fieldset>` y `<legend>`
- Formulario agrupado en 4 secciones principales:
  1. Información de la Empresa
  2. Información de Contacto
  3. Requisitos Operacionales
  4. Información Adicional

✅ **Campos Especificados del Briefing**
- **Empresa**: Nombre, Sector, Facturación Anual, Empleados
- **Contacto**: Nombre Completo, Email, Teléfono, Puesto
- **Operacional**: Países, Volumen Mensual, Servicios Requeridos
- **Adicional**: Solución Actual, Retos, Cómo nos encontraste

✅ **Tipos de Input Apropiados**
- `type="text"` - Campos de texto
- `type="email"` - Validación de email
- `type="tel"` - Número telefónico
- `type="number"` - Valores numéricos
- `<select>` - Selectores
- `<textarea>` - Campos de texto largo
- `<input type="checkbox">` - Opciones múltiples

✅ **Labels Correctamente Asociados**
- Atributo `for` en cada `<label>` coincide con `id` del input
- `aria-label` en campos sin label visible
- `aria-required="true"` en campos obligatorios

✅ **Campos Obligatorios Marcados**
- Atributo `required` en los campos obligatorios
- Indicador visual `<span class="text-red-600">*</span>`
- Validación del lado del cliente

✅ **Diseño Responsive**
- `grid-cols-1 md:grid-cols-2` para layouts en dos columnas
- Botones de acción responsive
- Legible en todos los tamaños de pantalla

✅ **Estilos Tailwind para Formulario**
- Inputs: `px-4 py-3 border-2 border-gray-300 rounded-lg`
- Focus state: `outline-2 outline-blue-600`
- Disabled state: `opacity-60 cursor-not-allowed`
- Error state: `border-red-600 bg-red-50`
- Success state: `border-green-600`
- Espaciado: `mb-6` entre campos

✅ **Botones de Acción**
- Botón principal: "Enviar Solicitud" (verbo de acción)
- Botón secundario: "Limpiar Formulario" (reset)
- Estados: hover, disabled, focus
- Estilos diferenciados visualmente

---

### Validación Completa (validation.js)

✅ **Validación en Tiempo Real**
- Validación al perder el foco (`blur`)
- Validación al cambiar (`change`)
- Validación con debounce en inputs de texto
- Feedback inmediato al usuario

✅ **Validaciones Específicas**
- **Nombre de empresa**: Obligatorio, mínimo 3 caracteres
- **Email**: Formato válido (regex)
- **Teléfono**: Formato válido (soporta +, -, (), espacios)
- **Nombre completo**: Obligatorio, mínimo 3 caracteres, solo letras y espacios
- **Números**: Valores positivos
- **Áreas de texto**: Longitud mínima (10 chars) y máxima (1000 chars)
- **Checkboxes**: Validación de grupos (mínimo 1 seleccionado)

✅ **Mensajes de Error Claros**
- Mensajes específicos para cada tipo de error
- Se muestran debajo del campo
- Color rojo (#dc2626) para errores
- Clase `error-message` para estilos

✅ **Estados Visuales**
- **Input error**: Border rojo, fondo rojo suave
- **Input success**: Border verde cuando es válido
- **Input disabled**: Gris, cursor no-allowed
- **Focus**: Outline azul y offset

✅ **Prevención de Envío**
- Validación completa antes de permitir envío
- Si hay errores, se previene `preventDefault()`
- Scroll automático al primer campo con error
- Focus en el campo para facilitar corrección

✅ **Mensaje de Éxito**
- Se muestra cuando validación es correcta
- Diseño destacado (verde, con checkmark)
- Se oculta después de 3 segundos
- Formulario se resetea automáticamente

✅ **Validación de Grupos**
- Validación de múltiples checkboxes
- Requiere al menos una opción seleccionada
- Mensajes claros para grupos

---

## 🚀 Cómo Usar

### 1. Abrir en el Navegador

Simplemente abre `index.html` en tu navegador:

```bash
# Opción 1: Desde VS Code
# Click derecho en index.html → "Open with Live Server"

# Opción 2: Desde terminal
python -m http.server 8000
# Luego visita http://localhost:8000
```

### 2. Navegar el Sitio

- **Landing Page**: Muestra información de la empresa, características y beneficios
- **Botón "Aplicar ahora"**: Te lleva al formulario de solicitud
- **Menú en móvil**: Toggle interactivo para abrir/cerrar menú

### 3. Completar el Formulario

- Rellena todos los campos requeridos (marcados con *)
- El formulario valida en tiempo real
- Si hay errores, aparecen en rojo debajo del campo
- Corrige los errores y vuelve a intentar
- Cuando todo esté correcto, haz click en "Enviar Solicitud"

### 4. Validación del Formulario

El formulario valida:
- ✓ Campos obligatorios
- ✓ Formato de email
- ✓ Formato de teléfono
- ✓ Longitud de texto
- ✓ Valores numéricos positivos
- ✓ Aceptación de términos
- ✓ Selección de al menos una opción en checkboxes

---

## 🎨 Colores y Diseño

**Paleta Principal**:
- Azul primario: `#1e40af` (blue-900) a `#0369a1` (cyan-600)
- Rojo (errores): `#dc2626` (red-600)
- Verde (éxito): `#059669` (emerald-600)
- Gris (texto): `#374151` (gray-700)

**Tipografía**:
- Font: Inter (sans-serif)
- Headings: 600-700 font-weight
- Body: 400 font-weight

---

## 🛠️ Tecnologías Usadas

- **HTML5**: Estructura semántica
- **Tailwind CSS**: CDN para estilos
- **JavaScript Vanilla**: Validación y interactividad
- **Google Fonts**: Tipografía Inter
- **Schema.org**: SEO estructurado

---

## 📱 Responsividad

Los breakpoints de Tailwind usados:

- **Mobile**: < 768px (por defecto)
- **Tablet**: `md:` (768px - 1024px)
- **Desktop**: `lg:` (1024px+)

Ejemplos:
```html
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
```

---

## ♿ Accesibilidad

✅ WCAG 2.1 Nivel A cumplido
- Atributos ARIA apropiados
- Contraste de colores válido
- Navegación por teclado
- Etiquetas semánticas
- Atributos alt en imágenes

---

## 🔍 SEO

✅ Optimizaciones implementadas:
- Meta description
- Keywords relevantes
- Estructura de headings (H1 → H2 → H3)
- Schema.org Organization
- URLs descriptivas
- Atributos alt en imágenes

---

## 📝 Notas Importantes

1. **Tailwind CDN**: Se usa el CDN de Tailwind, no hay compilación necesaria
2. **JavaScript**: Sin dependencias externas, vanilla JS puro
3. **Validación**: Solo del lado del cliente (lado servidor no implementado en esta fase)
4. **Almacenamiento**: El formulario no se almacena en BD (podría extenderse)
5. **Email**: Los emails no se envían realmente (integración futura con backend)

---

## 🎯 Próximos Pasos (Opcionales)

Para producción, considera:

1. **Backend**: Integrar con API para almacenar solicitudes
2. **Email**: Enviar confirmación por email
3. **Recaptcha**: Añadir protección contra spam
4. **Autenticación**: Sistema de login para dashboard
5. **Base de datos**: Almacenar información de solicitudes
6. **Analytics**: Google Analytics para seguimiento

---

## 📧 Contacto

**TrackFlow**
- 📧 contacto@trackflow.com
- 📞 +1-555-TRACK-FLOW
- 🌐 trackflow.com

---

**Creado con ❤️ para TrackFlow AI Engineering**
