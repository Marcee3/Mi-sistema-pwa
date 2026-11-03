import { Text, View, StyleSheet, Pressable } from "react-native";
import { router } from "expo-router";

export default function Index() {
  return (
    <View style={styles.container}>
      {/* Encabezado */}
      <View style={styles.header}>
        <Text style={styles.appName}>Mi Aplicación PWA</Text>
      </View>

      {/* Contenido principal */}
      <View style={styles.content}>
        <Text style={styles.title}>
          BIENVENIDO
        </Text>

        <Text style={styles.subtitle}>
          Proyecto para la materia Aplicaciones Web Progresivas
        </Text>

        {/* Botones */}
        <Pressable style={styles.primaryButton} onPress={()=> router.push('/login')}>
          <Text style={styles.primaryButtonText}>
            Iniciar sesión
          </Text>
        </Pressable>

        <Pressable style={styles.secondaryButton} onPress={()=> router.push('/registro')}>
          <Text style={styles.secondaryButtonText}>
            Crear una cuenta
          </Text>
        </Pressable>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F8FC",
    paddingHorizontal: 25,
    paddingTop: 55,
    paddingBottom: 20,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
  },

  appName: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#292747",
  },

  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  subtitle: {
    color: "#6256D9",
    fontSize: 13,
    fontWeight: "bold",
    marginBottom: 15,
  },

  title: {
    color: "#292747",
    fontSize: 32,
    fontWeight: "bold",
    textAlign: "center",
    lineHeight: 40,
    marginBottom: 18,
  },

  primaryButton: {
    width: "100%",
    backgroundColor: "#6256D9",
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
    borderColor: "#6256D9",
    alignItems: "center",
  },

  secondaryButtonText: {
    color: "#6256D9",
    fontSize: 16,
    fontWeight: "bold",
  },
});
