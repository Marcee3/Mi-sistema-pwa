import { View, Text, Pressable, StyleSheet } from "react-native";

type Props = {
  visible: boolean;
  titulo: string;
  mensaje: string;
  tipo?: "exito" | "error" | "info" | "advertencia";
  confirmacion?: boolean;
  onCerrar: () => void;
  onConfirmar?: () => void;
};

export default function Alerta({
  visible,
  titulo,
  mensaje,
  tipo = "info",
  confirmacion = false,
  onCerrar,
  onConfirmar,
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

        <Text style={styles.titulo}>{titulo}</Text>
        <Text style={styles.mensaje}>{mensaje}</Text>

        {confirmacion ? (
          <View style={styles.botones}>
            <Pressable
              style={[styles.boton, styles.botonCancelar]}
              onPress={onCerrar}
            >
              <Text style={styles.textoBotonCancelar}>
                Cancelar
              </Text>
            </Pressable>

            <Pressable
              style={[
                styles.boton,
                { backgroundColor: colores[tipo] },
              ]}
              onPress={onConfirmar}
            >
              <Text style={styles.textoBoton}>
                Eliminar
              </Text>
            </Pressable>
          </View>
        ) : (
          <Pressable
            style={[
              styles.boton,
              { backgroundColor: colores[tipo] },
            ]}
            onPress={onCerrar}
          >
            <Text style={styles.textoBoton}>Aceptar</Text>
          </Pressable>
        )}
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

  botones: {
    flexDirection: "row",
    width: "100%",
    gap: 10,
  },

  boton: {
    flex: 1,
    padding: 13,
    borderRadius: 12,
    alignItems: "center",
  },

  botonCancelar: {
    backgroundColor: "#EEEEF2",
  },

  textoBoton: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "bold",
  },

  textoBotonCancelar: {
    color: "#55546A",
    fontSize: 15,
    fontWeight: "bold",
  },
});
