// MODELO PRINCIPAL
// Representa una actividad completa tal como la administra la aplicación.
export interface Actividad {
  id: number;
  titulo: string;
  descripcion: string;
  completada: boolean;
}

// Creá un tipo NuevaActividad usando Omit.
// Debe representar una actividad nueva que todavía no tiene id.
// Pista: Omit<Actividad, "propiedadAExcluir">
export type NuevaActividad = TODO;

// Creá un tipo ActualizarActividad usando Partial.
// No se debe permitir modificar el id desde esta variante.
// Pista: podés combinar Partial y Omit.
export type ActualizarActividad = TODO;

// Creá un tipo ResumenActividad usando Pick.
// Debe conservar solamente id, titulo y completada.
export type ResumenActividad = TODO;

// Implementá el Type Guard esActividad.
// Debe recibir unknown y devolver dato is Actividad.
// Comprobá que dato sea un objeto no nulo y que:
// - id sea number
// - titulo sea string
// - descripcion sea string
// - completada sea boolean
export function esActividad(dato: unknown): dato is Actividad {
  // implementar validación segura.
  return false;
}

// Implementá esListaDeActividades.
// Debe verificar que el dato sea un array y que todos sus elementos
// cumplan con esActividad. Pista: Array.isArray() y every().
export function esListaDeActividades(dato: unknown): dato is Actividad[] {
  // implementar validación del array.
  return false;
}
