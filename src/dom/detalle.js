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
    formulario.elements.titulo.value = tarea.title;
    formulario.elements.descripcion.value = tarea.description;
    formulario.elements.fechaLimite.value = tarea.dueDate ?? "";
    formulario.elements.prioridad.value = tarea.priority;
    formulario.elements.notas.value = tarea.notes;
    formulario.elements.completada.checked = tarea.completed;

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
            title:datos.get("titulo"),
            description: datos.get("descripcion"),
            dueDate: datos.get("fechaLimite") || null,
            priority: datos.get("prioridad"),
            notes: datos.get("notas"),
            completed: datos.get("completada") !== null,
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