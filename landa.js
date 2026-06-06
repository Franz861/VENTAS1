let totalGeneral = 0;
let cantidadProductos = 0;

function agregarProducto() {
    let producto = document.getElementById("producto").value;
    let cantidad = Number(document.getElementById("cantidad").value);
    let precio = Number(document.getElementById("precio").value);

    let subtotal = cantidad * precio;

    totalGeneral += subtotal;
    cantidadProductos++;

    let fila = document.createElement("tr");

    fila.innerHTML = `
        <td>${producto}</td>
        <td>${cantidad}</td>
        <td>${precio}</td>
        <td>${subtotal}</td>
    `;

    document.getElementById("tablaProductos").appendChild(fila);

    document.getElementById("total").textContent = totalGeneral;
    document.getElementById("contador").textContent = cantidadProductos;

    document.getElementById("producto").value = "";
    document.getElementById("cantidad").value = "";
    document.getElementById("precio").value = "";
}

document.getElementById("agregar").addEventListener("click", agregarProducto);