export function renderProjects (projects, selectedId, onSelect){
    const nav = document.getElementById("projects-nav");
    nav.textContent = "";

    const title = document.createElement("h2");
    title.textContent= "Projects";
    nav.append(title);

    projects.forEach((project)=> {
        const button = document.createElement("button");
        button.textContent=project.name;
        button.classList.toggle("selected",project.id === selectedId);
        button.addEventListener("click", () => onSelect(project.id));
        nav.append(button)
    })
}