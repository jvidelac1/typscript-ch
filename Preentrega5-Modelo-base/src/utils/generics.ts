// EJEMPLO DE FUNCIÓN GENÉRICA
// Esta función devuelve el primer elemento conservando su tipo.
export function obtenerPrimero<T>(elementos: T[]): T | undefined {
  return elementos[0];
}

// Implementá buscarPorId<T>.
// Debe recibir:
// - elementos: T[]
// - id: number
//
// Debe devolver T | undefined.
//
// Pista:
// Usá una restricción genérica para indicar que T debe tener
// una propiedad id de tipo number.
// Después utilizá el método find().
//
// No uses any.
export function buscarPorId<T extends { id: number }>(
  elementos: T[],
  id: number
): T | undefined {
  //implementar con find().
  return undefined;
}
