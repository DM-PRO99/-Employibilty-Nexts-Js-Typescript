# 🧪 Prueba Técnica – Evaluación de Empleabilidad  
**Stack:** TypeScript + Next.js 15  
**API:** Rick and Morty (https://rickandmortyapi.com)  
**Modalidad:** Individual  
**Duración sugerida:** 6 a 8 horas  

---

## 📌 Contexto

Has sido incorporado/a a un equipo de desarrollo que mantiene una aplicación web construida con **Next.js 15 y TypeScript**.  
La aplicación consume datos públicos de la **API de Rick and Morty** para mostrar información de personajes.

El proyecto **funciona de forma parcial**, pero presenta múltiples problemas reales que suelen encontrarse en proyectos existentes:

- Errores de lógica
- Tipado deficiente o inexistente
- Mala organización de carpetas
- Mezcla de responsabilidades
- Uso incorrecto de datos de la API
- Falta de manejo de estados (loading / error)

Este ejercicio **NO consiste en crear una app desde cero**, sino en **analizar, corregir y mejorar código existente**, tal como ocurre en un entorno laboral real.

---

## 🎯 Objetivo del Ejercicio

Evaluar tu capacidad para:

- Leer y comprender código ajeno
- Identificar errores reales
- Tomar decisiones técnicas justificadas
- Refactorizar con criterio profesional
- Usar TypeScript correctamente
- Organizar un proyecto Next.js de forma mantenible

---

## 🛠️ Tu Tarea

Debes trabajar sobre este repositorio y:

### 1️⃣ Análisis
- Revisar el proyecto existente
- Identificar problemas de:
  - Lógica
  - Tipado
  - Arquitectura
  - Buenas prácticas

### 2️⃣ Corrección y Refactorización
- Corregir errores de ejecución y renderizado
- Refactorizar el código para mejorar:
  - Legibilidad
  - Mantenibilidad
  - Separación de responsabilidades

### 3️⃣ TypeScript
- Eliminar el uso innecesario de `any`
- Definir interfaces o tipos para:
  - Respuestas de la API
  - Props de componentes
  - Funciones y helpers
- Garantizar que el proyecto compile **sin errores de TypeScript**

### 4️⃣ Consumo de API
- Consumir la API de Rick and Morty de forma correcta
- Centralizar el consumo en un servicio
- Manejar adecuadamente:
  - Estados de carga
  - Errores
  - Datos vacíos

---

## 🌐 Alcance Funcional Mínimo

La aplicación debe, como mínimo:

- Mostrar una lista de personajes
- Renderizar por personaje:
  - Nombre
  - Imagen
  - Especie
  - Estado
- Funcionar sin errores de consola
- Compilar correctamente con TypeScript

> 🔹 La navegación a detalle de personaje es **opcional**, pero será valorada positivamente.

---

## 📂 Reglas Importantes

### 🚫 NO está permitido
- Reescribir el proyecto desde cero
- Eliminar funcionalidades existentes sin justificación
- Ignorar TypeScript o desactivar validaciones
- Dejar errores o warnings de compilación
- Copiar soluciones externas sin comprenderlas

### ✅ SÍ está permitido
- Reorganizar carpetas
- Crear nuevos archivos (services, types, components, etc.)
- Mejorar la estructura del proyecto
- Agregar manejo de errores y estados
- Tomar decisiones técnicas propias (siempre que estén justificadas)

---

## 📦 Entregables

Debes entregar:

### 1️⃣ Código
- Repositorio con el proyecto corregido y refactorizado
- El proyecto debe:
  - Ejecutar correctamente
  - Compilar sin errores
  - Mantener una estructura clara

### 2️⃣ README (obligatorio)
Agrega o completa este README con una sección donde expliques:

- Principales problemas encontrados
- Decisiones técnicas tomadas
- Qué mejorarías si tuvieras más tiempo
- Dificultades enfrentadas (si las hubo)

---

## 🧠 Criterios de Evaluación

Serás evaluado/a en aspectos como:

- Comprensión del código existente
- Uso correcto de TypeScript
- Arquitectura del proyecto
- Manejo de lógica y estados
- Calidad y claridad del código
- Mentalidad profesional y comunicación técnica

> ⚠️ No se evalúa “qué tan bonito se ve”, sino **qué tan mantenible y profesional es el código**.

---

## 💬 Nota Final

Este ejercicio simula una situación real de trabajo.  
No se espera perfección, sino **criterio, claridad y capacidad de mejora**.

Piensa siempre:
> *“¿Cómo dejaría este proyecto para que otro desarrollador pueda continuarlo sin problemas?”*

Éxitos 🚀

---

## 📋 Análisis y Refactorización Realizada

### 🔍 Principales Problemas Encontrados

#### 1. **Configuración de TypeScript Deficiente**
- **Problema**: `tsconfig.json` tenía `strict: false` y `noImplicitAny: false`, lo que permitía código sin tipado adecuado.
- **Impacto**: Errores de tipo no detectados en tiempo de compilación, código propenso a errores en runtime.
- **Solución**: Habilitado `strict mode` y todas las validaciones estrictas de TypeScript.

#### 2. **Tipado Inexistente o Incorrecto**
- **Problemas detectados**:
  - Uso de `any[]` en estados de componentes (`src/app/page.tsx`)
  - Componentes sin tipado de props (`CharacterCard`, `helpers.ts`)
  - Servicio API sin tipos de retorno
  - Interfaces duplicadas e inconsistentes
- **Solución**: 
  - Creado archivo centralizado de tipos (`src/types/api.ts`) con todas las interfaces de la API
  - Tipado completo de todos los componentes y funciones
  - Eliminación de todos los `any` innecesarios

#### 3. **Errores de Lógica en el Consumo de API**
- **Problemas**:
  - `src/app/page.tsx`: Accedía directamente a `data` sin `.results`, causando error de renderizado
  - `src/services/api.ts`: Retornaba `Response` sin parsear JSON
  - Consumo duplicado de API en múltiples componentes
  - Falta de manejo de errores
- **Solución**:
  - Refactorizado servicio API con clase centralizada y manejo de errores
  - Implementado manejo correcto de respuestas de la API
  - Centralizado todo el consumo en el servicio

#### 4. **Manejo Inadecuado de Estados**
- **Problemas**:
  - Estados de loading inconsistentes
  - Falta de manejo de errores en varios componentes
  - No se mostraban estados vacíos
- **Solución**:
  - Implementado manejo consistente de estados (loading, error, empty) en todas las páginas
  - Componentes reutilizables para estados (`LoadingState`)
  - Mensajes de error informativos

#### 5. **Problemas de Arquitectura y Organización**
- **Problemas**:
  - Carpeta con nombre incorrecto (`home)`)
  - Componentes duplicados en diferentes ubicaciones
  - Mezcla de responsabilidades (UI, lógica y servicios en el mismo archivo)
  - Uso de `styled-components` sin estar instalado
  - Dependencias de Bootstrap/Tailwind sin configuración
- **Solución**:
  - Eliminada carpeta problemática
  - Reorganizada estructura de carpetas
  - Separación clara de responsabilidades (types, services, components, utils)
  - Reemplazado `styled-components` por estilos inline (más apropiado para este proyecto)

#### 6. **Componentes No Utilizados o Mal Implementados**
- **Problemas**:
  - Componentes creados pero no utilizados (`DashboardHeader`, `FiltersPanel`, `StatsCard`, `LoadingState`)
  - Componentes con lógica duplicada
- **Solución**:
  - Integrados componentes existentes en el dashboard
  - Refactorizado dashboard para usar componentes reutilizables
  - Mejorada la consistencia visual

#### 7. **Helpers con Lógica Redundante**
- **Problema**: Función `isAlive` con lógica innecesaria (`if/else` cuando un ternario o comparación directa es suficiente)
- **Solución**: Simplificada la función y agregadas funciones helper adicionales útiles

###  Decisiones Técnicas Tomadas

#### 1. **Estructura de Tipos Centralizada**
- **Decisión**: Crear `src/types/api.ts` con todos los tipos relacionados a la API
- **Justificación**: Facilita el mantenimiento, evita duplicación y garantiza consistencia en todo el proyecto

#### 2. **Servicio API con Clase y Singleton**
- **Decisión**: Implementar clase `RickAndMortyApiService` con patrón singleton y funciones de conveniencia
- **Justificación**: 
  - Permite extensibilidad futura (métodos adicionales, configuración, etc.)
  - Mantiene compatibilidad con código existente mediante funciones exportadas
  - Facilita testing y mockeo

#### 3. **Manejo de Errores con Clase Personalizada**
- **Decisión**: Crear `ApiServiceError` para errores específicos de la API
- **Justificación**: Permite diferenciar errores de red de errores de la API, mejorando el debugging y UX

#### 4. **Estilos Inline en lugar de Librerías Externas**
- **Decisión**: Usar estilos inline en lugar de `styled-components` o frameworks CSS
- **Justificación**: 
  - Evita dependencias innecesarias
  - Más apropiado para un proyecto pequeño
  - Mantiene el bundle pequeño

#### 5. **Uso de `useMemo` para Filtrado**
- **Decisión**: Implementar filtrado con `useMemo` en lugar de estado separado
- **Justificación**: Mejora el rendimiento evitando recálculos innecesarios y simplifica la lógica del componente

#### 6. **Componentes Funcionales con TypeScript Estricto**
- **Decisión**: Todos los componentes son funciones con tipado completo de props
- **Justificación**: Mejor autocompletado, detección temprana de errores, código más mantenible

### 🚀 Funcionalidades Adicionales Implementadas

#### 1. **Navegación a Detalle de Personaje** ✅
- **Implementación**: Página de detalle completa en `/character/[id]`
- **Características**:
  - Ruta dinámica usando Next.js App Router
  - Diseño responsive con layout de dos columnas
  - Muestra información completa del personaje (origen, ubicación, episodios, etc.)
  - Botón de navegación para volver
  - Manejo de errores y estados de carga
- **Navegación**: Las tarjetas de personajes ahora son clickeables y navegan al detalle usando `Link` de Next.js

#### 2. **Lazy Loading de Imágenes** ✅
- **Implementación**: Componente `LazyImage` personalizado
- **Características**:
  - Usa Intersection Observer API para detectar cuando las imágenes están cerca del viewport
  - Carga imágenes solo cuando son necesarias (50px antes de ser visibles)
  - Muestra spinner de carga mientras carga la imagen
  - Manejo de errores con mensaje informativo
  - Transición suave al aparecer la imagen
- **Beneficios**:
  - Mejora significativa del rendimiento inicial
  - Reduce el uso de ancho de banda
  - Mejor experiencia de usuario con estados de carga visuales

#### 3. **Mejoras de Estética** ✅
- **Diseño Moderno**: 
  - Tipografía mejorada con fuente Inter de Google Fonts
  - Gradientes en títulos y tarjetas de estadísticas
  - Sombras suaves y transiciones fluidas
  - Paleta de colores consistente y profesional
- **Componentes Mejorados**:
  - Tarjetas de personajes con efectos hover mejorados
  - Tarjetas de estadísticas con gradientes y animaciones
  - Panel de filtros con mejor UX
  - Estados de carga y error más informativos

### 🚀 Qué Mejoraría si Tuviera Más Tiempo

1. **Testing**
   - Agregar tests unitarios para servicios y helpers
   - Tests de integración para componentes críticos
   - Tests E2E para flujos principales

2. **Optimización de Rendimiento**
   - Implementar paginación real (actualmente solo carga primera página)
   - Virtualización de listas para grandes cantidades de datos
   - Implementar React Query o SWR para cache y sincronización
   - Optimización de imágenes con Next.js Image component

3. **Mejoras de UX**
   - Implementar búsqueda con debounce
   - Agregar filtros adicionales (especie, género, etc.)
   - Agregar animaciones de transición entre páginas
   - Implementar breadcrumbs para navegación

4. **Arquitectura**
   - Implementar Context API o Zustand para estado global si fuera necesario
   - Separar lógica de negocio en hooks personalizados
   - Implementar validación de esquemas con Zod o Yup
   - Agregar error boundaries de React

5. **Accesibilidad**
   - Mejorar ARIA labels
   - Navegación por teclado
   - Contraste de colores mejorado
   - Screen reader friendly

6. **DevOps y Calidad**
   - Configurar ESLint y Prettier
   - Agregar pre-commit hooks con Husky
   - Configurar CI/CD básico
   - Documentación de componentes con Storybook

7. **Internacionalización**
   - Soporte multiidioma (i18n)
   - Formateo de fechas según locale

### 💡 Dificultades Enfrentadas

1. **Comprensión del Código Heredado**
   - **Dificultad**: El código tenía múltiples problemas entrelazados que requerían análisis cuidadoso
   - **Solución**: Análisis sistemático archivo por archivo, identificando problemas antes de refactorizar

2. **Balance entre Mejora y Mantenimiento**
   - **Dificultad**: Decidir qué mejorar sin romper funcionalidad existente
   - **Solución**: Enfoque incremental, verificando que cada cambio mantiene la funcionalidad

3. **TypeScript Strict Mode**
   - **Dificultad**: Habilitar strict mode reveló muchos errores de tipo que requerían corrección
   - **Solución**: Corrección sistemática, empezando por tipos base y luego componentes

4. **Estructura de Carpetas**
   - **Dificultad**: Decidir la mejor organización sin reescribir todo
   - **Solución**: Mantener estructura existente donde era razonable, mejorando solo donde era necesario

### 📊 Resumen de Mejoras Realizadas

- ✅ **TypeScript**: Configuración strict habilitada, 0 errores de compilación
- ✅ **Tipado**: 100% de código tipado, eliminación de `any` innecesarios
- ✅ **Servicios**: API centralizada con manejo de errores robusto
- ✅ **Componentes**: Todos los componentes tipados y reutilizables
- ✅ **Estados**: Manejo consistente de loading, error y empty states
- ✅ **Arquitectura**: Separación clara de responsabilidades
- ✅ **Código**: Mejor legibilidad y mantenibilidad
- ✅ **Navegación**: Página de detalle de personaje implementada
- ✅ **Rendimiento**: Lazy loading de imágenes implementado
- ✅ **Diseño**: Estética moderna y profesional mejorada

### 🎯 Resultado Final

El proyecto ahora:
- ✅ Compila sin errores de TypeScript
- ✅ Tiene tipado completo y correcto
- ✅ Maneja errores de forma adecuada
- ✅ Está organizado de forma mantenible
- ✅ Sigue buenas prácticas de React y Next.js
- ✅ Es fácil de extender y mantener
- ✅ Incluye navegación completa a detalles de personajes
- ✅ Optimizado con lazy loading de imágenes
- ✅ Diseño moderno y atractivo

### 📁 Estructura del Proyecto

```
src/
├── app/
│   ├── character/
│   │   └── [id]/
│   │       └── page.tsx          # Página de detalle de personaje
│   ├── dashboard/
│   │   └── page.tsx              # Dashboard con filtros y estadísticas
│   ├── page.tsx                  # Página principal
│   └── layout.tsx                # Layout principal
├── components/
│   ├── CharacterCard.tsx         # Tarjeta de personaje (con navegación)
│   ├── DashboardHeader.tsx       # Encabezado del dashboard
│   ├── FiltersPanel.tsx          # Panel de filtros
│   ├── LazyImage.tsx             # Componente de lazy loading
│   ├── LoadingState.tsx          # Estado de carga
│   └── StatsCard.tsx             # Tarjeta de estadísticas
├── services/
│   └── api.ts                    # Servicio centralizado de API
├── types/
│   └── api.ts                    # Tipos e interfaces de la API
└── utils/
    └── helpers.ts                # Funciones helper
```

### 🚀 Cómo Ejecutar el Proyecto

1. **Instalar dependencias**:
   ```bash
   npm install
   ```

2. **Ejecutar en modo desarrollo**:
   ```bash
   npm run dev
   ```

3. **Compilar para producción**:
   ```bash
   npm run build
   ```

4. **Iniciar servidor de producción**:
   ```bash
   npm start
   ```

### 🎨 Características Principales

- **Lista de Personajes**: Visualización de todos los personajes con información básica
- **Dashboard**: Vista con estadísticas y filtros avanzados
- **Detalle de Personaje**: Página individual con información completa
- **Búsqueda y Filtros**: Búsqueda por nombre y filtro por estado
- **Lazy Loading**: Carga optimizada de imágenes
- **Responsive Design**: Diseño adaptativo para diferentes dispositivos
- **Manejo de Estados**: Loading, error y estados vacíos bien manejados

---

**Desarrollado como parte del Assessment de Empleabilidad** 🚀