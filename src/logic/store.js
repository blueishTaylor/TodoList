import { Todo } from "../models/todo";
import { Project } from "../models/project";

const projects = [];

function findProject(id){
    return projects.find((project) => project.id === id);
}

export function initStore(){
    if(projects.length === 0){
        const defaultProjects = new Project ({name:"Default"});
        projects.push(defaultProjects);
    }
}
export function getProjects(){
    return [... projects];
}

export function getProject(id){
    return findProject(id);
}

export function addProject(name){
    const nombreLimpio = name.trim();

    if(nombreLimpio === ""){
        return null;
    }      
    
    const newProject = new Project ({name : nombreLimpio});
    projects.push(newProject);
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
    return true
}

export function addTodo( projectId, data){
    const project = findProject(projectId);
    if(!project){
        return null;
    }

    if( !data.title || data.title.trim()===""){
        return null
    }

    const todo = new Todo(data);
    project.addTodo(todo);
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
    return true;
}

export function toggleTodo(projectId, todoId){
    const project = findProject(projectId);

    if(!project){
        return null;
    }

    const todo = todo.findTodo(todoId);

    if(!todo){
    return null;
    }

    todo.toggleComplete();
    return todo;

}

export function updateTodo(projectId, todoId, changes){
    const project = findProject(projectId);
    if(!project){
        return null;
    }

    const todo = todo.findTodo(todoId);
    if(!todo){
        return null;
    }

    todo.updateDetails(changes);
    return todo;
}
