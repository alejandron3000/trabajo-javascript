let formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function(e) {
    e.preventDefault();

    let telefono = document.getElementById("telefono").value;

    if (!/^[0-9]{9}$/.test(telefono)) {
        alert("El teléfono debe tener 9 números");
        return;
    }

    alert("Presupuesto enviado correctamente");

    formulario.reset();
});
