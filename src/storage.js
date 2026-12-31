import { Todo } from "./models/todo.js";
import { Project } from "./models/project.js";

const CLAVE = "lista-de-tareas:proyectos";

export function guardarProyectos(proyectos) {
    try {
        const texto = JSON.stringify(proyectos);
        localStorage.setItem(CLAVE, texto);
    } catch(error){
        console.error("No se puede guardar:", error);
    }
};

export function cargarProyectos(){
    
    try{
    const texto = localStorage.getItem(CLAVE);
    if(texto === null) return[];

    const datos = JSON.parse(texto);
    if(!Array.isArray(datos)) return [];

    return datos
    .filter((d) => d && typeof d.nombre === "string")
    .map(reconstruirProyecto);
    } catch(error){
        console.error("No se pudo cargar:", error);
        return [];
    }
}

function reconstruirProyecto(datos){
    const tareas = (datos.tareas ?? [])
    .filter((t) => t && typeof t.titulo === "string")
    .map((t) => new Todo(t));

    return new Project({
        id: datos.id,
        nombre: datos.nombre,
        tareas,
    });
}

const CLAVE_SELECCION = "lista-de-tareas:seleccion"; 

export function guardarSeleccion(id){
    try{
        localStorage.setItem(CLAVE_SELECCION, id)
    } catch (error) {
        console.error("No se pudo guardar la seleccion:", error);
    }
}

export function cargarSeleccion(){
    try {
        return localStorage.getItem(CLAVE_SELECCION)
    } catch(error) {
        return null;
    }
}