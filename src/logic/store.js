import { Todo } from "../models/todo.js";
import { Project } from "../models/project.js";
import { guardarProyectos, cargarProyectos } from "../storage.js";

const projects = [];

function findProject(id){
    return projects.find((project) => project.id === id);
}

function guardar(){
    guardarProyectos(projects);
}

export function initStore(){
    if(projects.length === 0){
        projects.push(...cargarProyectos());
    } 
    if(projects.length === 0){
        const defaultProject = new Project({nombre: "General"});
        projects.push(defaultProject);
        guardar();
    }
}

export function getProjects(){
    return [... projects];
}

export function getProject(id){
    return findProject(id);
}

export function addProject(nombre){
    if(typeof nombre !== "string"){
        return null;
    }
    
    const nombreLimpio = nombre.trim();

    if(nombreLimpio === ""){
        return null;
    }      
    
    const newProject = new Project ({nombre : nombreLimpio});
    projects.push(newProject);
    guardar();
    return newProject;
}

export function removeProject(id) {
    if(projects[0]?.id === id){
        return false;
    }

    const indice = projects.findIndex((project) => project.id === id);
    if(indice === -1){
        return false;
    }  

    projects.splice(indice, 1);
    guardar();
    return true;
}

export function addTodo( projectId, data){
    const project = findProject(projectId);
    if(!project){
        return null;
    }

    if( !data.titulo || data.titulo.trim()===""){
        return null;
    }

    const todo = new Todo(data);
    project.addTodo(todo);
    guardar();
    return todo;
}

export function removeTodo(projectId, todoId){
    const project =  findProject(projectId);
    if(!project){
        return false;
    }

    if(!project.findTodo(todoId)){
        return false;
    }

    project.removeTodo(todoId);
    guardar();
    return true;
}

export function toggleTodo(projectId, todoId){
    const project = findProject(projectId);

    if(!project){
        return null;
    }

    const todo = project.findTodo(todoId);

    if(!todo){
    return null;
    }

    todo.toggleComplete();
    guardar();
    return todo;

}

export function updateTodo(projectId, todoId, changes){
    const project = findProject(projectId);
    if(!project){
        return null;
    }

    const todo = project.findTodo(todoId);
    if(!todo){
        return null;
    }

    if(changes.titulo !== undefined && changes.titulo.trim()===""){
        return null;
    }

    todo.updateDetails(changes);
    guardar();
    return todo;
}
