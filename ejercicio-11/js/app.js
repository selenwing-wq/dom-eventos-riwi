
const formulario = document.getElementById("formulario");
const nombre = document.getElementById("nombre");
const correo = document.getElementById("correo");
const edad = document.getElementById("edad");
const mensaje = document.getElementById("mensaje");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const valorNombre = nombre.value.trim();
    const valorCorreo = correo.value.trim();
    const valorEdad = Number(edad.value);

    if (valorNombre === "" || valorCorreo === "" || edad.value === "") {
        mensaje.textContent = "Todos los campos son obligatorios.";
        mensaje.style.color = "red";
        return;
    }

    if (!valorCorreo.includes("@")) {
        mensaje.textContent = "Ingresa un correo válido.";
        mensaje.style.color = "red";
        return;
    }

    if (valorEdad < 18 || valorEdad <= 0) {
        mensaje.textContent = "Debes tener 18 años o más para registrarte.";
        mensaje.style.color = "red";
        return;
    }

    mensaje.textContent = `¡Registro exitoso! Bienvenido, ${valorNombre}.`;
    mensaje.style.color = "green";

    formulario.reset();
});
