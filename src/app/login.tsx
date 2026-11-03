import { Text, View, StyleSheet, TextInput, Pressable } from "react-native";
import { router } from "expo-router";
import { useState } from "react";
import { iniciarSesion } from "../utils/usuarios";

export default function Login() {
  // Estados de los campos
  const [correo, setCorreo] = useState("");
  const [contrasena, setContrasena] = useState("");

  // Estado para mostrar mensajes
  const [mensaje, setMensaje] = useState("");

  // Iniciar sesión
  const handleLogin = async () => {
  try {
    if (!correo.trim() || !contrasena) {
      setMensaje("Ingresa tu correo y contraseña.");
      return;
    }

    // Validar los datos
    const usuario = await iniciarSesion(correo, contrasena);

    // Mostrar mensaje de éxito
    setMensaje(`¡Sesión iniciada correctamente! Bienvenido, ${usuario.nombre}.`);

    // Esperar un momento antes de ir al Dashboard
    setTimeout(() => {
      router.replace("/dashboard");
    }, 2000);

  } catch (error) {
    setMensaje(
      error instanceof Error
        ? error.message
        : "Ocurrió un error al iniciar sesión."
    );
  }
};

  return (
    <View style={styles.container}>

      {/* Encabezado */}
      <View style={styles.header}>
        <Text style={styles.appName}>Mi Aplicación PWA</Text>
      </View>

      {/* Formulario */}
      <View style={styles.content}>

        <Text style={styles.title}>¡Bienvenido de nuevo!</Text>

        <Text style={styles.subtitle}>
          Ingresa tus datos para continuar.
        </Text>

        {/* Correo electrónico */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Correo electrónico</Text>

          <TextInput
            style={styles.input}
            placeholder="ejemplo@correo.com"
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
            placeholder="Ingresa tu contraseña"
            secureTextEntry
            value={contrasena}
            onChangeText={setContrasena}
          />
        </View>

        {/* Botón de inicio de sesión */}
        <Pressable
          style={styles.primaryButton}
          onPress={handleLogin}
        >
          <Text style={styles.primaryButtonText}>
            Iniciar sesión
          </Text>
        </Pressable>

        {/* Mensaje de validación */}
        {mensaje !== "" && (
          <Text style={styles.mensaje}>
            {mensaje}
          </Text>
        )}

        {/* Registro */}
        <View style={styles.registerContainer}>
          <Text style={styles.registerText}>
            ¿No tienes una cuenta?
          </Text>

          <Pressable onPress={() => router.push("/registro")}>
            <Text style={styles.registerLink}> Regístrate</Text>
          </Pressable>
        </View>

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
  },

  header: {
    alignItems: "center",
    paddingVertical: 15,
  },

  appName: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#292747",
  },

  content: {
    flex: 1,
    justifyContent: "center",
  },

  title: {
    color: "#292747",
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 12,
  },

  subtitle: {
    color: "#77768A",
    fontSize: 15,
    textAlign: "center",
    marginBottom: 35,
  },

  inputContainer: {
    marginBottom: 20,
  },

  label: {
    color: "#292747",
    fontSize: 14,
    fontWeight: "bold",
    marginBottom: 9,
  },

  input: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E0DFEB",
    borderRadius: 12,
    padding: 15,
    fontSize: 15,
  },

  primaryButton: {
    backgroundColor: "#6256D9",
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
  backgroundColor: "#E8E5FF",
  color: "#6256D9",
  fontSize: 14,
  fontWeight: "bold",
  textAlign: "center",
  padding: 15,
  borderRadius: 12,
  marginTop: 18,
},

  registerContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 25,
  },

  registerText: {
    color: "#77768A",
    fontSize: 14,
  },

  registerLink: {
    color: "#6256D9",
    fontSize: 14,
    fontWeight: "bold",
  },
});
