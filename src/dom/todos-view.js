    import { formatDueDate } from "../dateUtils.js";

    export function renderTodos(project){
        const container = document.getElementById("todos-container");
        container.textContent="";

        const title= document.createElement("h2");
        title.textContent = project.name;
        container.append(title);

        if(project.todos.length === 0 ){
        const empty = document.createElement("p");
        empty.textContent = "No tasks yet";
        container.append(empty);
        return;
        }
        
        project.todos.forEach((todo)=> {
            const item = document.createElement("div");
            item.classList.add("todo", `priority-${todo.priority}` );
            item.classList.toggle("completed", todo.completed);

            const name = document.createElement("p");
            name.textContent = todo.title;

            const date = document.createElement("p");
            date.textContent = formatDueDate(todo.dueDate);

            item.append(name, date);
            container.append(item);
        });

        }

