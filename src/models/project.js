export class Project {
    constructor({id = crypto.randomUUID(), nombre,tareas = [] }) {
        this.id =id;
        this.nombre= nombre;
        this.tareas = tareas;
    }
    addTodo (todo){
        this.tareas.push(todo);
    }

    removeTodo(todoId){
        this.tareas =  this.tareas.filter((todo) => todo.id !== todoId);
    }

    findTodo(todoId){
      return this.tareas.find((todo) => todo.id === todoId);
    }
}