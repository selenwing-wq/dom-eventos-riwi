
const contrasena = document.getElementById("contrasena");
const resultado = document.getElementById("resultado");

contrasena.addEventListener("input", function() {
    const valor = contrasena.value;
    const longitud = valor.length;

    if (longitud === 0) {
        resultado.textContent = "Tu nivel de seguridad aparecerá aquí.";
        resultado.style.color = "black";
    } else if (longitud < 6) {
        resultado.textContent = "Contraseña corta";
        resultado.style.color = "red";
    } else if (longitud <= 9) {
        resultado.textContent = "Contraseña aceptable";
        resultado.style.color = "orange";
    } else {
        resultado.textContent = "Contraseña fuerte";
        resultado.style.color = "green";
    }
});
