// Este módulo es el único que debe conocer directamente localStorage.

// FUNCIÓN DE GUARDADO: esta parte está resuelta como referencia.
export function guardarDatos<T>(clave: string, datos: T): void {
  localStorage.setItem(clave, JSON.stringify(datos));
}

// Implementá recuperarDatos<T>.
// Parámetros:
// - clave: string
// - validar: función que recibe unknown y actúa como Type Guard de T
//
// Debe devolver T | null.
//
// Pasos sugeridos:
// 1. Usar try/catch.
// 2. Obtener el contenido con localStorage.getItem(clave).
// 3. Si es null, devolver null.
// 4. Convertir JSON.parse(contenido) a unknown.
// 5. Ejecutar el validador recibido.
// 6. Si no valida, devolver null.
// 7. Si valida, devolver los datos.
//
// No uses any. Recordá que JSON.parse puede lanzar un error.
export function recuperarDatos<T>(
  clave: string,
  validar: (dato: unknown) => dato is T
): T | null {
  // TODO: implementar.
  return null;
}

//(opcional): Implementá eliminarDatos(clave: string): void.
