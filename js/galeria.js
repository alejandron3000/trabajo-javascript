let index = 0;

window.onload = function() {
    let imagenes = document.querySelectorAll(".carrusel img");

    function mostrarImagen(i) {
        imagenes.forEach(img => img.classList.remove("active"));
        imagenes[i].classList.add("active");
    }

    document.querySelector(".der").addEventListener("click", () => {
        index++;
        if (index >= imagenes.length) index = 0;
        mostrarImagen(index);
    });

    document.querySelector(".izq").addEventListener("click", () => {
        index--;
        if (index < 0) index = imagenes.length - 1;
        mostrarImagen(index);
    });

    // automático
    setInterval(() => {
        index++;
        if (index >= imagenes.length) index = 0;
        mostrarImagen(index);
    }, 3000);
};

