
import { useCallback, useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  FlatList,
  StyleSheet,
  Alert,
} from "react-native";
import { useFocusEffect, router } from "expo-router";

import {
  obtenerTareas,
  agregarTarea,
  editarTarea,
  eliminarTarea,
} from "../utils/tareas";

import { obtenerUsuarioActual } from "../utils/usuarios";

// Estructura de una tarea
type Tarea = {
  id: string;
  idUsuario: string;
  titulo: string;
  completada: boolean;
};

export default function ListaTareas() {
  const [tareas, setTareas] = useState<Tarea[]>([]);
  const [titulo, setTitulo] = useState("");
  const [usuario, setUsuario] = useState<any>(null);
  const [tareaEditando, setTareaEditando] = useState<string | null>(null);

  // Consultar tareas y usuario actual
  const cargarDatos = async () => {
    try {
      const usuarioActual = await obtenerUsuarioActual();
      setUsuario(usuarioActual);

      const datos = await obtenerTareas();
      setTareas(datos);
    } catch (error) {
      Alert.alert("Error", "No se pudieron cargar las tareas.");
    }
  };

  // Actualizar los datos al abrir la pantalla
  useFocusEffect(
    useCallback(() => {
      cargarDatos();
    }, [])
  );

  // Agregar o guardar cambios de una tarea
  const guardarTarea = async () => {
    if (!titulo.trim()) {
      Alert.alert("Aviso", "Escribe el nombre de la tarea.");
      return;
    }

    try {
      if (tareaEditando) {
        const tarea = tareas.find(
          (item) => item.id === tareaEditando
        );

        await editarTarea(
          tareaEditando,
          titulo,
          tarea?.completada ?? false
        );

        setTareaEditando(null);
      } else {
        await agregarTarea(titulo);
      }

      setTitulo("");
      await cargarDatos();
    } catch (error) {
      Alert.alert("Error", "No se pudo guardar la tarea.");
    }
  };

  // Preparar una tarea para editar
  const prepararEdicion = (tarea: Tarea) => {
    setTitulo(tarea.titulo);
    setTareaEditando(tarea.id);
  };

  // Cambiar el estado de una tarea
  const cambiarEstado = async (tarea: Tarea) => {
    try {
      await editarTarea(
        tarea.id,
        tarea.titulo,
        !tarea.completada
      );

      await cargarDatos();
    } catch (error) {
      Alert.alert("Error", "No se pudo actualizar la tarea.");
    }
  };

  // Eliminar una tarea
  const confirmarEliminacion = (id: string) => {
    Alert.alert(
      "Eliminar tarea",
      "¿Estás seguro de que deseas eliminar esta tarea?",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Eliminar",
          style: "destructive",
          onPress: async () => {
            try {
              await eliminarTarea(id);
              await cargarDatos();
            } catch (error) {
              Alert.alert("Error", "No se pudo eliminar la tarea.");
            }
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mis tareas</Text>

      <Text style={styles.subtitle}>
        Bienvenido, {usuario?.nombre || "Usuario"}
      </Text>

      {/* Campo para escribir una tarea */}
      <TextInput
        style={styles.input}
        placeholder="Escribe una tarea..."
        value={titulo}
        onChangeText={setTitulo}
      />

      {/* Botón para agregar o editar */}
      <Pressable
        style={styles.primaryButton}
        onPress={guardarTarea}
      >
        <Text style={styles.buttonText}>
          {tareaEditando ? "Guardar cambios" : "Agregar tarea"}
        </Text>
      </Pressable>

      {/* Lista de tareas */}
      <FlatList
        style={styles.list}
        data={tareas}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            Todavía no tienes tareas registradas.
          </Text>
        }
        renderItem={({ item }) => (
          <View style={styles.taskCard}>
            <Pressable
              style={styles.taskInfo}
              onPress={() => cambiarEstado(item)}
            >
              <Text
                style={[
                  styles.taskTitle,
                  item.completada && styles.completedTask,
                ]}
              >
                {item.completada ? "✓ " : "○ "}
                {item.titulo}
              </Text>

              <Text style={styles.status}>
                {item.completada ? "Completada" : "Pendiente"}
              </Text>
            </Pressable>

            <View style={styles.actions}>
              <Pressable onPress={() => prepararEdicion(item)}>
                <Text style={styles.editButton}>Editar</Text>
              </Pressable>

              <Pressable
                onPress={() => confirmarEliminacion(item.id)}
              >
                <Text style={styles.deleteButton}>Eliminar</Text>
              </Pressable>
            </View>
          </View>
        )}
      />

      {/* Botón para regresar */}
      <Pressable
        style={styles.backButton}
        onPress={() => router.back()}
      >
        <Text style={styles.buttonText}>Regresar</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F8FC",
    padding: 20,
    paddingTop: 55,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#292747",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 15,
    color: "#77768A",
    textAlign: "center",
    marginVertical: 15,
  },
  input: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E0DFEB",
    borderRadius: 12,
    padding: 15,
    marginBottom: 12,
  },
  primaryButton: {
    backgroundColor: "#6256D9",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 15,
  },
  list: {
    marginTop: 20,
  },
  taskCard: {
    backgroundColor: "#FFFFFF",
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 2,
  },
  taskInfo: {
    marginBottom: 12,
  },
  taskTitle: {
    fontSize: 16,
    color: "#292747",
    fontWeight: "bold",
  },
  completedTask: {
    textDecorationLine: "line-through",
    color: "#999999",
  },
  status: {
    color: "#77768A",
    fontSize: 13,
    marginTop: 5,
  },
  actions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 20,
  },
  editButton: {
    color: "#6256D9",
    fontWeight: "bold",
  },
  deleteButton: {
    color: "#D94343",
    fontWeight: "bold",
  },
  emptyText: {
    textAlign: "center",
    color: "#77768A",
    marginTop: 30,
  },
  backButton: {
    backgroundColor: "#555555",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 12,
  },
});
