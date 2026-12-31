# Lista de Tareas

Aplicación web de gestión de proyectos y tareas en español, con diseño adaptable para escritorio y móvil y persistencia local en el navegador.

Demo en vivo: https://blueishtaylor.github.io/TodoList/

## Características

- Organización por proyectos (con proyecto inicial **General** protegido contra borrado) y recuerdo del último proyecto seleccionado.
- Creación, edición en modal de detalle, marcado de completadas y eliminación de tareas con prioridades (**baja**, **media**, **alta**) y fechas límite.
- Contador de tareas pendientes por proyecto y aviso de vencimiento.
- Persistencia automática en `localStorage` con validación ante datos corruptos y reconstrucción de instancias (`Project` y `Todo`).
- Diseño con variables CSS, `:focus-visible` y barra de proyectos deslizable en pantallas de 375 px.

## Tecnologías

- JavaScript (ES Modules)
- Webpack
- `date-fns`
- `localStorage`
- HTML5 y CSS3

## Desarrollo local

```bash
npm install
npm start
