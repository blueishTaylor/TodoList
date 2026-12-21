import { getProjects, addProject, addTodo } from "../logic/store.js";

export function configurarFormularios(alTerminar){
    const dialogoProyecto = document.getElementById("dialogo-proyectos");
    const formularioProyecto = document.getElementById("formulario-proyecto");
    const dialogoTarea = document.getElementById("dialogo-tareas");
    const formularioTarea = document.getElementById("formulario-tareas");
    const selectorProyecto = document.getElementById("tareas-proyecto");

    document.getElementById("dialogo-abrir-proyecto").addEventListener("click", ()=> {
        formularioProyecto.reset();
        dialogoProyecto.showModal();
    });

    document.getElementById("proyecto-cancelar").addEventListener("click", ()=> {
        dialogoProyecto.close();
    });

    formularioProyecto.addEventListener("submit", (evento)=> {
        evento.preventDefault();
        const datos = new FormData(formularioProyecto);
        const proyecto = addProject(datos.get("nombre"));
        if(proyecto === null) return;
        dialogoProyecto.close();
        alTerminar(proyecto.id);
    });

    document.getElementById("dialogo-abrir-tarea").addEventListener("click", ()=> {
        formularioTarea.reset();
        selectorProyecto.textContent = "";

        getProjects().forEach((proyecto)=> {
            const option = document.createElement("option");
            option.value = proyecto.id;
            option.textContent = proyecto.nombre;
            selectorProyecto.append(option);
        });
        dialogoTarea.showModal();
        });

    document.getElementById("tareas-cancelar").addEventListener("click", ()=> {
        dialogoTarea.close();
    })

    formularioTarea.addEventListener("submit", (evento)=> {
        evento.preventDefault();
        const datos = new FormData(formularioTarea);
        const idProyecto = datos.get("proyecto");
        const tarea = addTodo(idProyecto, {
            titulo: datos.get("titulo"),
            descripcion:datos.get("descripcion"),
            fechaLimite: datos.get("fechaLimite") || null,
            prioridad:datos.get("prioridad"),
        })
        if(!tarea) return;
        dialogoTarea.close();
        alTerminar(idProyecto);
    });
}