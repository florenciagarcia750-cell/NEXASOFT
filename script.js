function mostrarPantalla(nombre) {
  document.querySelectorAll('.pantalla').forEach(p => p.classList.remove('activa'));
  document.getElementById(`pantalla-${nombre}`).classList.add('activa');
}

function volverInicio() {
  document.querySelectorAll('.pantalla').forEach(p => p.classList.remove('activa'));
  document.getElementById('pantalla-inicial').classList.add('activa');
}

function loginAlumno() {
  const user = document.getElementById("usuarioAlumno").value;
  const pass = document.getElementById("claveAlumno").value;

  if (user === "123" && pass === "123") {
    alert("Bienvenido alumno, ingreso exitoso.");
    mostrarPantalla('alumno-logged');
  } else {
    alert("Usuario o contraseña incorrectos.");
  }
}

function loginDirectivo() {
  const user = document.getElementById("usuarioDirectivo").value;
  const pass = document.getElementById("claveDirectivo").value;

  if (user === "123" && pass === "123") {
    alert("Bienvenido directivo, acceso concedido.");
    mostrarPantalla('directivo-logged');
  } else {
    alert("Usuario o contraseña incorrectos.");
  }
}

function mostrarDetalle(nombre, descripcion, duracion, precio, modalidad) {
  document.getElementById("nombreCurso").innerText = nombre;
  document.getElementById("descripcionCurso").innerText = descripcion;
  document.getElementById("duracionCurso").innerText = duracion;
  document.getElementById("precioCurso").innerText = precio;
  document.getElementById("modalidadCurso").innerText = modalidad;
  mostrarPantalla('detalle');
}

function enviarInscripcion() {
  const nombre = document.getElementById("nombre").value;
  const dni = document.getElementById("dni").value;
  const correo = document.getElementById("correo").value;
  const fecha = document.getElementById("fechaNacimiento").value;
  const forma = document.getElementById("forma").value;

  if (!nombre || !dni || !correo || !fecha || !forma) {
    alert("Por favor, completá todos los campos.");
    return;
  }

  alert("¡Inscripción exitosa! Revise su correo para más información.");
  mostrarPantalla('cursos');
}
