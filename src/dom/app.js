import { getProjects, getProject, toggleTodo } from "../logic/store.js";
import { abrirDetalle } from "./detalle.js";
import { renderProjects } from "./projects-view.js";
import { renderTodos } from "./todos-view.js";

let selectedProjectId = null;

export function selectProject(id){
    selectedProjectId = id;
    renderApp();
}

export function alternarTarea(idTarea){
    toggleTodo(selectedProjectId, idTarea);
    renderApp();
}

export function abrirTarea(idTarea){
    abrirDetalle(selectedProjectId, idTarea);
}

export function renderApp(){
    const projects = getProjects();
    const selected = getProject(selectedProjectId) ?? projects[0];

    if(!selected){
        return;
    }


    selectedProjectId = selected.id;

    renderProjects(projects, selectedProjectId, selectProject);
    renderTodos(selected, { 
        alAbrir:abrirTarea,
        alAlternar: alternarTarea
    });
    
}