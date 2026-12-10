    import { formatDueDate } from "../dateUtils.js";

    export function renderTodos(project){
        const container = document.getElementById("contenedor-tareas");
        container.textContent="";

        const title= document.createElement("h2");
        title.textContent = project.name;
        container.append(title);

        if(project.todos.length === 0 ){
        const empty = document.createElement("p");
        empty.textContent = "Sin tareas aun";
        container.append(empty);
        return;
        }
        
        project.todos.forEach((todo)=> {
            const item = document.createElement("div");
            item.classList.add("tarea", `prioridad-${tarea.prioridad}` );
            item.classList.toggle("completada", tarea.completada);

            const name = document.createElement("p");
            name.textContent = tarea.titulo;

            const date = document.createElement("p");
            date.textContent = formatDueDate(tarea.dueDate);

            item.append(name, date);
            container.append(item);
        });

        }

