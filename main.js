let tiposDeEntradas = [];
let carrito = [];

const selectEntrada = document.getElementById("tipoEntrada");
const inputCantidad = document.getElementById("cantidad");
const btnCarrito = document.getElementById("carritoBtn");
const contenedorCarrito = document.getElementById("contenedor-carrito");
const btnConfirmar = document.getElementById("confirmarBtn");


const cargarEntradas = async () => {
    try {
        const response = await fetch("entradas.json");
        tiposDeEntradas = await response.json();
        mostrarEntradas(tiposDeEntradas);
    } catch (error) {
        console.error("Error al cargar entradas:", error);
        Swal.fire("Error", "No se pudieron cargar las entradas.", "error");
    }
};
cargarEntradas();

function cargarCarrito() {
    const carritoGuardado = localStorage.getItem("carrito");
    if (carritoGuardado) carrito = JSON.parse(carritoGuardado);
}
cargarCarrito();

function guardarCarrito() {
    localStorage.setItem("carrito", JSON.stringify(carrito));
}

function mostrarEntradas(tipos) {
    tipos.forEach((entrada, index) => {
        const option = document.createElement("option");
        option.value = index;
        option.textContent = `${entrada.tipo} -- $${entrada.precio}`;
        selectEntrada.appendChild(option);
    });
}

function agregarAlCarrito() {
    const indice = selectEntrada.value;
    const cantidad = parseInt(inputCantidad.value);

    if (cantidad < 1 || cantidad === 0) {
        Swal.fire('Cantidad inválida', 'Debes ingresar al menos 1 entrada.', 'error');
        return;
    }

    const entradaElegida = tiposDeEntradas[indice];

    const entradaExistente = carrito.find(e => e.tipo === entradaElegida.tipo);
    if (entradaExistente) {
        entradaExistente.cantidad += cantidad;
    } else {
        carrito.push({ ...entradaElegida, cantidad });
    }

    guardarCarrito();
    renderizarCarrito();

    Swal.fire('¡Entrada agregada!', `${cantidad} x ${entradaElegida.tipo} al carrito.`, 'success');
}

function renderizarCarrito() {
    contenedorCarrito.innerHTML = "";
    carrito.forEach(entrada => {
        const div = document.createElement("div");
        div.classList.add("entrada-carrito");

        const tipo = document.createElement("span");
        tipo.textContent = entrada.tipo;

        const cantidad = document.createElement("span");
        cantidad.textContent = `x${entrada.cantidad}`;

        const subtotal = document.createElement("span");
        subtotal.textContent = `$${entrada.precio * entrada.cantidad}`;

        const btnAgregar = document.createElement("button");
        btnAgregar.textContent = "+";
        btnAgregar.addEventListener("click", () => cambiarCantidad(entrada.tipo, 1));

        const btnQuitar = document.createElement("button");
        btnQuitar.textContent = "-";
        btnQuitar.addEventListener("click", () => cambiarCantidad(entrada.tipo, -1));

        const btnEliminar = document.createElement("button");
        btnEliminar.textContent = "X";
        btnEliminar.addEventListener("click", () => eliminarEntrada(entrada.tipo));

        div.append(tipo, cantidad, subtotal, btnAgregar, btnQuitar, btnEliminar);
        contenedorCarrito.appendChild(div);
    });

    if (carrito.length > 0) {
        const total = carrito.reduce((acc, e) => acc + e.precio * e.cantidad, 0);
        const totalElemento = document.createElement("p");
        totalElemento.classList.add("total-carrito");
        totalElemento.textContent = `Total: $${total}`;
        contenedorCarrito.appendChild(totalElemento);
    }
}

function cambiarCantidad(tipo, cambio) {
    const entrada = carrito.find(e => e.tipo === tipo);
    if (!entrada) return;
    entrada.cantidad += cambio;
    if (entrada.cantidad < 1) entrada.cantidad = 1;
    guardarCarrito();
    renderizarCarrito();
}

function eliminarEntrada(tipo) {
    carrito = carrito.filter(e => e.tipo !== tipo);
    guardarCarrito();
    renderizarCarrito();
}

btnConfirmar.addEventListener("click", () => {
    if (carrito.length === 0) {
        Swal.fire("Aviso", "El carrito está vacío.", "warning");
        return;
    }
    carrito = [];
    localStorage.removeItem("carrito");
    renderizarCarrito();
    Swal.fire("Compra confirmada", "¡Gracias por tu compra!", "success");
});

btnCarrito.addEventListener("click", agregarAlCarrito);

renderizarCarrito();
