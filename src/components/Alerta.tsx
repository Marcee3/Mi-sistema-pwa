
import { View, Text, Pressable, StyleSheet } from "react-native";

type Props = {
  visible: boolean;
  titulo: string;
  mensaje: string;
  tipo?: "exito" | "error" | "info" | "advertencia";
  onCerrar: () => void;
};

export default function Alerta({
  visible,
  titulo,
  mensaje,
  tipo = "info",
  onCerrar,
}: Props) {
  if (!visible) return null;

  const iconos = {
    exito: "✓",
    error: "✕",
    info: "i",
    advertencia: "!",
  };

  const colores = {
    exito: "#2E9D65",
    error: "#D9534F",
    info: "#6256D9",
    advertencia: "#D99A32",
  };

  return (
    <View style={styles.fondo}>
      <View style={styles.contenedor}>
        {/* Icono */}
        <View
          style={[
            styles.icono,
            { backgroundColor: colores[tipo] },
          ]}
        >
          <Text style={styles.textoIcono}>
            {iconos[tipo]}
          </Text>
        </View>

        {/* Título y mensaje */}
        <Text style={styles.titulo}>{titulo}</Text>
        <Text style={styles.mensaje}>{mensaje}</Text>

        {/* Botón */}
        <Pressable
          style={[
            styles.boton,
            { backgroundColor: colores[tipo] },
          ]}
          onPress={onCerrar}
        >
          <Text style={styles.textoBoton}>Aceptar</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  fondo: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.45)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    zIndex: 999,
  },

  contenedor: {
    width: "100%",
    maxWidth: 350,
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 25,
    alignItems: "center",
    elevation: 8,
  },

  icono: {
    width: 55,
    height: 55,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 15,
  },

  textoIcono: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "bold",
  },

  titulo: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#292747",
    textAlign: "center",
    marginBottom: 10,
  },

  mensaje: {
    fontSize: 15,
    color: "#77768A",
    textAlign: "center",
    marginBottom: 22,
    lineHeight: 22,
  },

  boton: {
    width: "100%",
    padding: 13,
    borderRadius: 12,
    alignItems: "center",
  },

  textoBoton: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "bold",
  },
});
