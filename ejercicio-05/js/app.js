
const tarea = document.getElementById("tarea");
const resultado = document.getElementById("resultado");

tarea.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        const textoTarea = tarea.value.trim();

        if (textoTarea !== "") {
            resultado.textContent = `Nueva tarea: ${textoTarea}`;
            tarea.value = "";
        } else {
            resultado.textContent = "Escribe una tarea primero.";
        }
    }
});
