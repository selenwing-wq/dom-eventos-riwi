
const nombre = document.getElementById("nombre");
const profesion = document.getElementById("profesion");
const foto = document.getElementById("foto");

const nombrePerfil = document.getElementById("nombrePerfil");
const profesionPerfil = document.getElementById("profesionPerfil");
const imagenPerfil = document.getElementById("imagenPerfil");

nombre.addEventListener("input", function() {
    nombrePerfil.textContent = nombre.value || "Tu nombre";
});

profesion.addEventListener("input", function() {
    profesionPerfil.textContent = profesion.value || "Tu profesión";
});

foto.addEventListener("input", function() {
    if (foto.value.trim() !== "") {
        imagenPerfil.src = foto.value.trim();
    } else {
        imagenPerfil.src = "https://via.placeholder.com/150";
    }
});
