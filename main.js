const tiposDeEntrada = [
  { tipo: "General", precio: 3000 },
  { tipo: "Campo VIP", precio: 7000 },
  { tipo: "Platea Preferencial", precio: 6000 },
  { tipo: "Platea Alta", precio: 4000 },
  { tipo: "Premium", precio: 10000 },
];

let carrito = [];

function cargarCarrito() {
  const carritoGuardado = localStorage.getItem("carrito");
  if (carritoGuardado) {
    carrito = JSON.parse(carritoGuardado);
  }
}
cargarCarrito();

function guardarCarrito() {
  localStorage.setItem("carrito", JSON.stringify(carrito));
}

const select = document.getElementById("tipoEntrada");

tiposDeEntrada.forEach((entrada, index)=>{
  const option = document.createElement("option")
  option.value = index;
  option.textContent = `${entrada.tipo} -- $${entrada.precio}`
  select.appendChild(option)
})

function agregarAlCarrito(){
  const indice = document.getElementById("tipoEntrada").value;
  const cantidad = parseInt(document.getElementById("cantidad").value)
  const entradaElegida = tiposDeEntrada[indice]

  const entradaEnCarrito = carrito.find(entrada => entrada.tipo === entradaElegida.tipo)

  if(entradaEnCarrito){
    entradaEnCarrito.cantidad += cantidad
  }else{
    carrito.push({...entradaElegida, cantidad})
  }
  guardarCarrito(); 
  renderizarCarrito()
}

const contenedorCarrito = document.getElementById("contenedor-carrito");

function renderizarCarrito() {
    contenedorCarrito.innerHTML = "";
    carrito.forEach(entrada => {
        const div = document.createElement("div");
        div.classList.add("entrada-carrito");

        const tipo = document.createElement("span");
        tipo.classList.add("tipo-entrada");
        tipo.textContent = entrada.tipo;

        const cantidad = document.createElement("span");
        cantidad.classList.add("cantidad-entrada");
        cantidad.textContent = `x${entrada.cantidad}`;

        const subtotal = document.createElement("span");
        subtotal.classList.add("subtotal-entrada");
        subtotal.textContent = `$${entrada.precio * entrada.cantidad}`;

        const btnAgregar = document.createElement("button");
        btnAgregar.classList.add("btn-carrito");
        btnAgregar.textContent = "+";
        btnAgregar.addEventListener("click", () => cambiarCantidad(entrada.tipo, 1));

        const btnQuitar = document.createElement("button");
        btnQuitar.classList.add("btn-carrito");
        btnQuitar.textContent = "-";
        btnQuitar.addEventListener("click", () => cambiarCantidad(entrada.tipo, -1));

        const btnEliminar = document.createElement("button");
        btnEliminar.classList.add("btn-carrito");
        btnEliminar.textContent = "X";
        btnEliminar.addEventListener("click", () => eliminarEntrada(entrada.tipo))

        div.appendChild(tipo);
        div.appendChild(cantidad);
        div.appendChild(subtotal);
        div.appendChild(btnAgregar);
        div.appendChild(btnQuitar);
        div.appendChild(btnEliminar);

        contenedorCarrito.appendChild(div);
    });
        if (carrito.length > 0) {
        const total = carrito.reduce(
            (acc, entrada) => acc + entrada.precio * entrada.cantidad,
            0
        );
        const totalElemento = document.createElement("p");
        totalElemento.classList.add("total-carrito");
        totalElemento.textContent = `Total: $${total}`;
        contenedorCarrito.appendChild(totalElemento);
    }
}


function eliminarEntrada(tipo){
  carrito = carrito.filter(entrada => entrada.tipo != tipo)
  guardarCarrito(); 
  renderizarCarrito()
}

function cambiarCantidad(tipo, cambio){
  const entrada = carrito.find(entrada => entrada.tipo === tipo)
  if (!entrada) return;

  entrada.cantidad += cambio;

  if(entrada.cantidad < 1){
    entrada.cantidad = 1
  }
  guardarCarrito(); 
  renderizarCarrito()
}

const btnCarrito = document.getElementById("carritoBtn")
btnCarrito.addEventListener("click", agregarAlCarrito)

renderizarCarrito();

document.getElementById("confirmarBtn").addEventListener("click", () => {
  if (carrito.length === 0) {
    document.getElementById("mensaje").textContent = "El carrito esta vacío.";
    return;
  }
  localStorage.removeItem("carrito");
  carrito = [];
  renderizarCarrito();
  document.getElementById("mensaje").textContent = "✅ Compra confirmada. ¡Gracias!";
});