// 1. Variables y Arreglo Global
// Intentamos recuperar la lista del LocalStorage al iniciar
// Si no hay nada, inicializamos con un arreglo vacío.
let fila = JSON.parse(localStorage.getItem("turnos")) || [];

// 2. Selección de elementos
const input = document.getElementById("nombreCliente");
const panel = document.getElementById("panelEntrada");
const lista = document.getElementById("listaEspera");
const visor = document.querySelector("#nombreAtendido");
const contadorTurnos = document.getElementById("contadorTurnos");

// Botones
const botonAnotar = document.getElementById("btnAnotar");
const botonAtender = document.getElementById("btnAtender");
const botonReiniciar = document.getElementById("btnReiniciar");
const botonPausa = document.getElementById("btnPausa");

// FUNCIÓN ACTUALIZAR LISTA
function actualizarLista() {
  lista.innerHTML = "";

  for (let nombre of fila) {
    let item = document.createElement("li");
    item.textContent = nombre;
    lista.appendChild(item);
  }

  if (contadorTurnos) {
    const texto = fila.length === 1 ? "1 turno en espera" : `${fila.length} turnos en espera`;
    contadorTurnos.textContent = texto;
  }

  // Guardar en localStorage:
  // Convertimos el arreglo a texto (JSON) y lo guardamos bajo "turnos"
  localStorage.setItem("turnos", JSON.stringify(fila));
}

// FUNCIÓN ANOTAR
botonAnotar.addEventListener("click", function () {
  let nombre = input.value.trim();

  if (nombre != "") {
    if (fila.includes(nombre)) {
      alert("El nombre ya está en la lista");
    } else {
      fila.push(nombre);
      input.value = "";
      actualizarLista();
    }
  }
});

input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    let nombre = input.value.trim();
    if (nombre != "") {
      if (fila.includes(nombre)) {
        alert("El nombre ya está en la lista");
      } else {
        fila.push(nombre);
        input.value = "";
        actualizarLista();
      }
    }
  }
});

// FUNCIÓN ATENDER
botonAtender.addEventListener("click", function () {
  if (fila.length > 0) {
    let siguiente = fila.shift();
    visor.textContent = siguiente;
    actualizarLista();
  }
});

// FUNCIÓN PAUSA
botonPausa.addEventListener("click", function () {
  panel.classList.toggle("pausado");

  if (panel.classList.contains("pausado")) {
    botonPausa.textContent = "Reanudar Entrada";
  } else {
    botonPausa.textContent = "Pausar Entrada";
  }
});

// FUNCIÓN REINICIAR
botonReiniciar.addEventListener("click", function () {
  let confirmar = confirm("¿Estás seguro de que deseas reiniciar el día? Esta acción borrará todos los turnos.");
  if (confirmar) {
    localStorage.removeItem("turnos");
    location.reload();
  }
});