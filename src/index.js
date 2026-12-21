import "./styles.css"
import {  initStore, addProject, addTodo, toggleTodo, getProjects } from "./logic/store.js";
import { renderApp, selectProject } from "./dom/app.js";
import { configurarFormularios } from "./dom/forms.js";
import { configurarDetalle } from "./dom/detalle.js";


initStore();
const casa = addProject("Casa");
const defaultProject = getProjects()[0];

addTodo(defaultProject.id , {
    titulo: "Revisar proyectos",
    prioridad: "baja",
    fechaLimite:"2026-12-31",
} );

const tareaDefault2 = addTodo(defaultProject.id, {
    titulo: "Preparar apuntes",
    prioridad: "media",
});

addTodo(casa.id, {
    titulo:"Ordenar escritorio",
    prioridad: "alta",
    fechaLimite: "2026-12-31",
});

addTodo(casa.id, {
    titulo: "Regar plantas", 
    prioridad: "baja",
    fechaLimite:"2026-12-20",
});

toggleTodo(defaultProject.id, tareaDefault2.id);
configurarFormularios(selectProject);
configurarDetalle(renderApp)
renderApp();