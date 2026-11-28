
const peso = document.getElementById("peso");
const estatura = document.getElementById("estatura");
const btnCalcular = document.getElementById("btnCalcular");
const resultado = document.getElementById("resultado");

btnCalcular.addEventListener("click", function() {
    const valorPeso = Number(peso.value);
    const valorEstatura = Number(estatura.value);

    if (peso.value === "" || estatura.value === "") {
        resultado.textContent = "Completa todos los campos.";
        resultado.style.color = "red";
        return;
    }

    if (valorPeso <= 0 || valorEstatura <= 0) {
        resultado.textContent = "Ingresa valores mayores que cero.";
        resultado.style.color = "red";
        return;
    }

    const imc = valorPeso / (valorEstatura * valorEstatura);

    resultado.textContent = `Tu IMC es ${imc.toFixed(2)}`;
    resultado.style.color = "#1e7a4f";
});
