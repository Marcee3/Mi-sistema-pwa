import { Text, View, StyleSheet, TextInput, Pressable } from "react-native";
import { router } from "expo-router";
import { useState } from "react";
import { iniciarSesion } from "../utils/usuarios";
import Alerta from "../components/Alerta";
import { pedirPermisoNotificaciones, mostrarNotificacion } from "../utils/notificaciones";

export default function Login() {
  // Estados de los campos
  const [correo, setCorreo] = useState("");
  const [contrasena, setContrasena] = useState("");

  // Estados de la alerta personalizada
  const [alertaVisible, setAlertaVisible] = useState(false);
  const [tituloAlerta, setTituloAlerta] = useState("");
  const [mensajeAlerta, setMensajeAlerta] = useState("");
  const [tipoAlerta, setTipoAlerta] = useState<
    "exito" | "error" | "info" | "advertencia"
  >("info");

  // Indica si debemos ir al Dashboard al cerrar la alerta
  const [redirigirDashboard, setRedirigirDashboard] = useState(false);

  // Función para mostrar una alerta
  const mostrarAlerta = (
    titulo: string,
    mensaje: string,
    tipo: "exito" | "error" | "info" | "advertencia",
    redirigir = false
  ) => {
    setTituloAlerta(titulo);
    setMensajeAlerta(mensaje);
    setTipoAlerta(tipo);
    setRedirigirDashboard(redirigir);
    setAlertaVisible(true);
  };

  // Cerrar alerta
  const cerrarAlerta = () => {
    setAlertaVisible(false);

    // Redirigir al Dashboard si el inicio de sesión fue correcto
    if (redirigirDashboard) {
      setRedirigirDashboard(false);
      router.replace("/dashboard");
    }
  };

  // Iniciar sesión
  const handleLogin = async () => {
    try {
      // Validar campos vacíos
      if (!correo.trim() || !contrasena) {
        mostrarAlerta(
          "Campos incompletos",
          "Ingresa tu correo y contraseña.",
          "advertencia"
        );
        return;
      }

      // Validar los datos del usuario
      const usuario = await iniciarSesion(correo, contrasena);

      // Solicitar permiso para mostrar notificaciones
      const permiso = await pedirPermisoNotificaciones();

      if (permiso) {
        await mostrarNotificacion(
          "Mi Aplicación PWA",
          `¡Bienvenido, ${usuario.nombre}! Has iniciado sesión correctamente.`
        );
      }

      // Mostrar alerta centrada
      mostrarAlerta(
        "¡Inicio de sesión exitoso!",
        `¡Bienvenido, ${usuario.nombre}!`,
        "exito",
        true
      );
      // Mostrar alerta de éxito
      mostrarAlerta(
        "¡Inicio de sesión exitoso!",
        `¡Bienvenido, ${usuario.nombre}!`,
        "exito",
        true
      );

    } catch (error) {
      mostrarAlerta(
        "Error al iniciar sesión",
        error instanceof Error
          ? error.message
          : "Ocurrió un error al iniciar sesión.",
        "error"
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

      {/* Alerta personalizada */}
      <Alerta
        visible={alertaVisible}
        titulo={tituloAlerta}
        mensaje={mensajeAlerta}
        tipo={tipoAlerta}
        onCerrar={cerrarAlerta}
      />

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
