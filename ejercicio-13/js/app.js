
const imagenPrincipal = document.getElementById("imagenPrincipal");
const tituloImagen = document.getElementById("tituloImagen");
const miniaturas = document.querySelectorAll(".miniatura");

miniaturas.forEach(function(miniatura) {
    miniatura.addEventListener("click", function() {

        imagenPrincipal.src = miniatura.dataset.imagen;
        imagenPrincipal.alt = miniatura.dataset.titulo;

        tituloImagen.textContent = miniatura.dataset.titulo;

        miniaturas.forEach(function(imagen) {
            imagen.classList.remove("activa");
        });

        miniatura.classList.add("activa");
    });
});
