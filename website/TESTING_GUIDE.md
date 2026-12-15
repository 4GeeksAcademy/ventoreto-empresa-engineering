# TrackFlow Website - Guía de Pruebas

## 🧪 Pruebas del Sitio Web

### 1. Landing Page (index.html)

#### Responsividad
1. Abre `http://localhost:8000/index.html`
2. Redimensiona la ventana del navegador:
   - **Móvil** (< 768px): Verifica menú móvil funcione
   - **Tablet** (768px - 1024px): Verifica dos columnas en features
   - **Desktop** (> 1024px): Verifica tres columnas en features

#### Navegación
- [ ] Click en logo "TrackFlow" - Scroll suave
- [ ] Click en "Características" - Scroll a sección features
- [ ] Click en "Beneficios" - Scroll a sección benefits
- [ ] Click en "¿Por qué nosotros?" - Scroll a sección why-us
- [ ] Click en "Aplicar ahora" - Va a application.html

#### Menú Móvil (en pantalla pequeña)
- [ ] Click en botón hamburguesa - Menú se abre
- [ ] Click en link del menú - Se cierra automáticamente
- [ ] Click fuera del menú - Permanece abierto (esperado)

#### Interactividad
- [ ] Hover sobre botones principales - Cambios visuales
- [ ] Hover sobre feature cards - Se elevan
- [ ] Hover sobre links en footer - Cambian a azul

#### Accesibilidad
- [ ] Tab por toda la página - Todos los elementos son accesibles
- [ ] Enter en botones - Funcionan correctamente
- [ ] Screen reader test - Contenido se lee bien

### 2. Formulario de Aplicación (application.html)

#### Validación de Campos Obligatorios

**Test 1: Envío vacío**
1. Abre `http://localhost:8000/application.html`
2. Click en "Enviar Solicitud" sin completar nada
3. Resultado esperado:
   - ✓ Múltiples errores debajo de cada campo requerido
   - ✓ Scroll automático al primer error
   - ✓ Focus en campo con error

**Test 2: Nombre de empresa**
```
Casos de prueba:
[ ] Campo vacío → Error: "Nombre de la empresa es obligatorio"
[ ] 1 carácter → Error: "El nombre debe tener al menos 3 caracteres"
[ ] "ABC" → ✓ Válido (success state con borde verde)
[ ] "Mi Empresa S.A." → ✓ Válido
```

**Test 3: Email**
```
Casos de prueba:
[ ] vacío → Error: "Email es obligatorio"
[ ] "invalido" → Error: "Ingresa un email válido"
[ ] "user@" → Error: "Ingresa un email válido"
[ ] "user@example.com" → ✓ Válido
[ ] "user+tag@example.co.uk" → ✓ Válido
```

**Test 4: Teléfono**
```
Casos de prueba:
[ ] vacío → Error: "Teléfono es obligatorio"
[ ] "12" → Error: "Ingresa un teléfono válido"
[ ] "+34 912 345 678" → ✓ Válido
[ ] "+1 555 8249" → ✓ Válido
[ ] "912-345-678" → ✓ Válido
[ ] "(034) 912 345 678" → ✓ Válido
```

**Test 5: Nombre completo**
```
Casos de prueba:
[ ] vacío → Error: "Nombre completo es obligatorio"
[ ] "JJ" → Error: "El nombre debe tener al menos 3 caracteres"
[ ] "Juan123" → Error: "El nombre no puede contener números"
[ ] "Juan García" → ✓ Válido
[ ] "María José López-Pérez" → ✓ Válido
[ ] "José María" → ✓ Válido
```

**Test 6: Números (Facturación, Empleados)**
```
Casos de prueba:
[ ] vacío → Error: "obligatorio"
[ ] "0" → Error: "Debe ser un número positivo"
[ ] "-100" → Error: "Debe ser un número positivo"
[ ] "1000000" → ✓ Válido
[ ] "5000000.50" → ✓ Válido
```

**Test 7: Áreas de texto (Challenges)**
```
Casos de prueba:
[ ] vacío → Error: "obligatorio"
[ ] "12345" → Error: "Por favor, proporciona más detalles (mín 10)"
[ ] "Queremos optimizar nuestros costos de envío" → ✓ Válido
[ ] (texto > 1000 chars) → Error: "El texto es muy largo"
```

#### Validación de Selectores

**Test 8: Sector industrial**
```
[ ] Sin seleccionar → Error al enviar
[ ] "Moda y Accesorios" → ✓ Válido
[ ] "Electrónica" → ✓ Válido
[ ] "Otro" → ✓ Válido
```

**Test 9: Volumen mensual**
```
[ ] Sin seleccionar → Error al enviar
[ ] "0 - 500 pedidos" → ✓ Válido
[ ] "10,000+ pedidos" → ✓ Válido
```

#### Validación de Checkboxes

**Test 10: Países de operación**
```
[ ] Ninguno seleccionado → Error: "Selecciona al menos una opción"
[ ] "Estados Unidos" → ✓ Válido
[ ] "España" + "Ambos" → ✓ Válido (múltiples)
```

**Test 11: Servicios requeridos**
```
[ ] Ninguno → Error al enviar
[ ] "Gestión de Almacenes" → ✓ Válido
[ ] Múltiples seleccionados → ✓ Válido
```

**Test 12: Términos y condiciones**
```
[ ] No aceptado → Error: "Debes aceptar los términos"
[ ] Aceptado → ✓ Válido
```

#### Validación en Tiempo Real

**Test 13: Mientras escribes**
1. Click en campo de email
2. Escribe: "invalid"
3. Espera 300ms sin escribir
4. Resultado: Error aparece automáticamente
5. Escribe correctamente: "user@example.com"
6. Resultado: Error desaparece, border verde

**Test 14: Focus y Blur**
1. Click en campo de nombre
2. No escribas nada
3. Click fuera (blur)
4. Resultado: Error aparece
5. Escribe "Juan"
6. Resultado: Error desaparece

#### Estados Visuales

**Test 15: Input Error State**
```
Verifica cuando hay error:
- [ ] Border rojo (#dc2626)
- [ ] Fondo rojo suave (#fef2f2)
- [ ] Mensaje de error en rojo debajo
- [ ] Focus outline azul encima del error
```

**Test 16: Input Success State**
```
Cuando campo es válido:
- [ ] Border verde (#10b981)
- [ ] Sin fondo rojo
- [ ] Sin mensaje de error
```

**Test 17: Input Disabled State** (si existe)
```
- [ ] Fondo gris
- [ ] Cursor no-allowed
- [ ] Opacidad reducida
```

#### Formulario Completo

**Test 18: Envío exitoso**
1. Rellena todos los campos correctamente:
   ```
   Empresa: "Mi Tienda S.A."
   Sector: "Electrónica"
   Facturación: "500000"
   Empleados: "50"
   
   Nombre: "Juan García López"
   Email: "juan@ejemplo.com"
   Teléfono: "+34 912 345 678"
   Puesto: "Director Logístico"
   
   Países: Selecciona "España"
   Volumen: "2,000 - 5,000 pedidos"
   Servicios: Selecciona "Última Milla"
   
   Retos: "Queremos optimizar nuestros tiempos de envío y mejorar la experiencia del cliente"
   Términos: Aceptado
   ```
2. Click en "Enviar Solicitud"
3. Resultado esperado:
   - ✓ Mensaje de éxito verde aparece
   - ✓ Contiene checkmark y mensaje personalizado
   - ✓ Se oculta después de 3 segundos
   - ✓ Formulario se resetea
   - ✓ Todos los campos limpios

**Test 19: Limpiar Formulario**
1. Rellena algunos campos
2. Click en "Limpiar Formulario"
3. Resultado:
   - ✓ Todos los campos se vacían
   - ✓ Todos los errores desaparecen
   - ✓ Estados visuales se resetean

#### Responsividad del Formulario

**Test 20: Mobile (< 768px)**
- [ ] Fieldsets ocupan 100% ancho
- [ ] Inputs apilados verticalmente
- [ ] Botones apilados
- [ ] Legible y usable

**Test 21: Tablet (768px - 1024px)**
- [ ] Dos campos por fila donde aplique
- [ ] Fieldsets responsive
- [ ] Botones lado a lado

**Test 22: Desktop (> 1024px)**
- [ ] Dos campos por fila
- [ ] Amplio espacio
- [ ] Fácil lectura

#### Accesibilidad del Formulario

**Test 23: Labels y Asociación**
- [ ] Tab por campos - Todos accesibles
- [ ] Cada input tiene label o aria-label
- [ ] Screen reader lee labels correctamente
- [ ] Enter en inputs genera focus visual

**Test 24: Atributos ARIA**
- [ ] aria-required en campos obligatorios
- [ ] aria-label en campos
- [ ] Fieldsets con legend accesibles

---

## 🔍 Pruebas Adicionales

### Browser Testing
- [ ] Chrome (últimas versiones)
- [ ] Firefox
- [ ] Safari
- [ ] Edge
- [ ] Mobile Chrome (Android)
- [ ] Mobile Safari (iOS)

### Performance
- [ ] Página carga en < 2 segundos
- [ ] No hay script errors en consola
- [ ] Validación no causa lag
- [ ] Smooth scroll funciona

### Seguridad
- [ ] No hay XSS (prueba con `<script>`)
- [ ] No hay inyección de código
- [ ] Sanitización básica de inputs

---

## 📝 Reporte de Pruebas

Cuando pruebes, documenta:
1. **Navegador y versión**
2. **Sistema operativo**
3. **Tamaño de pantalla**
4. **Resultado** (Pasó ✓ / Falló ✗)
5. **Notas** (si aplica)

Ejemplo:
```
Test 3: Email validation - Invalid format
Browser: Chrome 120 (Windows 11)
Screen: 1920x1080
Input: "invalido"
Expected: Error message appears
Result: ✓ PASSED
Notes: Error appeared correctly with red styling
```

---

## ✅ Checklist Final

Antes de considerar completo:
- [ ] Todos los tests de validación pasan
- [ ] Responsividad en 3+ dispositivos
- [ ] Accesibilidad en 3+ navegadores
- [ ] No hay errores en consola
- [ ] Performance satisfactoria
- [ ] Mensajes de error claros
- [ ] UX fluido y profesional

---

**¡Happy Testing!** 🚀
