
const numero = document.getElementById("numero");
const btnGenerar = document.getElementById("btnGenerar");
const resultado = document.getElementById("resultado");
const mensaje = document.getElementById("mensaje");

btnGenerar.addEventListener("click", function() {
    const valor = Number(numero.value);

    resultado.innerHTML = "";
    mensaje.textContent = "";

    if (numero.value.trim() === "") {
        mensaje.textContent = "Ingresa un número.";
        return;
    }

    for (let i = 1; i <= 10; i++) {
        const operacion = document.createElement("p");

        operacion.textContent = `${valor} x ${i} = ${valor * i}`;

        resultado.appendChild(operacion);
    }
});
