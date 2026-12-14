# JZ3D — Calculadora de impresión 3D

Sistema de costos, análisis geométrico 3D, planificación y presupuestos para impresión 3D FDM de JZ3D (Joaquín Zarza).

Disponible online en GitHub Pages: **[https://joakozarza.com.ar/Calcu3D/](https://joakozarza.com.ar/Calcu3D/)**

---

## Identidad y modos

La interfaz usa ultravioletas (#2A1466 y #5B21E6), lima (#B8F02A) y mostaza (#E1A60F), con bandas horizontales inspiradas en las capas FDM. La lima señala acciones y precio; la mostaza indica advertencias y estimaciones.

La calculadora abre en **Simple** para orientar a quien recién empieza: permite importar una placa preparada desde Bambu Studio o cargar manualmente el tiempo y los gramos de Bambu Handy. **Pro** conserva los controles técnicos, el visor, tarifas, materiales, máquina, mano de obra, extras, gastos, herramientas de cotización, PDF, Gantt y fórmulas. Ambos modos comparten el mismo cálculo y guardan la selección sin borrar los datos existentes.

## 🚀 Funcionalidades Principales

### 1. Visor 3D e Importador Inteligente (`.STL` · `.3MF` · `.GCODE`)
- **Visor WebGL 100% local**: Arrastrá o seleccioná archivos `.stl` (binario o ASCII) o `.3mf` para inspeccionarlos sobre una cama virtual (`220×220 mm` / `256×256 mm`) con rotación, zoom y vista en malla, además de un **modelo técnico demo** integrado.
- **Análisis Geométrico Automático**: Mide dimensiones ($X \times Y \times Z$), volumen sólido ($\text{cm}^3$), área superficial y estima consumo de filamento y tiempo según polímero, % de relleno y altura de capa.
- **Lectura Exacta de Laminadores**: Lee metadatos de tiempo y peso (incluyendo múltiples colores AMS/MMU) desde `.gcode`, `.gco` y `.3mf` laminados (Cura, Bambu Studio, OrcaSlicer, PrusaSlicer).

### 2. Selector de Perfiles de Tarifa y Modo Dual
- **Simple** es la entrada guiada para datos de Bambu Studio o Bambu Handy; **Pro** mantiene los parámetros y herramientas técnicas.
- **Tipos de precio**:
  - **Al costo**: Costo puro de reposición sin margen ni mano de obra comercial.
  - **Cliente frecuente**: 25% de margen.
  - **Amigos y familia**: 15% de margen y media mano de obra.
  - **Precio normal**: Margen completo, amortización de equipamiento, mano de obra y comisiones.
  - **Personalizado**: Ajuste manual libre.

### 3. Filamentos con Color Dinámico y Casilleros Destacados
- Las tarjetas de filamento detectan automáticamente el color escrito en el nombre (Rojo, Azul, Blanco, Negro, Verde, etc.) y permiten ajustarlo manualmente con un selector cromático, aplicando un **borde y teñido leve** a la tarjeta y al modelo del visor 3D.
- Casilleros de entrada y salida clave resaltados para lectura rápida en taller.

### 4. Planificador de Producción y Diagrama de Gantt
- Programa automáticamente las placas en paralelo según cantidad de impresoras disponibles, horas diarias y eficiencia operativa.
- Calcula **plazo estimado en días hábiles**, **fecha estimada de entrega** y **alerta de aprovechamiento de última placa**.

### 5. Tabla Comparativa de Economía de Escala y Guía En Vivo
- Simula automáticamente precios unitarios y ahorros para `1`, `5`, `10`, `25` y `50` unidades (aplicable con un clic).
- Sección educativa inferior con **cuentas en vivo** usando los valores del proyecto actual.

### 6. Personalización de PDF Oficial y Cotización WhatsApp
- Membrete A4 profesional configurable con datos del solicitante, seña (%), plazo automático o personalizado, validez, logo institucional editable, desglose interno opcional y cláusula automática de acabado (**sin pintura** por defecto, o con detalle de post-procesado si se activa).
- Generación directa de presupuesto formateado para **WhatsApp** y copia de **Ficha Técnica**.

---

*Desarrollado para JZ3D — Impresión 3D.*
