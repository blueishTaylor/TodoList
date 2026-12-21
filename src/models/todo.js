export class Todo {
    constructor({
        id = crypto.randomUUID(),
        titulo, 
        descripcion = "", 
        fechaLimite = null, 
        prioridad = "baja", 
        completada = false,
        notas = "", 
    }) {
        this.id = id;
        this.titulo = titulo;
        this.descripcion = descripcion;
        this.fechaLimite = fechaLimite;
        this.prioridad = prioridad;
        this.completada = completada;
        this.notas = notas;
    }

    toggleComplete(){
        this.completada = !this.completada;
    }

    updateDetails({titulo, descripcion, fechaLimite, prioridad, completada, notas}){
        if(titulo !== undefined) this.titulo = titulo;
        if(descripcion !== undefined) this.descripcion = descripcion;
        if(fechaLimite !== undefined) this.fechaLimite = fechaLimite;
        if(prioridad !== undefined) this.prioridad = prioridad;
        if(completada !== undefined) this.completada = completada;
        if(notas !== undefined) this.notas = notas;
    }
}