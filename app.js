const formulario = document.getElementById("productoForm");
const tabla = document.getElementById("tablaProductos");
const buscador = document.getElementById("buscar");

let productos = JSON.parse(localStorage.getItem("productos")) || [];

mostrarProductos();

formulario.addEventListener("submit", guardarProducto);

function guardarProducto(e) {

    e.preventDefault();

    const id = document.getElementById("productoId").value;

    const producto = {
        id: id || Date.now(),
        nombre: document.getElementById("nombre").value,
        categoria: document.getElementById("categoria").value,
        precio: Number(document.getElementById("precio").value),
        cantidad: Number(document.getElementById("cantidad").value),
        unidad: document.getElementById("unidad").value,
        fecha: document.getElementById("fecha").value,
        descripcion: document.getElementById("descripcion").value
    };

    if(producto.precio < 0 || producto.cantidad < 0){
        alert("Precio y cantidad deben ser positivos");
        return;
    }

    if(id){

        const index = productos.findIndex(
            p => p.id == id
        );

        productos[index] = producto;

        alert("Producto actualizado correctamente");

    }else{

        productos.push(producto);

        alert("Producto agregado correctamente");
    }

    guardarLocalStorage();
    formulario.reset();

    document.getElementById("productoId").value = "";

    mostrarProductos();
}

function mostrarProductos(lista = productos){

    tabla.innerHTML = "";

    lista.forEach(producto => {

        tabla.innerHTML += `
        <tr>

            <td>${producto.nombre}</td>

            <td>${producto.categoria}</td>

            <td>$${producto.precio.toLocaleString()}</td>

            <td>${producto.cantidad}</td>

            <td>${producto.unidad}</td>

            <td>

                <button
                class="btn-editar"
                onclick="editarProducto(${producto.id})">
                Editar
                </button>

                <button
                class="btn-eliminar"
                onclick="eliminarProducto(${producto.id})">
                Eliminar
                </button>

            </td>

        </tr>
        `;
    });

    actualizarEstadisticas();
}

function editarProducto(id){

    const producto = productos.find(
        p => p.id == id
    );

    document.getElementById("productoId").value = producto.id;
    document.getElementById("nombre").value = producto.nombre;
    document.getElementById("categoria").value = producto.categoria;
    document.getElementById("precio").value = producto.precio;
    document.getElementById("cantidad").value = producto.cantidad;
    document.getElementById("unidad").value = producto.unidad;
    document.getElementById("fecha").value = producto.fecha;
    document.getElementById("descripcion").value = producto.descripcion;

    window.scrollTo({
        top:0,
        behavior:"smooth"
    });
}

function eliminarProducto(id){

    const confirmar = confirm(
        "¿Desea eliminar este producto?"
    );

    if(!confirmar) return;

    productos = productos.filter(
        p => p.id != id
    );

    guardarLocalStorage();

    mostrarProductos();

    alert("Producto eliminado");
}

function guardarLocalStorage(){

    localStorage.setItem(
        "productos",
        JSON.stringify(productos)
    );
}

function actualizarEstadisticas(){

    document.getElementById("totalProductos")
    .textContent = productos.length;

    let total = 0;

    productos.forEach(producto => {

        total += producto.precio *
                 producto.cantidad;

    });

    document.getElementById("valorInventario")
    .textContent =
    "$" + total.toLocaleString();
}

buscador.addEventListener("keyup", () => {

    const texto = buscador.value.toLowerCase();

    const filtrados = productos.filter(producto =>
        producto.nombre.toLowerCase().includes(texto) ||
        producto.categoria.toLowerCase().includes(texto)
    );

    mostrarProductos(filtrados);

});