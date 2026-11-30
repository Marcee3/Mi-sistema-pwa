import AsyncStorage from "@react-native-async-storage/async-storage";
import { obtenerUsuarioActual } from "./usuarios";

// Clave para guardar las tareas
const CLAVE_TAREAS = "tareas";

// CONSULTAR TAREAS DEL USUARIO ACTUAL
export async function obtenerTareas() {
  const usuario = await obtenerUsuarioActual();

  if (!usuario) {
    throw new Error("No hay un usuario que haya iniciado sesión.");
  }

  const datos = await AsyncStorage.getItem(CLAVE_TAREAS);

  const tareas = datos ? JSON.parse(datos) : [];

  // Mostrar solamente las tareas del usuario actual
  return tareas.filter(
    (tarea) => tarea.idUsuario === usuario.id
  );
}

// AGREGAR UNA TAREA
export async function agregarTarea(titulo) {
  const usuario = await obtenerUsuarioActual();

  if (!usuario) {
    throw new Error("No hay un usuario que haya iniciado sesión.");
  }

  const tareas = JSON.parse(
    await AsyncStorage.getItem(CLAVE_TAREAS) || "[]"
  );

  const nuevaTarea = {
    id: Date.now().toString(),
    idUsuario: usuario.id,
    titulo: titulo.trim(),
    completada: false,
  };

  tareas.push(nuevaTarea);

  await AsyncStorage.setItem(
    CLAVE_TAREAS,
    JSON.stringify(tareas)
  );

  return nuevaTarea;
}

// EDITAR UNA TAREA
export async function editarTarea(id, nuevoTitulo, completada) {
  const usuario = await obtenerUsuarioActual();

  if (!usuario) {
    throw new Error("No hay un usuario que haya iniciado sesión.");
  }

  const tareas = JSON.parse(
    await AsyncStorage.getItem(CLAVE_TAREAS) || "[]"
  );

  const indice = tareas.findIndex(
    (tarea) =>
      tarea.id === id &&
      tarea.idUsuario === usuario.id
  );

  if (indice === -1) {
    throw new Error("No se encontró la tarea.");
  }

  tareas[indice].titulo = nuevoTitulo.trim();
  tareas[indice].completada = completada;

  await AsyncStorage.setItem(
    CLAVE_TAREAS,
    JSON.stringify(tareas)
  );
}

// ELIMINAR UNA TAREA
export async function eliminarTarea(id) {
  const usuario = await obtenerUsuarioActual();

  if (!usuario) {
    throw new Error("No hay un usuario que haya iniciado sesión.");
  }

  const datos = await AsyncStorage.getItem(CLAVE_TAREAS);

  const tareas = datos ? JSON.parse(datos) : [];

  // Conservar las tareas de otros usuarios
  // y las tareas que no coincidan con el ID indicado
  const tareasActualizadas = tareas.filter(
    (tarea) =>
      tarea.idUsuario !== usuario.id ||
      tarea.id !== id
  );

  await AsyncStorage.setItem(
    CLAVE_TAREAS,
    JSON.stringify(tareasActualizadas)
  );
}
