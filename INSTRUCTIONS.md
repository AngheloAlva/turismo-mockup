# Documento Base - Sistema de Gestión de Ventas y Tours

Este documento contiene los módulos, flujos de información y mejoras identificadas para el desarrollo de la maqueta del sistema de **TurismoChileTours**.  
El sistema debe integrarse con la página web para unificar la gestión de ventas, programas y excursiones.

---

## Módulos del Sistema

### 1. Navegación de Ventas
- **Vista principal**: lista de vouchers.
- **Acciones rápidas**:
  - Crear Venta
  - Nueva Recepción (ventas recibidas de subcontratos).

#### Registro de Ventas
- **Datos principales**:
  - Canal de venta: Físico u Operador.
  - Tipo de venta.
  - Vendedor: depende del canal (lista de vendedores internos o agencias externas).
- **Sección Registro de ventas y cotización**:
  - Información básica de la venta.
- **Sección Detalles de Evento**:
  - Fecha de evento.
  - Tour/evento.
  - Comentarios adicionales.
  - Horario.
  - (Opcional/Mejorable) Cantidad de adultos, niños, adultos mayores → actualmente obligatorios pero se sugiere eliminarlos o flexibilizarlos.
- **Información de pago**:
  - Precio base del tour.
  - Entradas adicionales (ej. museo).
- **Registro de pagos**:
  - Devolución (switch).
  - Medio de pago.
  - Monto.
  - Fecha movimiento.
  - Comentarios.

#### Problema actual
- Los vouchers se generan en Power BI desde Power Apps → retrasos y olvidos.
  
#### Mejora
- Mostrar el voucher en la **web** además de enviarlo por correo.

---

### 2. Gestión de Participantes
- **Funcionalidad**: visualizar y modificar la información de participantes.
- **Datos de participantes**:
  - Nombre
  - Identidad (RUT u otro)
  - País
  - Hotel
  - Teléfono
  - Alimentación (normal, celíaco, vegano, etc.)
  - Edad
  - Correo
- **Problemas actuales**:
  - La edición de datos requiere copiar el voucher y buscar en otro módulo.
- **Mejoras**:
  - Edición directa desde la vista de voucher.
  - Switch "Contactado" → cambiar nombre y automatizar mediante correo de confirmación que actualice el estado.

---

### 3. Panel de Gestión de Tours/Eventos
- **Vista principal**: lista con información de cada tour/evento:
  - Imagen
  - Voucher
  - Nombre del tour/evento (ej. Tour Astronómico, Laguna Cejar, Transfer OUT)
  - Fecha del evento
  - Cantidad de pasajeros
  - Vuelo
  - Inicio y término
  - Guía
  - Conductor
- **Problema actual**:
  - Asignación de guía y conductor manual, uno por uno.
- **Mejora**:
  - Implementar checkboxes en tabla (ej. con TanStack Table) para asignación múltiple.

---

### 4. Traspasos
- **Recepción de ventas de otras empresas**:
  - Datos: voucher, recibido (switch), agencia/empresa, pagado (estado: pendiente/pagado).
- **Traspasos hacia otras empresas**:
  - Selección de voucher.
  - Asignación de agencia receptora.
- **Importancia**: necesario para cobrar y llevar control de ventas recibidas/traspasadas.

---

### 5. Creación de Tours y Paquetes
- **Datos requeridos**:
  - Tipo de evento (tour, etc.).
  - Nombre de evento ref.
  - ID ref.
  - Detalle del tour.
  - Recomendación de evento/tour (ej. precios por entradas diferenciados).
- **Detalles adicionales**:
  - Monto adulto, traspaso adulto, costo entrada adulto.
  - Monto niño, traspaso niño, costo entrada niño.
  - Monto adulto mayor, traspaso adulto mayor, costo entrada adulto mayor.
  - Hora inicio y término.
  - Foto representativa.
- **Integración con la web**:
  - Publicación de tours y paquetes creados directamente en la página.

---

### 6. Gestión de Pagos
- Módulo orientado a cuadrar caja.
- Información aún no especificada.
- Puede estar inicialmente **bloqueado o sin acceso**.

---

## Mejoras Generales
- Unificación de flujos: generación y visualización de vouchers desde la **web**.
- Automatización de confirmación de participantes mediante correos.
- Asignación masiva de guías y conductores.
- Flexibilización de cantidades de pasajeros en ventas.
- Edición de participantes directamente desde el detalle del voucher.

---

### Estilo y Diseño General
Estilo base: Minimalista, limpio y moderno.
Colores principales:
Fondo: blanco (#FFFFFF)
Texto: negro/gris oscuro (#000000 o #333333)
Detalles y acentos: naranja (#FF6600 aprox.)
Bordes y esquinas: radio de 8px en la mayoría de componentes (botones, tarjetas, modales, inputs).
Iconografía: simple y clara, preferencia por line icons.
Distribución: dashboard con sidebar de navegación izquierda + navbar superior minimalista (perfil de usuario, notificaciones, idioma).