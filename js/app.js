const boton = document.getElementById("btn-validar");

boton.addEventListener("click", function () {

    const producto = document.getElementById("producto").value.trim();
    const cantidadTexto = document.getElementById("cantidad").value;
    const unidad = document.getElementById("unidad").value.trim();
    const dia = document.getElementById("dia").value.trim();
    const responsable = document.getElementById("responsable").value.trim();

    const resultado = document.getElementById("resultado");

    resultado.className = "";
    resultado.innerHTML = "";

    if (
        producto === "" ||
        cantidadTexto === "" ||
        unidad === "" ||
        dia === "" ||
        responsable === ""
    ) {

        resultado.classList.add("error");

        resultado.innerHTML = `
            <strong>Error:</strong> Todos los campos son obligatorios.
        `;

        return;
    }

    const cantidad = Number(cantidadTexto);

    if (isNaN(cantidad)) {

        resultado.classList.add("error");

        resultado.innerHTML = `
            <strong>Error:</strong> La cantidad debe ser numérica.
        `;

        return;
    }

    if (cantidad < 0) {

        resultado.classList.add("advertencia");

        resultado.innerHTML = `
            <strong>Advertencia:</strong> La cantidad no puede ser negativa.
        `;

        return;
    }

    if (cantidad > 1000) {

        resultado.classList.add("advertencia");

        resultado.innerHTML = `
            <strong>Advertencia:</strong> La cantidad parece demasiado alta.
        `;

        return;
    }

    resultado.classList.add("exito");

    resultado.innerHTML = `
        <h3>Registro válido</h3>

        <p><strong>Producto:</strong> ${producto}</p>

        <p><strong>Cantidad:</strong> ${cantidad} ${unidad}</p>

        <p><strong>Día:</strong> ${dia}</p>

        <p><strong>Responsable:</strong> ${responsable}</p>
    `;
});