import { useCallback, useState } from "react";
import { View, Text, TextInput, Pressable, FlatList, StyleSheet, Alert,} from "react-native";
import { useFocusEffect, router } from "expo-router";

import { obtenerTareas, agregarTarea, editarTarea, eliminarTarea,} from "../utils/tareas";

import { obtenerUsuarioActual } from "../utils/usuarios";
import { mostrarNotificacion } from "../utils/notificaciones";
import Alerta from "../components/Alerta";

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

  // Estados para la alerta de eliminación
  const [alertaVisible, setAlertaVisible] = useState(false);
  const [tareaPorEliminar, setTareaPorEliminar] = useState<string | null>(null);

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

  // Mostrar la alerta de confirmación
  const confirmarEliminacion = (id: string) => {
    setTareaPorEliminar(id);
    setAlertaVisible(true);
  };

  // Ejecutar la eliminación
  const eliminarTareaSeleccionada = async () => {
    if (!tareaPorEliminar) return;

    try {
      await eliminarTarea(tareaPorEliminar);
      await cargarDatos();

      // Cerrar la alerta
      setAlertaVisible(false);
      setTareaPorEliminar(null);

      // Mostrar notificación de éxito
      await mostrarNotificacion(
        "Tarea eliminada",
        "La tarea se eliminó correctamente."
      );

    } catch (error) {
      setAlertaVisible(false);
      setTareaPorEliminar(null);

      Alert.alert(
        "Error",
        "No se pudo eliminar la tarea."
      );
    }
  };

  return (
    <View style={styles.container}>
      {/* Encabezado */}
      <Text style={styles.appName}>Mi Aplicación PWA</Text>

      <Text style={styles.title}>Mis tareas</Text>

      <Text style={styles.subtitle}>
        ¡Hola, {usuario?.nombre || "Usuario"}!
        {"\n"}
        Organiza tus actividades del día.
      </Text>

      {/* Formulario para agregar o editar */}
      <View style={styles.formCard}>
        <Text style={styles.sectionTitle}>
          {tareaEditando ? "Editar tarea" : "Nueva tarea"}
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Escribe una tarea..."
          placeholderTextColor="#A99B8B"
          value={titulo}
          onChangeText={setTitulo}
        />

        <Pressable
          style={styles.primaryButton}
          onPress={guardarTarea}
        >
          <Text style={styles.buttonText}>
            {tareaEditando ? "Guardar cambios" : "Agregar tarea"}
          </Text>
        </Pressable>

        {tareaEditando && (
          <Pressable
            style={styles.cancelButton}
            onPress={() => {
              setTitulo("");
              setTareaEditando(null);
            }}
          >
            <Text style={styles.cancelButtonText}>
              Cancelar edición
            </Text>
          </Pressable>
        )}
      </View>

      {/* Encabezado de la lista */}
      <Text style={styles.listTitle}>
        Mis actividades ({tareas.length})
      </Text>

      {/* Lista de tareas */}
      <FlatList
        style={styles.list}
        data={tareas}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyCard}>
            <Text style={styles.emptyText}>
              Todavía no tienes tareas registradas.
            </Text>
          </View>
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

              <Text
                style={[
                  styles.status,
                  item.completada
                    ? styles.completedStatus
                    : styles.pendingStatus,
                ]}
              >
                {item.completada ? "Completada" : "Pendiente"}
              </Text>
            </Pressable>

            <View style={styles.actions}>
              <Pressable
                style={styles.editAction}
                onPress={() => prepararEdicion(item)}
              >
                <Text style={styles.editButton}>Editar</Text>
              </Pressable>

              <Pressable
                style={styles.deleteAction}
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
        <Text style={styles.buttonText}>← Regresar</Text>
      </Pressable>

      {/* Alerta personalizada para confirmar eliminación */}
      <Alerta
        visible={alertaVisible}
        titulo="Eliminar tarea"
        mensaje="¿Estás segura de que deseas eliminar esta tarea?"
        tipo="advertencia"
        confirmacion={true}
        onCerrar={() => {
          setAlertaVisible(false);
          setTareaPorEliminar(null);
        }}
        onConfirmar={eliminarTareaSeleccionada}
      />

      {/* Pie de página */}
            <Text style={styles.footer}>
              Mi Aplicación PWA · 2026
              Marcela Guadalupe De la Rosa Palomar - 230113
            </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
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
    marginBottom: 18,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#594638",
    textAlign: "center",
  },

  subtitle: {
    fontSize: 14,
    color: "#817467",
    textAlign: "center",
    marginVertical: 12,
    lineHeight: 21,
  },

  formCard: {
    backgroundColor: "#FFFCF7",
    padding: 18,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#E6DCCB",
    marginTop: 8,
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#594638",
    marginBottom: 12,
  },

  input: {
    backgroundColor: "#F8F4ED",
    borderWidth: 1,
    borderColor: "#E6DCCB",
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    fontSize: 15,
    color: "#594638",
  },

  primaryButton: {
    backgroundColor: "#58768C",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
  },

  buttonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 15,
  },

  cancelButton: {
    padding: 12,
    alignItems: "center",
    marginTop: 5,
  },

  cancelButtonText: {
    color: "#817467",
    fontWeight: "bold",
    fontSize: 14,
  },

  listTitle: {
    color: "#594638",
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 22,
    marginBottom: 10,
  },

  list: {
    flex: 1,
  },

  taskCard: {
    backgroundColor: "#FFFCF7",
    padding: 15,
    borderRadius: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#E6DCCB",
  },

  taskInfo: {
    marginBottom: 12,
  },

  taskTitle: {
    fontSize: 16,
    color: "#594638",
    fontWeight: "bold",
  },

  completedTask: {
    textDecorationLine: "line-through",
    color: "#A99B8B",
  },

  status: {
    fontSize: 13,
    marginTop: 6,
    fontWeight: "bold",
  },

  pendingStatus: {
    color: "#58768C",
  },

  completedStatus: {
    color: "#64866D",
  },

  actions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 12,
  },

  editAction: {
    backgroundColor: "#E6DCCB",
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 9,
  },

  editButton: {
    color: "#594638",
    fontWeight: "bold",
  },

  deleteAction: {
    backgroundColor: "#F3E4DF",
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 9,
  },

  deleteButton: {
    color: "#B65D50",
    fontWeight: "bold",
  },

  emptyCard: {
    backgroundColor: "#FFFCF7",
    padding: 25,
    borderRadius: 15,
    alignItems: "center",
    marginTop: 10,
    borderWidth: 1,
    borderColor: "#E6DCCB",
  },

  emptyIcon: {
    fontSize: 30,
    color: "#58768C",
    marginBottom: 10,
  },

  emptyText: {
    textAlign: "center",
    color: "#594638",
    fontWeight: "bold",
    fontSize: 15,
  },

  emptySubtitle: {
    textAlign: "center",
    color: "#817467",
    fontSize: 13,
    marginTop: 6,
  },

  backButton: {
    backgroundColor: "#8B7866",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 12,
  },
  
  // Pie de página
  footer: {
    color: "#9A8979",
    fontSize: 12,
    textAlign: "center",
    marginTop: 30,
  },
});
