import { getProjects, getProject } from "../logic/store.js";
import { renderProjects } from "./projects-view.js";
import { renderTodos } from "./todos-view.js";

let selectedProjectId = null;

export function selectProject(id){
    selectedProjectId = id;
    renderApp();
}

export function renderApp(){
    const projects = getProjects();
    const selected = getProject(selectedProjectId) ?? projects[0];

    if(!selected){
        return;
    }


    selectedProjectId = selected.id;

    renderProjects(projects, selectedProjectId, selectProject);
    renderTodos(selected);
    
}