import "./styles.css"
import { initStore } from "./logic/store.js";
import { renderApp, selectProject } from "./dom/app.js";
import { configurarFormularios } from "./dom/forms.js";
import { configurarDetalle } from "./dom/detalle.js";


initStore();
configurarFormularios(selectProject);
configurarDetalle(renderApp);   
renderApp();