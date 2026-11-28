
const presupuesto = document.getElementById("presupuesto");
const gasto = document.getElementById("gasto");
const btnAgregar = document.getElementById("btnAgregar");

const totalPresupuesto = document.getElementById("totalPresupuesto");
const totalGastos = document.getElementById("totalGastos");
const restante = document.getElementById("restante");

const listaGastos = document.getElementById("listaGastos");
const mensaje = document.getElementById("mensaje");

let presupuestoInicial = 0;
let sumaGastos = 0;

presupuesto.addEventListener("input", function() {
    presupuestoInicial = Number(presupuesto.value);

    actualizarResumen();
});

btnAgregar.addEventListener("click", function() {
    const valorGasto = Number(gasto.value);

    if (presupuesto.value === "" || presupuestoInicial <= 0) {
        mensaje.textContent = "Ingresa primero un presupuesto válido.";
        return;
    }

    if (gasto.value === "" || valorGasto <= 0) {
        mensaje.textContent = "Ingresa un gasto mayor que cero.";
        return;
    }

    sumaGastos += valorGasto;

    const nuevoGasto = document.createElement("li");
    nuevoGasto.textContent = `$${valorGasto.toLocaleString("es-CO")}`;

    listaGastos.appendChild(nuevoGasto);

    gasto.value = "";
    mensaje.textContent = "";

    actualizarResumen();
});

function actualizarResumen() {
    totalPresupuesto.textContent = `$${presupuestoInicial.toLocaleString("es-CO")}`;
    totalGastos.textContent = `$${sumaGastos.toLocaleString("es-CO")}`;
    restante.textContent = `$${(presupuestoInicial - sumaGastos).toLocaleString("es-CO")}`;
}
