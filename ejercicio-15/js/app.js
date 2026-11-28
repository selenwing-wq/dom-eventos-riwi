
const tarea = document.getElementById("tarea");
const prioridad = document.getElementById("prioridad");
const btnAgregar = document.getElementById("btnAgregar");
const listaTareas = document.getElementById("listaTareas");
const pendientes = document.getElementById("pendientes");
const mensaje = document.getElementById("mensaje");

let cantidadPendientes = 0;

btnAgregar.addEventListener("click", function() {
    const nombreTarea = tarea.value.trim();
    const nivelPrioridad = prioridad.value;

    if (nombreTarea === "") {
        mensaje.textContent = "Escribe una tarea antes de agregarla.";
        return;
    }

    const elemento = document.createElement("li");

    const informacion = document.createElement("span");
    informacion.classList.add("info-tarea");
    informacion.textContent = `${nombreTarea} - Prioridad: ${nivelPrioridad}`;

    const btnCompletar = document.createElement("button");
    btnCompletar.textContent = "Completar";

    const btnEliminar = document.createElement("button");
    btnEliminar.textContent = "Eliminar";
    btnEliminar.classList.add("btnEliminar");

    elemento.appendChild(informacion);
    elemento.appendChild(btnCompletar);
    elemento.appendChild(btnEliminar);

    listaTareas.appendChild(elemento);

    cantidadPendientes++;
    actualizarContador();

    btnCompletar.addEventListener("click", function() {
        if (!informacion.classList.contains("completada")) {
            informacion.classList.add("completada");
            btnCompletar.textContent = "Completada";
            btnCompletar.disabled = true;

            cantidadPendientes--;
            actualizarContador();
        }
    });

    btnEliminar.addEventListener("click", function() {
        if (!informacion.classList.contains("completada")) {
            cantidadPendientes--;
        }

        elemento.remove();
        actualizarContador();
    });

    tarea.value = "";
    mensaje.textContent = "";
    tarea.focus();
});

function actualizarContador() {
    pendientes.textContent = cantidadPendientes;
}
