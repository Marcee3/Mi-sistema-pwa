import { useCallback, useState } from "react";
import { View, Text, StyleSheet, FlatList, Pressable,} from "react-native";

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
      {/* Encabezado */}
      <Text style={styles.appName}>Mi Aplicación PWA</Text>

      <Text style={styles.titulo}>Usuarios registrados</Text>

      <Text style={styles.subtitulo}>
        Consulta las cuentas creadas en la aplicación.
      </Text>

      {/* Cantidad de usuarios */}
      <View style={styles.resumen}>
        <Text style={styles.numeroUsuarios}>
          {usuarios.length}
        </Text>

        <Text style={styles.textoResumen}>
          {usuarios.length === 1
            ? "Usuario registrado"
            : "Usuarios registrados"}
        </Text>
      </View>

      {/* Lista de usuarios */}
      {cargando ? (
        <Text style={styles.mensaje}>
          Cargando usuarios...
        </Text>
      ) : (
        <FlatList
          data={usuarios}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.lista}
          renderItem={({ item, index }) => (
            <View style={styles.tarjeta}>
              {/* Identificador visual */}
              <View style={styles.avatar}>
                <Text style={styles.avatarTexto}>
                  {item.nombre.charAt(0).toUpperCase()}
                </Text>
              </View>

              {/* Información del usuario */}
              <View style={styles.infoUsuario}>
                <Text style={styles.nombre}>
                  {item.nombre}
                </Text>

                <Text style={styles.correo}>
                  {item.correo}
                </Text>

                <Text style={styles.numeroUsuario}>
                  Usuario #{index + 1}
                </Text>
              </View>
            </View>
          )}
          ListEmptyComponent={
            <View style={styles.tarjetaVacia}>
              <Text style={styles.mensajeVacio}>
                Todavía no hay usuarios registrados.
              </Text>
            </View>
          }
        />
      )}

      {/* Botón para regresar */}
      <Pressable
        style={styles.boton}
        onPress={() => router.back()}
      >
        <Text style={styles.textoBoton}>
          ← Regresar
        </Text>
      </Pressable>

      {/* Pie de página */}
      <Text style={styles.footer}>
        Mi Aplicación PWA · 2026
        Marcela Guadalupe De la Rosa Palomar - 230113
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: "#F3EDE3",
    paddingHorizontal: 20,
    paddingTop: 40,
    paddingBottom: 15,
  },

  appName: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#594638",
    textAlign: "center",
    marginBottom: 22,
  },

  titulo: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#594638",
    textAlign: "center",
  },

  subtitulo: {
    fontSize: 14,
    color: "#817467",
    textAlign: "center",
    marginTop: 8,
    marginBottom: 20,
  },

  resumen: {
    backgroundColor: "#E6DCCB",
    padding: 18,
    borderRadius: 15,
    alignItems: "center",
    marginBottom: 20,
  },

  numeroUsuarios: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#58768C",
  },

  textoResumen: {
    fontSize: 14,
    color: "#594638",
    marginTop: 3,
  },

  lista: {
    paddingBottom: 10,
    flexGrow: 1,
  },

  tarjeta: {
    backgroundColor: "#FFFCF7",
    padding: 16,
    borderRadius: 15,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#E6DCCB",
    flexDirection: "row",
    alignItems: "center",
  },

  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#E6DCCB",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },

  avatarTexto: {
    fontSize: 21,
    fontWeight: "bold",
    color: "#58768C",
  },

  infoUsuario: {
    flex: 1,
  },

  nombre: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#594638",
    marginBottom: 4,
  },

  correo: {
    fontSize: 14,
    color: "#817467",
  },

  numeroUsuario: {
    fontSize: 12,
    color: "#58768C",
    marginTop: 5,
  },

  mensaje: {
    fontSize: 15,
    textAlign: "center",
    marginTop: 30,
    color: "#817467",
  },

  tarjetaVacia: {
    backgroundColor: "#FFFCF7",
    padding: 25,
    borderRadius: 15,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E6DCCB",
    marginTop: 10,
  },

  iconoVacio: {
    fontSize: 30,
    color: "#58768C",
    marginBottom: 10,
  },

  mensajeVacio: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#594638",
    textAlign: "center",
  },

  submensajeVacio: {
    fontSize: 13,
    color: "#817467",
    textAlign: "center",
    marginTop: 7,
  },

  boton: {
    backgroundColor: "#8B7866",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 12,
  },

  textoBoton: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "bold",
  },

  footer: {
    color: "#9A8979",
    fontSize: 12,
    textAlign: "center",
    marginTop: 15,
  },
});
