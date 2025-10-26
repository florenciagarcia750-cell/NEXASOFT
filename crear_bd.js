// Crear datos iniciales en localStorage si no existen
if(!localStorage.getItem("cursos")) {
  const cursos = [
    {nombre:"Programación en JavaScript", descripcion:"Aprende JS", docente:"Juan", modalidad:"Online", duracion:"8 semanas", cupos:20, inicio:"2025-11-01", fin:"2026-01-01"},
    {nombre:"Marketing Digital", descripcion:"SEO y redes sociales", docente:"Ana", modalidad:"Online", duracion:"6 semanas", cupos:15, inicio:"2025-11-05", fin:"2025-12-15"},
    {nombre:"Diseño Gráfico", descripcion:"Photoshop y Canva", docente:"Laura", modalidad:"Presencial", duracion:"10 semanas", cupos:10, inicio:"2025-11-10", fin:"2026-01-20"}
  ];
  localStorage.setItem("cursos", JSON.stringify(cursos));
}

if(!localStorage.getItem("alumnos")) localStorage.setItem("alumnos", JSON.stringify([]));
if(!localStorage.getItem("inscripciones")) localStorage.setItem("inscripciones", JSON.stringify([]));
if(!localStorage.getItem("asistencias")) localStorage.setItem("asistencias", JSON.stringify([]));
