const tiposDeEntrada = [
  { tipo: "General", precio: 3000 },
  { tipo: "Campo VIP", precio: 7000 },
  { tipo: "Platea Preferencial", precio: 6000 },
  { tipo: "Platea Alta", precio: 4000 },
  { tipo: "Premium", precio: 10000 },
];

const calcularTotal = (precioUnitario, cantidad) => {
  let total = precioUnitario * cantidad;
  if (cantidad > 5) {
    total -= total * 0.15;
  }
  return total;
};

const iniciarSimulador = () => {
  let mensaje = "¿Qué tipo de entrada querés comprar?\n";

  for (let i = 0; i < tiposDeEntrada.length; i++) {
    mensaje += (i + 1) + ". " + tiposDeEntrada[i].tipo + " - $" + tiposDeEntrada[i].precio + "\n";
  }

  let eleccion = parseInt(prompt(mensaje));

  if (eleccion >= 1 && eleccion <= tiposDeEntrada.length) {
    const entradaElegida = tiposDeEntrada[eleccion - 1];

    let cantidad = parseInt(prompt("Cuántas entradas de " + entradaElegida.tipo + " querés comprar?"));

    if (cantidad < 1 || isNaN(cantidad)) {
      alert("Por favor, ingresá un valor válido.");
      return iniciarSimulador();
    } else {
      let total = calcularTotal(entradaElegida.precio, cantidad);

      if (cantidad > 5) {
        alert("¡Tenés un 15% de descuento!\nPrecio con descuento: $" + total);
      } else {
        alert("Precio total: $" + total);
      }

      confirmarCompra(entradaElegida.tipo, total, cantidad);
    }
  } else {
    alert("Opción inválida. Por favor, recargá e intentá de nuevo.");
  }
};

const confirmarCompra = (eleccion, precio, cantidad) => {
  let respuesta = prompt("¿Querés finalizar la compra? Escribí 'Sí' o 'No'");

  if (respuesta.toLowerCase() === "si" || respuesta.toLowerCase() === "sí") {
    alert(
      "¡Compra confirmada!\nEntrada: " + eleccion +
      "\nCantidad de entradas: " + cantidad +
      "\nPrecio: $" + precio
    );
  } else if (respuesta.toLowerCase() === "no" || respuesta.toLowerCase() === "n") {
    let seguir = prompt("¿Querés seguir comprando o salir del simulador? (Escribí 'Seguir' o 'Salir')");

    if (seguir.toLowerCase() === "seguir") {
      alert("Entendido, aquí están las entradas.");
      iniciarSimulador();
    } else if (seguir.toLowerCase() === "salir") {
      alert("Gracias por visitar nuestro sitio. ¡Hasta la próxima!");
    } else {
      alert("Opción no válida. Recargá la página para volver a empezar.");
    }
  } else {
    alert("Respuesta no válida. Por favor, escribí 'Sí' o 'No'.");
  }
};

iniciarSimulador();