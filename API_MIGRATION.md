# Migración a cms-web-apis

## Cambios Realizados

### 1. Instalación de Dependencias
Se instalaron las siguientes dependencias de Kendo UI:
- `@progress/kendo-react-buttons`
- `@progress/kendo-react-excel-export`
- `@progress/kendo-react-grid`
- `@progress/kendo-svg-icons`
- `@progress/kendo-theme-default`
- `cms-web-apis`

### 2. Configuración de la API
Se creó el archivo `app/api/cms-api.ts` que contiene:
- Cliente configurado para `cms-web-apis`
- Funciones para CRUD de atributos
- Funciones para CRUD de reglas de validación
- Manejo de errores

### 3. Archivos Actualizados

#### `definir-atributos.tsx`
- ✅ Importación cambiada de `~/api/atributos` a `~/api/cms-api`
- ✅ Función `atributos()` cambiada por `getAtributos()`
- ✅ Agregado `SpanishGridProvider`

#### `reglas-validacion.tsx`
- ✅ Importación cambiada de `~/api/regla-validacion-atributo` a `~/api/cms-api`
- ✅ Función `reglaValidacionAtributo()` cambiada por `getReglasValidacion()`
- ✅ Agregado `SpanishGridProvider`

### 4. Componentes Creados
- `app/components/spanish-grid-provider.tsx` - Proveedor para localización en español
- `app/config/api-config.ts` - Configuración de la API

## Configuración Necesaria

### 1. URL de la API
Edita el archivo `app/config/api-config.ts` y cambia la URL base:
```typescript
export const API_CONFIG = {
  baseUrl: 'http://tu-servidor-api:puerto', // Cambia esta URL
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
};
```

### 2. Variables de Entorno (Opcional)
Puedes crear un archivo `.env` en la raíz del proyecto:
```
CMS_API_BASE_URL=http://tu-servidor-api:puerto
```

## Funciones Disponibles

### Para Atributos:
- `getAtributos()` - Obtener todos los atributos
- `crearAtributo(atributo)` - Crear nuevo atributo
- `actualizarAtributo(id, atributo)` - Actualizar atributo existente
- `eliminarAtributo(id)` - Eliminar atributo

### Para Reglas de Validación:
- `getReglasValidacion()` - Obtener todas las reglas
- `crearReglaValidacion(regla)` - Crear nueva regla
- `actualizarReglaValidacion(id, regla)` - Actualizar regla existente
- `eliminarReglaValidacion(id)` - Eliminar regla

## Próximos Pasos

1. **Configurar la URL de la API** en `app/config/api-config.ts`
2. **Verificar que el servidor de la API esté funcionando**
3. **Probar las funcionalidades** en el navegador
4. **Implementar las rutas de edición y eliminación** si es necesario

## Notas Importantes

- La biblioteca `cms-web-apis` debe estar configurada correctamente en el servidor
- Los endpoints deben coincidir con los definidos en `cms-api.ts`
- Se mantiene la compatibilidad con la estructura de datos existente
