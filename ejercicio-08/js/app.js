
const producto = document.getElementById("producto");
const btnAgregar = document.getElementById("btnAgregar");
const listaCompras = document.getElementById("listaCompras");
const mensaje = document.getElementById("mensaje");

btnAgregar.addEventListener("click", function() {
    const nombreProducto = producto.value.trim();

    if (nombreProducto === "") {
        mensaje.textContent = "Escribe un producto antes de agregarlo.";
        return;
    }

    const nuevoProducto = document.createElement("li");

    nuevoProducto.textContent = nombreProducto;

    listaCompras.appendChild(nuevoProducto);

    producto.value = "";
    mensaje.textContent = "";
    producto.focus();
});
