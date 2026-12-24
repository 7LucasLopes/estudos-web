import { hoursLoad } from "../form/hours-load";

// Seleciona o input de data.
const selectedDate = document.getElementById("date")

export function schedulesDay() {
    // Renderiza as horas disponíveis

    const date = selectedDate.value

    hoursLoad({ date })
}