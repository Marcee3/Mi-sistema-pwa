import AsyncStorage from "@react-native-async-storage/async-storage";

// Clave para identificar los datos guardados
const CLAVE_USUARIOS = "usuarios";

// Obtener usuarios almacenados
export async function obtenerUsuarios() {
  const datos = await AsyncStorage.getItem(CLAVE_USUARIOS);

  return datos ? JSON.parse(datos) : [];
}

// Registrar un nuevo usuario
export async function registrarUsuario(nombre, correo, contrasena) {
  const usuarios = await obtenerUsuarios();

  const correoNormalizado = correo.toLowerCase().trim();

  // Comprobar si el correo ya existe
  const existe = usuarios.some(
    (usuario) => usuario.correo === correoNormalizado
  );

  if (existe) {
    throw new Error("Este correo ya está registrado.");
  }

  const nuevoUsuario = {
    id: Date.now().toString(),
    nombre: nombre.trim(),
    correo: correoNormalizado,
    contrasena: contrasena,
  };

  usuarios.push(nuevoUsuario);

  // Guardar los usuarios actualizados
  await AsyncStorage.setItem(
    CLAVE_USUARIOS,
    JSON.stringify(usuarios)
  );

  return nuevoUsuario;
}

// Validar inicio de sesión
export async function iniciarSesion(correo, contrasena) {
  const usuarios = await obtenerUsuarios();

  const usuario = usuarios.find(
    (u) =>
      u.correo === correo.toLowerCase().trim() &&
      u.contrasena === contrasena
  );

  if (!usuario) {
    throw new Error("Correo o contraseña incorrectos.");
  }

  return usuario;
}


// Clave para identificar al usuario que inició sesión
const CLAVE_USUARIO_ACTUAL = "usuarioActual";

// Guardar el usuario que inició sesión
export async function guardarUsuarioActual(usuario) {
  await AsyncStorage.setItem(
    CLAVE_USUARIO_ACTUAL,
    JSON.stringify(usuario)
  );
}

// Obtener el usuario que inició sesión
export async function obtenerUsuarioActual() {
  const datos = await AsyncStorage.getItem(CLAVE_USUARIO_ACTUAL);

  return datos ? JSON.parse(datos) : null;
}

// Cerrar sesión
export async function cerrarSesion() {
  await AsyncStorage.removeItem(CLAVE_USUARIO_ACTUAL);
}