import "./styles.css"
import {  initStore, addProject, addTodo, toggleTodo, getProjects } from "./logic/store.js";
import { renderApp, selectProject } from "./dom/app.js";
import { configurarFormularios } from "./dom/forms.js";
import { configurarDetalle } from "./dom/detalle.js";


initStore();
const casa = addProject("Casa");
const defaultProject = getProjects()[0];

addTodo(defaultProject.id , {
    title: "Revisar proyectos",
    priority: "low",
    dueDate:"2026-12-31",
} );

const tareaDefault2 = addTodo(defaultProject.id, {
    title: "Preparar apuntes",
    priority: "medium",
});

addTodo(casa.id, {
    title:"Ordenar escritorio",
    priority: "high",
    dueDate: "2026-12-31",
});

addTodo(casa.id, {
    title: "Regar plantas", 
    priority: "low",
    dueDate:"2026-12-20",
});

toggleTodo(defaultProject.id, tareaDefault2.id);
configurarFormularios(selectProject);
configurarDetalle(renderApp)
renderApp();