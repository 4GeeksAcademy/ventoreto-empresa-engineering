# TrackFlow - Datos de Prueba para Formulario

## 📋 Conjuntos de Datos para Testing

### Dataset 1: Empresa Pequeña (Válido ✓)

```
Nombre Empresa:        "TechStore Madrid"
Sector:               "Electrónica"
Facturación Anual:    "250000"
Empleados:            "15"

Nombre Contacto:      "Carlos Rodríguez García"
Email:               "carlos.rodriguez@techstore.es"
Teléfono:            "+34 912 345 678"
Puesto:              "Gerente de Logística"

Países:              España
Volumen Mensual:     "0 - 500 pedidos"
Servicios:           
  - Gestión de Almacenes
  - Seguimiento en Tiempo Real

Solución Actual:     "Actualmente usamos una hoja de cálculo de Excel"
Retos:               "Necesitamos automatizar nuestro proceso de picking y empaques"
Cómo encontró:       "Motor de búsqueda"
Términos:            Aceptado ✓
```

**Resultado esperado**: ✅ ENVÍO EXITOSO

---

### Dataset 2: Empresa Mediana (Válido ✓)

```
Nombre Empresa:        "FashionHub Barcelona S.L."
Sector:               "Moda y Accesorios"
Facturación Anual:    "1500000"
Empleados:            "45"

Nombre Contacto:      "María Isabel López Martínez"
Email:               "maria.lopez@fashionhub.com"
Teléfono:            "+34 933 456 789"
Puesto:              "Directora de Operaciones"

Países:              Estados Unidos, España
Volumen Mensual:     "2,000 - 5,000 pedidos"
Servicios:           
  - Gestión de Almacenes
  - Última Milla
  - Logística Inversa
  - Seguimiento en Tiempo Real
  - Reportes y Dashboards

Solución Actual:     "Tenemos dos sistemas separados: SAP en el warehouse principal y un ERP legacy en Zaragoza"
Retos:               "Queremos una visión única de nuestro inventario en tiempo real y mejorar la sincronización entre almacenes. También necesitamos reducir nuestro tasa de devoluciones que actualmente está en 22%."
Cómo encontró:       "LinkedIn"
Términos:            Aceptado ✓
```

**Resultado esperado**: ✅ ENVÍO EXITOSO

---

### Dataset 3: Empresa Grande (Válido ✓)

```
Nombre Empresa:        "Global Commerce Solutions Inc."
Sector:               "Electrónica"
Facturación Anual:    "8000000"
Empleados:            "120"

Nombre Contacto:      "John Michael Thompson"
Email:               "john.thompson@globalcommerce.com"
Teléfono:            "+1 (555) 234-5678"
Puesto:              "VP of Supply Chain"

Países:              Estados Unidos, Ambos países
Volumen Mensual:     "10,000+ pedidos"
Servicios:           
  - Gestión de Almacenes
  - Última Milla
  - Logística Inversa
  - Seguimiento en Tiempo Real
  - Reportes y Dashboards
  - Integración con API

Solución Actual:     "Combinación de Shopify Plus, Flexport, y Rivigo en India. Tres sistemas separados causando dilaciones en la coordinación."
Retos:               "Necesitamos una solución unificada que maneje nuestras operaciones en dos continentes. Queremos reducir el tiempo de ciclo de devoluciones de 14 días a 5 días y mejorar nuestra tasa de entregas a tiempo del 87% al 95%."
Cómo encontró:       "Recomendación"
Términos:            Aceptado ✓
```

**Resultado esperado**: ✅ ENVÍO EXITOSO

---

## 🚫 Conjuntos de Datos INVÁLIDOS (Para Testing de Errores)

### Dataset A: Nombre Empresa Demasiado Corto

```
Nombre Empresa:        "AI"  ← INVÁLIDO (2 caracteres)
Resultado:            ❌ Error: "El nombre debe tener al menos 3 caracteres"
```

---

### Dataset B: Email Inválido

```
Email:                "not-an-email"  ← INVÁLIDO
Resultado:            ❌ Error: "Ingresa un email válido"
```

**Variaciones de emails inválidos**:
- `user@` (incompleto)
- `@example.com` (sin usuario)
- `user@domain` (sin extensión)
- `user @example.com` (con espacio)

---

### Dataset C: Teléfono Inválido

```
Teléfono:             "12"  ← INVÁLIDO (muy corto)
Resultado:            ❌ Error: "Ingresa un teléfono válido"
```

**Variaciones de teléfonos inválidos**:
- `1` (muy corto)
- `abc-def-ghij` (sin dígitos)
- Vacío

**Teléfonos válidos que SÍ aceptamos**:
- `+34 912 345 678`
- `+1 (555) 234-5678`
- `912-345-678`
- `912345678`
- `(034) 912 345 678`

---

### Dataset D: Nombre Completo con Números

```
Nombre:               "Juan123Garcia"  ← INVÁLIDO (contiene números)
Resultado:            ❌ Error: "No puede contener números o caracteres especiales"
```

---

### Dataset E: Números Negativos

```
Facturación Anual:    "-500000"  ← INVÁLIDO
Empleados:            "-50"      ← INVÁLIDO
Resultado:            ❌ Error: "Debe ser un número positivo"
```

---

### Dataset F: Retos Demasiado Cortos

```
Retos:                "Optimizar costos"  ← INVÁLIDO (10 chars requeridos)
Resultado:            ❌ Error: "Por favor, proporciona más detalles (mínimo 10)"
```

---

### Dataset G: Retos Demasiado Largos

```
Retos:                "Lorem ipsum dolor sit amet consectetur adipiscing elit..." (> 1000 chars)
Resultado:            ❌ Error: "El texto es muy largo (máximo 1000 caracteres)"
```

---

### Dataset H: Campos Obligatorios Vacíos

```
Nombre Empresa:       "" (vacío)
Resultado:            ❌ Error: "Nombre de la empresa es obligatorio"

Email:                "" (vacío)
Resultado:            ❌ Error: "Email es obligatorio"

(etc para todos los obligatorios)
```

---

### Dataset I: Sin Países Seleccionados

```
Países:               [ninguno seleccionado]
Resultado:            ❌ Error: "Selecciona al menos una opción de Países"
```

---

### Dataset J: Sin Servicios Seleccionados

```
Servicios:            [ninguno seleccionado]
Resultado:            ❌ Error: (Solo se valida si es requerido - actualmente no es)
```

---

### Dataset K: Términos No Aceptados

```
Términos y Cond.:     [NO MARCADO]
Resultado:            ❌ Error: "Debes aceptar los términos y condiciones"
```

---

## 🔄 Flujos de Prueba Recomendados

### Flujo 1: Happy Path (Ruta Feliz)
1. Usar **Dataset 1 (Empresa Pequeña)**
2. Llenar todos los campos correctamente
3. Verificar que no haya errores
4. Enviar formulario
5. Verificar mensaje de éxito

### Flujo 2: Validación Progresiva
1. Click "Enviar" sin rellenar nada
2. Verificar que aparezcan todos los errores
3. Rellenar campos uno a uno
4. Ver cómo desaparecen los errores
5. Enviar cuando todo esté correcto

### Flujo 3: Validación de Tipos de Datos
1. Probar Dataset A (nombre corto)
2. Probar Dataset B (email inválido)
3. Probar Dataset C (teléfono inválido)
4. Probar Dataset E (números negativos)

### Flujo 4: Validación de Texto Largo
1. Campo "Retos": Escribir solo "12345" → Error
2. Escribir "Queremos optimizar" → Válido
3. Peguar 2000 caracteres → Error

### Flujo 5: Checkboxes
1. No seleccionar nada → Error al enviar
2. Seleccionar 1 opción → Válido
3. Seleccionar múltiples → Válido

### Flujo 6: Mobile Testing
1. Usar **Dataset 2** en dispositivo móvil
2. Verificar que se vea correctamente
3. Completar formulario con teclado móvil
4. Verificar validación funcione igual

---

## ✅ Validación Esperada Por Campo

| Campo | Válido | Inválido | Notas |
|-------|--------|----------|-------|
| Nombre Empresa | "TechStore" | "", "AB", "123" | Min 3 chars, solo letras |
| Email | "user@example.com" | "invalid", "@example", "user@" | Regex completo |
| Teléfono | "+34 912 345 678" | "12", "abc-def" | Min 7 caracteres |
| Nombre | "Juan García" | "Juan123", "", "JJ" | Min 3, solo letras |
| Números | "1000", "5000000" | "0", "-100", "abc" | Positivos, números |
| Texto largo | "Texto de más de 10 chars" | "12345", > 1000 | Entre 10-1000 |
| Select | Cualquier opción | Valor vacío | Requerido |
| Checkbox grupo | Min 1 seleccionado | Ninguno | Si es requerido |
| Términos | Aceptado | No aceptado | Requerido siempre |

---

## 🎯 Casos Fronterizos (Edge Cases)

```
1. Nombre con caracteres especiales:
   "José María Pérez-López" → ✓ Válido

2. Email con plus sign:
   "user+tag@example.com" → ✓ Válido

3. Empresa con números en nombre:
   "123Retail Inc." → ✓ Válido (números en empresa OK)

4. Teléfono con caracteres especiales:
   "+34 (912) 345-678" → ✓ Válido

5. Texto exacto en límite:
   10 caracteres → ✓ Válido
   1000 caracteres → ✓ Válido
   1001 caracteres → ✗ Inválido

6. Número 0:
   "0" empleados → ✗ Inválido (debe ser > 0)
   "1" empleado → ✓ Válido
```

---

## 🏁 Resultado de Pruebas

Cuando ejecutes pruebas, documenta:
- Fecha y hora
- Navegador y versión
- Dispositivo/Resolución
- Dataset usado
- Resultado (Pasó/Falló)
- Captura de pantalla (si falló)

---

**Generado con ❤️ para TrackFlow QA Testing**
