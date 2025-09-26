// Selección de elementos
const formReserva = document.getElementById("form-reserva");
const listaReservas = document.getElementById("lista-reservas");

// Array de reservas (carga desde localStorage si existe)
let reservas = JSON.parse(localStorage.getItem("reservas")) || [];

// Función para mostrar reservas
function mostrarReservas() {
    listaReservas.innerHTML = "";
    reservas.forEach((reserva, index) => {
        const div = document.createElement("div");
        div.className = "reserva";
        div.innerHTML = `
            <span>${reserva.nombre} - ${reserva.fecha} - ${reserva.personas} personas</span>
            <button onclick="eliminarReserva(${index})">Eliminar</button>
        `;
        listaReservas.appendChild(div);
    });
}

// Función para agregar reserva
formReserva.addEventListener("submit", (e) => {
    e.preventDefault();
    const nombre = document.getElementById("nombre").value;
    const fecha = document.getElementById("fecha").value;
    const personas = Number(document.getElementById("personas").value);

    // Crear objeto reserva
    const nuevaReserva = { nombre, fecha, personas };
    reservas.push(nuevaReserva);

    // Guardar en localStorage
    guardarReservas();

    // Actualizar DOM
    mostrarReservas();

    // Limpiar formulario
    formReserva.reset();
});

// Función para eliminar reserva
function eliminarReserva(index) {
    reservas.splice(index, 1);
    guardarReservas();
    mostrarReservas();
}

// Guardar reservas en localStorage
function guardarReservas() {
    localStorage.setItem("reservas", JSON.stringify(reservas));
}

// Inicializar
mostrarReservas();
