
const inputNombre = document.getElementById("nombre");
const botonSaludar = document.getElementById("btnSaludar");
const resultado = document.getElementById("resultado");

botonSaludar.addEventListener("click", function() {
    const nombre = inputNombre.value.trim();

    if (nombre === "") {
        resultado.textContent = "Por favor, escribe tu nombre.";
    } else {
        resultado.textContent = `¡Hola, ${nombre}! Bienvenida.`;
    }
});
