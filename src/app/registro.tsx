import { Text, View, StyleSheet, TextInput, Pressable, ScrollView} from "react-native";
import { router } from "expo-router";
import { useState } from "react";
import { registrarUsuario } from "../utils/usuarios";

export default function Registro() {
  // Estados de los campos
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [contrasena, setContrasena] = useState("");
  const [confirmarContrasena, setConfirmarContrasena] = useState("");

  // Estado para mostrar mensajes
  const [mensaje, setMensaje] = useState("");

  // Registrar usuario
  const handleRegistro = async () => {
    try {
      // Validar campos vacíos
      if (
        !nombre.trim() ||
        !correo.trim() ||
        !contrasena ||
        !confirmarContrasena
      ) {
        setMensaje("Completa todos los campos.");
        return;
      }

      // Validar que las contraseñas coincidan
      if (contrasena !== confirmarContrasena) {
        setMensaje("Las contraseñas no coinciden.");
        return;
      }

      // Guardar usuario
      await registrarUsuario(nombre, correo, contrasena);

      setMensaje("¡Registro exitoso!");

      // Limpiar campos
      setNombre("");
      setCorreo("");
      setContrasena("");
      setConfirmarContrasena("");

    } catch (error) {
      setMensaje(
        error instanceof Error
          ? error.message
          : "Ocurrió un error al registrarte."
      );
    }
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
      keyboardShouldPersistTaps="handled"
    >
      {/* Encabezado */}
      <View style={styles.header}>
        <Text style={styles.appName}>Mi Aplicación PWA</Text>
      </View>

      {/* Botón para regresar al inicio */}
      <Pressable
        style={styles.backButton}
        onPress={() => router.replace("/")}
      >
        <Text style={styles.backButtonText}>← Volver al inicio</Text>
      </Pressable>

      {/* Formulario */}
      <View style={styles.content}>
        <View style={styles.card}>
          <Text style={styles.title}>Crear una cuenta</Text>

          <Text style={styles.subtitle}>
            Completa los siguientes datos para registrarte.
          </Text>

          {/* Nombre completo */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Nombre completo</Text>

            <TextInput
              style={styles.input}
              placeholder="Ingresa tu nombre"
              placeholderTextColor="#A99B8B"
              value={nombre}
              onChangeText={setNombre}
            />
          </View>

          {/* Correo electrónico */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Correo electrónico</Text>

            <TextInput
              style={styles.input}
              placeholder="ejemplo@correo.com"
              placeholderTextColor="#A99B8B"
              keyboardType="email-address"
              autoCapitalize="none"
              value={correo}
              onChangeText={setCorreo}
            />
          </View>

          {/* Contraseña */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Contraseña</Text>

            <TextInput
              style={styles.input}
              placeholder="Crea una contraseña"
              placeholderTextColor="#A99B8B"
              secureTextEntry
              value={contrasena}
              onChangeText={setContrasena}
            />
          </View>

          {/* Confirmar contraseña */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Confirmar contraseña</Text>

            <TextInput
              style={styles.input}
              placeholder="Repite tu contraseña"
              placeholderTextColor="#A99B8B"
              secureTextEntry
              value={confirmarContrasena}
              onChangeText={setConfirmarContrasena}
            />
          </View>

          {/* Botón de registro */}
          <Pressable
            style={styles.primaryButton}
            onPress={handleRegistro}
          >
            <Text style={styles.primaryButtonText}>
              Crear cuenta
            </Text>
          </Pressable>

          {/* Mensaje de registro */}
          {mensaje !== "" && (
            <Text
              style={[
                styles.mensaje,
                mensaje === "¡Registro exitoso!"
                  ? styles.mensajeExito
                  : styles.mensajeError,
              ]}
            >
              {mensaje}
            </Text>
          )}

          {/* Enlace al Login */}
          <View style={styles.loginContainer}>
            <Text style={styles.loginText}>
              ¿Ya tienes una cuenta?
            </Text>

            <Pressable onPress={() => router.push("/login")}>
              <Text style={styles.loginLink}> Inicia sesión</Text>
            </Pressable>
          </View>
        </View>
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

  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 25,
    paddingTop: 35,
    paddingBottom: 25,
  },

  header: {
    alignItems: "center",
    paddingVertical: 15,
  },

  appName: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#594638",
  },

  backButton: {
    alignSelf: "flex-start",
    paddingVertical: 10,
    paddingHorizontal: 5,
    marginBottom: 10,
  },

  backButtonText: {
    color: "#58768C",
    fontSize: 14,
    fontWeight: "bold",
  },

  content: {
    flex: 1,
    justifyContent: "center",
  },

  card: {
    backgroundColor: "#FFFCF7",
    padding: 23,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#E6DCCB",
  },

  title: {
    color: "#594638",
    fontSize: 27,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 10,
  },

  subtitle: {
    color: "#817467",
    fontSize: 14,
    textAlign: "center",
    marginBottom: 25,
  },

  inputContainer: {
    marginBottom: 17,
  },

  label: {
    color: "#594638",
    fontSize: 14,
    fontWeight: "bold",
    marginBottom: 9,
  },

  input: {
    backgroundColor: "#F8F4ED",
    borderWidth: 1,
    borderColor: "#E6DCCB",
    borderRadius: 12,
    padding: 15,
    fontSize: 15,
    color: "#594638",
  },

  primaryButton: {
    backgroundColor: "#58768C",
    padding: 17,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 10,
  },

  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },

  mensaje: {
    fontSize: 14,
    textAlign: "center",
    marginTop: 15,
    fontWeight: "bold",
  },

  mensajeExito: {
    color: "#47785D",
  },

  mensajeError: {
    color: "#B65D50",
  },

  loginContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    marginTop: 25,
  },

  loginText: {
    color: "#817467",
    fontSize: 14,
  },

  loginLink: {
    color: "#58768C",
    fontSize: 14,
    fontWeight: "bold",
  },

  footer: {
    color: "#9A8979",
    fontSize: 12,
    textAlign: "center",
    marginTop: 25,
  },
});
