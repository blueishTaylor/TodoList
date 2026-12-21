import { formatDueDate, estadoFecha } from "../dateUtils.js";

export function renderTodos(project, acciones) {
  const container = document.getElementById("contenedor-tareas");
  container.textContent = "";

  const encabezado = document.createElement("h2");
  encabezado.textContent = project.nombre;
  container.append(encabezado);

  if (project.tareas.length === 0) {
    const empty = document.createElement("p");
    empty.textContent = "Sin tareas aun";
    container.append(empty);
    return;
  }

  project.tareas.forEach((tarea) => {
    const item = document.createElement("div");
    item.classList.add("tarea", `prioridad-${tarea.prioridad}`);
    item.classList.toggle("completada", tarea.completada);

    const casilla = document.createElement("input");
    casilla.type = "checkbox";
    casilla.checked = tarea.completada;
    casilla.setAttribute("aria-label", "Marcar como completada");
    casilla.addEventListener("change", ()=> acciones.alAlternar(tarea.id));

    const botonTitulo = document.createElement("button");
    botonTitulo.type = "button";
    botonTitulo.classList.add("tarea-titulo");
    botonTitulo.textContent= tarea.titulo;
    botonTitulo.addEventListener("click", ()=> acciones.alAbrir(tarea.id));

    const fecha = document.createElement("p");
    fecha.classList.add("tarea-fecha")
    fecha.textContent = formatDueDate(tarea.fechaLimite);
   
    const estado = estadoFecha(tarea.fechaLimite);
    item.classList.toggle("vencida",estado === "vencida" && !tarea.completada);
    item.classList.toggle("vence-hoy", estado === "hoy" && !tarea.completada);

    item.append(casilla, botonTitulo, fecha);
    container.append(item);
  });

}

