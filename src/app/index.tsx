import { Text, View, StyleSheet, Pressable } from "react-native";
import { router } from "expo-router";

export default function Index() {
  return (
    <View style={styles.container}>

      {/* Encabezado */}
      <View style={styles.header}>
        <Text style={styles.appName}>
          Mi Aplicación PWA
        </Text>

      </View>

      {/* Contenido principal */}
      <View style={styles.content}>

        {/* Tarjeta de bienvenida */}
        <View style={styles.welcomeCard}>
          <Text style={styles.welcomeLabel}>
            BIENVENIDO/A
          </Text>

          <Text style={styles.title}>
            ¡Organiza tu día!
          </Text>

          <Text style={styles.description}>
            Una aplicación para administrar tus tareas
            y mantener tus actividades organizadas.
          </Text>

          {/* Información del proyecto */}
          <View style={styles.infoCard}>
            <Text style={styles.infoTitle}>
              Aplicaciones Web Progresivas
            </Text>

            <Text style={styles.infoSubtitle}>
              Proyecto para la UTA
            </Text>
          </View>
        </View>

        {/* Botones */}
        <View style={styles.buttons}>

          <Pressable
            style={styles.primaryButton}
            onPress={() => router.push("/login")}
          >
            <Text style={styles.primaryButtonText}>
              Iniciar sesión
            </Text>
          </Pressable>

          <Pressable
            style={styles.secondaryButton}
            onPress={() => router.push("/registro")}
          >
            <Text style={styles.secondaryButtonText}>
              Crear una cuenta
            </Text>
          </Pressable>

        </View>
      </View>

      {/* Pie de página */}
      <Text style={styles.footer}>
        Mi Aplicación PWA · 2026
        Marcela Guadalupe De la Rosa Palomar - 230113
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3EDE3",
    paddingHorizontal: 25,
    paddingTop: 55,
    paddingBottom: 25,
  },

  // Encabezado
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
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

  // Contenido
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  // Tarjeta de bienvenida
  welcomeCard: {
    width: "100%",
    backgroundColor: "#FFFCF7",
    padding: 25,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#E9DFD1",
    marginBottom: 25,
  },

  welcomeLabel: {
    color: "#8B7866",
    fontSize: 12,
    fontWeight: "bold",
    letterSpacing: 2,
    marginBottom: 12,
  },

  title: {
    color: "#594638",
    fontSize: 30,
    fontWeight: "bold",
    marginBottom: 12,
  },

  description: {
    color: "#817467",
    fontSize: 15,
    lineHeight: 23,
    marginBottom: 22,
  },

  // Información del proyecto
  infoCard: {
    backgroundColor: "#E6DCCB",
    padding: 15,
    borderRadius: 13,
  },

  infoTitle: {
    color: "#594638",
    fontSize: 14,
    fontWeight: "bold",
    marginBottom: 5,
  },

  infoSubtitle: {
    color: "#725F50",
    fontSize: 13,
  },

  // Botones
  buttons: {
    width: "100%",
  },

  primaryButton: {
    width: "100%",
    backgroundColor: "#58768C",
    padding: 17,
    borderRadius: 14,
    alignItems: "center",
    marginBottom: 13,
  },

  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },

  secondaryButton: {
    width: "100%",
    padding: 16,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: "#8B7866",
    alignItems: "center",
    backgroundColor: "#F3EDE3",
  },

  secondaryButtonText: {
    color: "#594638",
    fontSize: 16,
    fontWeight: "bold",
  },

  // Pie de página
  footer: {
    color: "#9A8979",
    fontSize: 12,
    textAlign: "center",
    marginTop: 20,
  },
});
