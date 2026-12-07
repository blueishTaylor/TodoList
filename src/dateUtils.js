import {format, isValid, parseISO} from "date-fns";
import { es } from "date-fns/locale/es";

export function formatDueDate(dateValue){
    if(!dateValue){
        return "Sin fecha";
    }
    const parsedDate = 
        typeof dateValue === "string" ? parseISO(dateValue) : new Date(dateValue);
    
    if(!isValid(parsedDate)){
        return "Fecha invalida";
    }
    return format(parsedDate, "dd MM yyyy", {locale: es});

}