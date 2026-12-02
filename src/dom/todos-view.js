import { formatDueDate } from "../dateUtils.js";

export function renderTodos(projects){
    const container = document.getElementById("todos-container");
    container.textContent="";

    const title= document.createElement("h2");
    title.textContent = project.name;
    container.append(title);

    if(project.length === 0 ){
    const empty = document.createElement("p");
    empty.textContent = "No tasks yet";
    container.append(empty);
    return;
    }
    
    project.todos.forEach((todo)=> {
        const item = document.createElement("div");
        item.classList.add("todo", `priority-${}` )
    })

    }

