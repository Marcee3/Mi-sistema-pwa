
// Comprobar si el navegador soporta notificaciones
const soportado = () =>
  typeof window !== "undefined" && "Notification" in window;

// Consultar el permiso actual
export async function estadoPermisoNotificaciones() {
  if (!soportado()) return "no-soportado";

  return Notification.permission;
}

// Solicitar permiso para mostrar notificaciones
export async function pedirPermisoNotificaciones() {
  if (!soportado()) return false;

  // Solicitar autorización al usuario
  const permiso = await Notification.requestPermission();

  return permiso === "granted";
}

// Mostrar una notificación web
export async function mostrarNotificacion(titulo, mensaje) {
  // Comprobar compatibilidad
  if (!soportado()) return false;

  // Comprobar si tenemos permiso
  if (Notification.permission !== "granted") {
    return false;
  }

  // Mostrar notificación del navegador permite mostrar una notificación del navegador cuando la aplicación está abierta y el navegador admite esta API.
  // No necesita un service-worker
  new Notification(titulo, {
    body: mensaje,
  });

  return true;
}
