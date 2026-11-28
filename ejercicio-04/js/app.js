
const colores = document.getElementById("colores");
const tarjeta = document.getElementById("tarjeta");

colores.addEventListener("change", function() {
    tarjeta.classList.remove("azul", "verde", "amarillo", "rosa");

    const colorSeleccionado = colores.value;

    if (colorSeleccionado !== "") {
        tarjeta.classList.add(colorSeleccionado);
    }
});
