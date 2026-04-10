// 🔥 PEGA TU URL AQUÍ
const API = "https://69d8be3a0576c9388259ecc4.mockapi.io/productos";

// 🔹 GET
function getProductos() {
    fetch(API)
    .then(res => res.json())
    .then(data => {
        let tabla = document.getElementById("tabla");
        tabla.innerHTML = "";

        data.forEach(p => {
            tabla.innerHTML += `
                <tr onclick="cargarDatos('${p.id}','${p.referencia}','${p.nombre}','${p.precio}','${p.stock}','${p.estado}')">
                    <td>${p.id}</td>
                    <td>${p.referencia}</td>
                    <td>${p.nombre}</td>
                    <td>$${p.precio}</td>
                    <td>${p.stock}</td>
                    <td>${p.estado}</td>
                </tr>
            `;
        });
    });
}

// 🔹 POST
function postProducto() {
    let producto = obtenerDatos();

    fetch(API, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(producto)
    })
    .then(() => {
        alert("Producto creado");
        limpiar();
        getProductos();
    });
}

// 🔹 PUT
function putProducto() {
    let id = document.getElementById("id").value;
    let producto = obtenerDatos();

    fetch('${API}/${id}', {
        method: "PUT",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(producto)
    })
    .then(() => {
        alert("Producto actualizado");
        limpiar();
        getProductos();
    });
}

// 🔹 DELETE
function deleteProducto() {
    let id = document.getElementById("id").value;

    fetch('${API}/${id}', {
        method: "DELETE"
    })
    .then(() => {
        alert("Producto eliminado");
        limpiar();
        getProductos();
    });
}

// 🔹 FUNCIONES AUXILIARES
function obtenerDatos() {
    return {
        referencia: document.getElementById("referencia").value,
        nombre: document.getElementById("nombre").value,
        precio: Number(document.getElementById("precio").value),
        stock: Number(document.getElementById("stock").value),
        estado: document.getElementById("estado").value
    };
}

function cargarDatos(id, referencia, nombre, precio, stock, estado) {
    document.getElementById("id").value = id;
    document.getElementById("referencia").value = referencia;
    document.getElementById("nombre").value = nombre;
    document.getElementById("precio").value = precio;
    document.getElementById("stock").value = stock;
    document.getElementById("estado").value = estado;
}

function limpiar() {
    document.getElementById("id").value = "";
    document.getElementById("referencia").value = "";
    document.getElementById("nombre").value = "";
    document.getElementById("precio").value = "";
    document.getElementById("stock").value = "";
    document.getElementById("estado").value = "";
}