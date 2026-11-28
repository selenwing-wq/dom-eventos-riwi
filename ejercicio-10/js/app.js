
const luzRoja = document.getElementById("luzRoja");
const luzAmarilla = document.getElementById("luzAmarilla");
const luzVerde = document.getElementById("luzVerde");

const btnRojo = document.getElementById("btnRojo");
const btnAmarillo = document.getElementById("btnAmarillo");
const btnVerde = document.getElementById("btnVerde");

const mensaje = document.getElementById("mensaje");

function apagarLuces() {
    luzRoja.classList.remove("encendida");
    luzAmarilla.classList.remove("encendida");
    luzVerde.classList.remove("encendida");
}

btnRojo.addEventListener("click", function() {
    apagarLuces();
    luzRoja.classList.add("encendida");
    mensaje.textContent = "Alto: luz roja encendida.";
});

btnAmarillo.addEventListener("click", function() {
    apagarLuces();
    luzAmarilla.classList.add("encendida");
    mensaje.textContent = "Precaución: luz amarilla encendida.";
});

btnVerde.addEventListener("click", function() {
    apagarLuces();
    luzVerde.classList.add("encendida");
    mensaje.textContent = "Avanzar: luz verde encendida.";
});
