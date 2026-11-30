import { useCallback, useState } from "react";
import { Text, View, StyleSheet, Pressable, ScrollView,} from "react-native";

import { router, useFocusEffect } from "expo-router";
import { cerrarSesion, obtenerUsuarioActual,} from "../utils/usuarios";

export default function Index() {
  const [usuario, setUsuario] = useState<any>(null);

  // Consultar los datos del usuario actual
  useFocusEffect(
    useCallback(() => {
      const cargarUsuario = async () => {
        try {
          const datos = await obtenerUsuarioActual();
          setUsuario(datos);
        } catch (error) {
          console.log("Error al obtener usuario:", error);
        }
      };

      cargarUsuario();
    }, [])
  );

  // Cerrar sesión
  const handleCerrarSesion = async () => {
    try {
      await cerrarSesion();
      router.replace("/login");
    } catch (error) {
      console.log("Error al cerrar sesión:", error);
    }
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contenido}
      showsVerticalScrollIndicator={false}
    >
      {/* Encabezado */}
      <View style={styles.header}>
        <Text style={styles.appName}>
          Mi Aplicación PWA
        </Text>

      </View>

      {/* Tarjeta de bienvenida */}
      <View style={styles.welcomeCard}>
        <Text style={styles.welcomeLabel}>
          BIENVENIDO/A
        </Text>

        <Text style={styles.welcomeTitle}>
          ¡Hola, {usuario?.nombre || "Usuario"}!
        </Text>

        <Text style={styles.welcomeMessage}>
          Este es un proyecto para la UTA
          Aqui podras ver los usuarios registrados y ademas poder crear una lista para tus tareas pendientes :D
        </Text>
      </View>

      {/* Menú principal */}
      <View style={styles.menu}>
        <Text style={styles.menuTitle}>
          Menú principal
        </Text>

        {/* Mis tareas */}
        <Pressable
          style={styles.taskButton}
          onPress={() => router.push("/tareas")}
        >
          <View style={styles.buttonHeader}>
            <Text style={styles.buttonIcon}>✓</Text>
            <Text style={styles.taskTitle}>
              Mis tareas
            </Text>
          </View>

          <Text style={styles.taskDescription}>
            Organiza y administra tus actividades.
          </Text>

          <Text style={styles.taskLink}>
            Abrir tareas →
          </Text>
        </Pressable>

        {/* Usuarios registrados */}
        <Pressable
          style={styles.usersButton}
          onPress={() => router.push("/lista")}
        >
          <View style={styles.buttonHeader}>
            <Text style={styles.usersIcon}>♙</Text>
            <Text style={styles.usersTitle}>
              Usuarios registrados
            </Text>
          </View>

          <Text style={styles.usersDescription}>
            Consulta los usuarios de la aplicación.
          </Text>

          <Text style={styles.usersLink}>
            Ver usuarios →
          </Text>
        </Pressable>

        {/* Cerrar sesión */}
        <Pressable
          style={styles.logoutButton}
          onPress={handleCerrarSesion}
        >
          <Text style={styles.logoutButtonText}>
            Cerrar sesión
          </Text>
        </Pressable>
      </View>

      {/* Pie de página */}
      <Text style={styles.footer}>
        Mi Aplicación PWA · 2026
        Marcela Guadalupe De la Rosa Palomar - 230113
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3EDE3",
  },

  contenido: {
    flexGrow: 1,
    paddingHorizontal: 25,
    paddingTop: 55,
    paddingBottom: 25,
  },

  // Encabezado
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 30,
  },

  appName: {
    fontSize: 21,
    fontWeight: "bold",
    color: "#594638",
  },

  iconoHeader: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: "#E6DCCB",
    justifyContent: "center",
    alignItems: "center",
  },

  iconoTexto: {
    fontSize: 25,
    color: "#594638",
  },

  // Bienvenida
  welcomeCard: {
    backgroundColor: "#FFFCF7",
    padding: 25,
    borderRadius: 20,
    marginBottom: 30,
    borderWidth: 1,
    borderColor: "#E9DFD1",
  },

  welcomeLabel: {
    color: "#8B7866",
    fontSize: 12,
    fontWeight: "bold",
    letterSpacing: 2,
    marginBottom: 12,
  },

  welcomeTitle: {
    color: "#594638",
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 10,
  },

  welcomeMessage: {
    color: "#817467",
    fontSize: 15,
    lineHeight: 23,
  },

  // Menú
  menu: {
    width: "100%",
  },

  menuTitle: {
    color: "#594638",
    fontSize: 21,
    fontWeight: "bold",
    marginBottom: 17,
  },

  buttonHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },

  // Botón de tareas
  taskButton: {
    backgroundColor: "#58768C",
    padding: 20,
    borderRadius: 17,
    marginBottom: 15,
  },

  buttonIcon: {
    color: "#FFFFFF",
    fontSize: 25,
    fontWeight: "bold",
    marginRight: 12,
  },

  taskTitle: {
    color: "#FFFFFF",
    fontSize: 19,
    fontWeight: "bold",
  },

  taskDescription: {
    color: "#E8F0F5",
    fontSize: 14,
    marginBottom: 15,
  },

  taskLink: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "bold",
  },

  // Botón de usuarios
  usersButton: {
    backgroundColor: "#E6DCCB",
    padding: 20,
    borderRadius: 17,
    marginBottom: 15,
  },

  usersIcon: {
    color: "#594638",
    fontSize: 25,
    marginRight: 12,
  },

  usersTitle: {
    color: "#594638",
    fontSize: 18,
    fontWeight: "bold",
  },

  usersDescription: {
    color: "#725F50",
    fontSize: 14,
    marginBottom: 15,
  },

  usersLink: {
    color: "#594638",
    fontSize: 14,
    fontWeight: "bold",
  },

  // Cerrar sesión
  logoutButton: {
    backgroundColor: "#594638",
    padding: 16,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 10,
  },

  logoutButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "bold",
  },

  // Pie de página
  footer: {
    color: "#9A8979",
    fontSize: 12,
    textAlign: "center",
    marginTop: 30,
  },
});
