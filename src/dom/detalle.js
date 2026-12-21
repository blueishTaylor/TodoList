import { getProject, updateTodo, removeTodo } from "../logic/store.js";

let idProyectoAbierto = null;
let idTareaAbierta = null;

export function abrirDetalle(idProyecto, idTarea){
    const proyecto = getProject(idProyecto);
    const tarea = proyecto?.findTodo(idTarea);
    if(!tarea) return;

    idProyectoAbierto = idProyecto;
    idTareaAbierta = idTarea;

    const formulario = document.getElementById("formulario-detalle");
    formulario.elements.titulo.value = tarea.titulo;
    formulario.elements.descripcion.value = tarea.descripcion;
    formulario.elements.fechaLimite.value = tarea.fechaLimite ?? "";
    formulario.elements.prioridad.value = tarea.prioridad;
    formulario.elements.notas.value = tarea.notas;
    formulario.elements.completada.checked = tarea.completada;

    document.getElementById("dialogo-detalle").showModal();
}

export function configurarDetalle(alTerminar){
    const dialogo = document.getElementById("dialogo-detalle");
    const formulario = document.getElementById("formulario-detalle");

    document.getElementById("detalle-cerrar").addEventListener("click", ()=> {
        dialogo.close();
    });

    formulario.addEventListener("submit", (evento)=> {
        evento.preventDefault();
        const datos = new FormData(formulario);
        const resultados =  updateTodo(idProyectoAbierto, idTareaAbierta, {
            titulo:datos.get("titulo"),
            descripcion: datos.get("descripcion"),
            fechaLimite: datos.get("fechaLimite") || null,
            prioridad: datos.get("prioridad"),
            notas: datos.get("notas"),
            completada: datos.get("completada") !== null,
        })
        if(resultados === null) return;
        dialogo.close();
        alTerminar();
    });

    document.getElementById("detalle-borrar").addEventListener("click", ()=> {
        if(!confirm("¿Borrar esta tarea?")) return;
        removeTodo(idProyectoAbierto, idTareaAbierta);
        dialogo.close();
        alTerminar();
    });
}