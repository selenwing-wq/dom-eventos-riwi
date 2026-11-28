
const texto = document.getElementById("texto");
const vistaPrevia = document.getElementById("vistaPrevia");

texto.addEventListener("input", function() {
    if (texto.value === "") {
        vistaPrevia.textContent = "Tu texto aparecerá aquí.";
    } else {
        vistaPrevia.textContent = texto.value;
    }
});
