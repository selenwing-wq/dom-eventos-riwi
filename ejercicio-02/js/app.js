
let cantidad = 0;

const contador = document.getElementById("contador");
const btnSumar = document.getElementById("btnSumar");
const btnReiniciar = document.getElementById("btnReiniciar");

btnSumar.addEventListener("click", function() {
    cantidad++;

    contador.textContent = cantidad;

    if (cantidad >= 10) {
        contador.classList.add("verde");
    }
});

btnReiniciar.addEventListener("click", function() {
    cantidad = 0;

    contador.textContent = cantidad;
    contador.classList.remove("verde");
});
