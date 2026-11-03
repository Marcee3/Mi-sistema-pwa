import {  Text, View, StyleSheet, TextInput, Pressable, ScrollView } from "react-native";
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
    >
      {/* Encabezado */}
      <View style={styles.header}>
        <Text style={styles.appName}>Mi Aplicación PWA</Text>
      </View>

      {/* Formulario */}
      <View style={styles.content}>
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
          <Text style={styles.mensaje}>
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
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F8FC",
  },

  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 25,
    paddingTop: 55,
    paddingBottom: 30,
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
    marginBottom: 30,
  },

  inputContainer: {
    marginBottom: 17,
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
    color: "#6256D9",
    fontSize: 14,
    textAlign: "center",
    marginTop: 15,
  },

  loginContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 25,
  },

  loginText: {
    color: "#77768A",
    fontSize: 14,
  },

  loginLink: {
    color: "#6256D9",
    fontSize: 14,
    fontWeight: "bold",
  },
});
