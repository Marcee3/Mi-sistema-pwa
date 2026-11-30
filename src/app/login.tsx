import { Text, View, StyleSheet, TextInput, Pressable } from "react-native";
import { router } from "expo-router";
import { useState } from "react";

import Alerta from "../components/Alerta";

import {iniciarSesion, guardarUsuarioActual } from "../utils/usuarios";
import { pedirPermisoNotificaciones, mostrarNotificacion} from "../utils/notificaciones";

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

      // Guardar quién inició sesión
      await guardarUsuarioActual(usuario);

      // Solicitar permiso para mostrar notificaciones
      const permiso = await pedirPermisoNotificaciones();

      if (permiso) {
        await mostrarNotificacion(
          "Mi Aplicación PWA",
          `¡Bienvenido, ${usuario.nombre}! Has iniciado sesión correctamente.`
        );
      }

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
        <Text style={styles.appName}>
          Mi Aplicación PWA
        </Text>
      </View>

      {/* Botón para regresar al inicio */}
      <Pressable
        style={styles.backButton}
        onPress={() => router.replace("/")}
      >
        <Text style={styles.backButtonText}>
          ← Volver al inicio
        </Text>
      </Pressable>

      {/* Formulario */}
      <View style={styles.content}>

        <View style={styles.welcomeCard}>
          <Text style={styles.welcomeLabel}>
            INICIO DE SESIÓN
          </Text>

          <Text style={styles.title}>
            ¡Bienvenido de nuevo!
          </Text>

          <Text style={styles.subtitle}>
            Ingresa tus datos para continuar.
          </Text>

          {/* Correo electrónico */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>
              Correo electrónico
            </Text>

            <TextInput
              style={styles.input}
              placeholder="ejemplo@correo.com"
              placeholderTextColor="#A89B8C"
              keyboardType="email-address"
              autoCapitalize="none"
              value={correo}
              onChangeText={setCorreo}
            />
          </View>

          {/* Contraseña */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>
              Contraseña
            </Text>

            <TextInput
              style={styles.input}
              placeholder="Ingresa tu contraseña"
              placeholderTextColor="#A89B8C"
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

            <Pressable
              onPress={() => router.push("/registro")}
            >
              <Text style={styles.registerLink}>
                {" "}Regístrate
              </Text>
            </Pressable>
          </View>
        </View>

      </View>

      {/* Pie de página */}
      <Text style={styles.footer}>
        Mi Aplicación PWA · 2026
        Marcela Guadalupe De la Rosa Palomar - 230113
      </Text>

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
    backgroundColor: "#F3EDE3",
    paddingHorizontal: 25,
    paddingTop: 55,
    paddingBottom: 20,
  },

  // Encabezado
  header: {
    alignItems: "center",
    paddingVertical: 15,
  },

  appName: {
    fontSize: 21,
    fontWeight: "bold",
    color: "#594638",
  },

  // Volver al inicio
  backButton: {
    alignSelf: "flex-start",
    paddingVertical: 10,
    paddingHorizontal: 5,
  },

  backButtonText: {
    color: "#58768C",
    fontSize: 14,
    fontWeight: "bold",
  },

  // Formulario
  content: {
    flex: 1,
    justifyContent: "center",
  },

  welcomeCard: {
    backgroundColor: "#FFFCF7",
    padding: 25,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#E9DFD1",
  },

  welcomeLabel: {
    color: "#8B7866",
    fontSize: 12,
    fontWeight: "bold",
    letterSpacing: 2,
    marginBottom: 12,
    textAlign: "center",
  },

  title: {
    color: "#594638",
    fontSize: 27,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 12,
  },

  subtitle: {
    color: "#817467",
    fontSize: 15,
    textAlign: "center",
    marginBottom: 30,
  },

  // Campos
  inputContainer: {
    marginBottom: 20,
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

  // Botón principal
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

  // Registro
  registerContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 25,
  },

  registerText: {
    color: "#817467",
    fontSize: 14,
  },

  registerLink: {
    color: "#58768C",
    fontSize: 14,
    fontWeight: "bold",
  },

  // Pie de página
  footer: {
    color: "#9A8979",
    fontSize: 12,
    textAlign: "center",
    marginTop: 15,
  },
});
