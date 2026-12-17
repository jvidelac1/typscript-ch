import type {
  Actividad,
  NuevaActividad,
  ActualizarActividad
} from "@/models";

import {
  esListaDeActividades
} from "@/models";

import {
  guardarDatos,
  recuperarDatos
} from "@/storage";

const CLAVE_ACTIVIDADES = "app-actividades";

// Esta función recupera las actividades.
// Completá el uso del validador y el valor alternativo cuando no haya datos.
export function obtenerActividades(): Actividad[] {
  // Recuperá los datos con recuperarDatos().
  // Si el resultado es null, devolvé un array vacío.
  return [];
}

// Esta función está parcialmente resuelta.
// Revisá cómo se combinan el modelo y el Utility Type NuevaActividad.
export function crearActividad(datos: NuevaActividad): Actividad[] {
  const actividades = obtenerActividades();

  const nuevaActividad: Actividad = {
    ...datos,
    id: Date.now()
  };

  const actualizadas = [...actividades, nuevaActividad];

  guardarDatos(CLAVE_ACTIVIDADES, actualizadas);

  return actualizadas;
}

// Implementá actualizarActividad.
// Recibí un id y cambios de tipo ActualizarActividad.
// Buscá la actividad correspondiente y devolvé un nuevo array.
// Guardá el resultado utilizando guardarDatos().
// No permitas que los cambios modifiquen el id.
export function actualizarActividad(
  id: number,
  cambios: ActualizarActividad
): Actividad[] {
  // implementar.
  return obtenerActividades();
}

// Implementá eliminarActividad.
// Recibí un id, filtrá el array para excluir esa actividad,
// guardá el resultado y devolvé el array actualizado.
export function eliminarActividad(id: number): Actividad[] {
  // implementar.
  return obtenerActividades();
}
