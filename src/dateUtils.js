import {format, isValid, parseISO, isToday, isPast} from "date-fns";
import { es } from "date-fns/locale";

function parsearFecha(valor){
    if(!valor) return null;
    const fecha = typeof valor === "string" ? parseISO(valor) : new Date (valor);
    return isValid(fecha) ? fecha : null;
}


export function formatDueDate(valor){
    if(!valor) return "Sin fecha";
    const fecha = parsearFecha(valor);
    if(!fecha) return "Fecha invalida";
    return format(fecha, "dd MMM yyyy", {locale: es});
    
}

export function estadoFecha(valor){
    if(!valor) return "sin-fecha";
    const fecha = parsearFecha(valor);
   
    if(!fecha)return "invalida";
    if(isToday(fecha)) return "hoy";
    if(isPast(fecha)) return "vencida";
    return "futura";
}
  