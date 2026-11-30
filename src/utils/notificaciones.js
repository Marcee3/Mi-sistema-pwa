import * as Notifications from "expo-notifications";

// Configurar cómo se muestran las notificaciones
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

// Solicitar permiso para mostrar notificaciones
export async function pedirPermisoNotificaciones() {
  // Crear un canal de notificaciones para Android
  await Notifications.setNotificationChannelAsync("default", {
    name: "Notificaciones generales",
    importance: Notifications.AndroidImportance.HIGH,
  });

  // Comprobar los permisos actuales
  const permisos = await Notifications.getPermissionsAsync();

  let estado = permisos.status;

  // Solicitar permiso si todavía no está concedido
  if (estado !== "granted") {
    const resultado = await Notifications.requestPermissionsAsync();
    estado = resultado.status;
  }

  return estado === "granted";
}

// Mostrar una notificación local
export async function mostrarNotificacion(titulo, mensaje) {
  // Comprobar si tenemos permiso
  const permisos = await Notifications.getPermissionsAsync();

  if (permisos.status !== "granted") {
    return false;
  }

  // Programar una notificación inmediata
  await Notifications.scheduleNotificationAsync({
    content: {
      title: titulo,
      body: mensaje,
      sound: "default",
    },
    trigger: null,
  });

  return true;
}
