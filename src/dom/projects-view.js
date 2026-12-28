export function renderProjects (projects, selectedId, onSelect){
    const nav = document.getElementById("projects-nav");
    nav.textContent = "";

    const titulo = document.createElement("h2");
    titulo.textContent= "Proyectos";
    nav.append(titulo);

    projects.forEach((project)=> {
        const button = document.createElement("button");
        button.textContent=project.nombre;
        button.classList.toggle("selected",project.id === selectedId);
        button.addEventListener("click", () => onSelect(project.id));
        nav.append(button)
    })
}