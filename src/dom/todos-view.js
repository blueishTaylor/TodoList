import { formatDueDate } from "../dateUtils.js";

export function renderTodos(project, acciones) {
  const container = document.getElementById("contenedor-tareas");
  container.textContent = "";

  const title = document.createElement("h2");
  title.textContent = project.name;
  container.append(title);

  if (project.todos.length === 0) {
    const empty = document.createElement("p");
    empty.textContent = "Sin tareas aun";
    container.append(empty);
    return;
  }

  project.todos.forEach((tarea) => {
    const item = document.createElement("div");
    item.classList.add("tarea", `prioridad-${tarea.priority}`);
    item.classList.toggle("completada", tarea.completed);

    const casilla = document.createElement("input");
    casilla.type = "checkbox";
    casilla.checked = tarea.completed;
    casilla.setAttribute("aria-label", "Marcar como completada");
    casilla.addEventListener("change", ()=> acciones.alAlternar(tarea.id));

    const botonTitulo = document.createElement("button");
    botonTitulo.type = "button";
    botonTitulo.classList.add("tarea-titulo");
    botonTitulo.textContent= tarea.title;
    botonTitulo.addEventListener("click", ()=> acciones.alAbrir(tarea.id));

    const fecha = document.createElement("p");
    fecha.textContent = formatDueDate(tarea.dueDate);
    

    item.append(casilla, botonTitulo, fecha);
    container.append(item);
  });

}

