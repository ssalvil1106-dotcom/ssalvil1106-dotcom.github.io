// Guarda en "fotos" todas las imágenes que hay dentro de la galería
const fotos = document.querySelectorAll(".galeria img");

// Recorre las imágenes una a una
fotos.forEach(function (foto) {
  // Cuando se hace clic en una imagen se ejecuta esta función
  foto.addEventListener("click", function () {
    // toggle pone la clase "grande" en la figure, y si ya la tiene, la quita
    foto.parentElement.classList.toggle("grande");
  });
});
