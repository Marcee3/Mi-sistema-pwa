import { useCallback, useState } from "react";
import { View, Text, StyleSheet, FlatList, Pressable} from "react-native";
import { router, useFocusEffect } from "expo-router";
import { obtenerUsuarios } from "../utils/usuarios";

// Datos que tendrá cada usuario
type Usuario = {
  id: string;
  nombre: string;
  correo: string;
};

export default function ListaUsuarios() {
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [cargando, setCargando] = useState(true);

  // Consultar los usuarios guardados
  const cargarUsuarios = async () => {
    try {
      setCargando(true);

      const datos = await obtenerUsuarios();

      setUsuarios(datos);
    } catch (error) {
      console.log("Error al obtener usuarios:", error);
    } finally {
      setCargando(false);
    }
  };

  // Cargar la lista cada vez que se abra esta pantalla
  useFocusEffect(
    useCallback(() => {
      cargarUsuarios();
    }, [])
  );

  return (
    <View style={styles.contenedor}>
      <Text style={styles.titulo}>Usuarios registrados</Text>

      {cargando ? (
        <Text style={styles.mensaje}>Cargando usuarios...</Text>
      ) : (
        <FlatList
          data={usuarios}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.tarjeta}>
              <Text style={styles.nombre}>{item.nombre}</Text>
              <Text style={styles.correo}>{item.correo}</Text>
            </View>
          )}
          ListEmptyComponent={
            <Text style={styles.mensaje}>
              Todavía no hay usuarios registrados.
            </Text>
          }
        />
      )}

      <Pressable
        style={styles.boton}
        onPress={() => router.back()}
      >
        <Text style={styles.textoBoton}>Regresar</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: "#F5F5F5",
    padding: 20,
    paddingTop: 60,
  },
  titulo: {
    fontSize: 25,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 25,
  },
  tarjeta: {
    backgroundColor: "#FFFFFF",
    padding: 18,
    borderRadius: 10,
    marginBottom: 12,
    elevation: 2,
  },
  nombre: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 5,
  },
  correo: {
    fontSize: 15,
    color: "#666666",
  },
  mensaje: {
    fontSize: 16,
    textAlign: "center",
    marginTop: 30,
    color: "#666666",
  },
  boton: {
    backgroundColor: "#555555",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 15,
  },
  textoBoton: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
});
