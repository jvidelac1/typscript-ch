# Modelo de Preentrega 5 — Arquitectura Modular y Genéricos

## Descripción

Proyecto base de una aplicación frontend para gestionar actividades.
El objetivo es completar la refactorización utilizando TypeScript y Vite.

Este repositorio es una plantilla de trabajo.

## Requisitos

- Node.js instalado.
- npm.

## Instalación

```bash
npm install
```

## Ejecución

```bash
npm run dev
```

## Compilación

```bash
npm run build
```

## Estructura del proyecto

- `models/`: interfaces, tipos derivados y Type Guards.
- `storage/`: operaciones de persistencia en localStorage.
- `services/`: lógica de negocio de las actividades.
- `ui/`: funciones que manipulan el DOM.
- `utils/`: funciones genéricas reutilizables.
- `main.ts`: coordinación de la aplicación.

## Trabajo que debes completar

Buscá los comentarios en el código. Entre otras tareas, deberás:

1. Completar los Utility Types del modelo.
2. Implementar los Type Guards.
3. Implementar la recuperación segura desde localStorage.
4. Completar los Barrel Files.
5. Completar las operaciones del servicio.
6. Implementar la función de presentación.
7. Implementar la búsqueda genérica por identificador.
8. Conectar los módulos desde `main.ts`.
9. Verificar el Path Alias en TypeScript y Vite.
10. Probar la aplicación y documentar su funcionamiento.

## Pruebas que debés realizar

- Crear varias actividades.
- Actualizar la página y comprobar que los datos persisten.
- Probar campos vacíos.
- Comprobar la actualización y eliminación de registros.
- Probar datos inválidos en localStorage desde la consola del navegador.
- Ejecutar `npm run build`.

## Importante

- No utilices `any` para resolver los genéricos.
- No elimines las validaciones con `unknown` y Type Guards.
- Las funciones de UI no deben acceder directamente a localStorage.
- No concentres toda la lógica en `main.ts`.
- No es necesario integrar Firebase ni consumir APIs externas.

## Entrega

Actualizá el repositorio indicado por la docente y completá este README
con una descripción de tu solución y las instrucciones necesarias para
probarla.
