'use strict';
var manejarEnvioNombre = function (evento) {
    var nombre = campoNombre.value.trim();
    var error = validarNombreJugador(nombre);
    evento.preventDefault();
    if (error !== '') {
        mostrarErrorNombre(error);
        return;
    }
    ocultarErrorNombre();
    guardarNombreJugador(nombre);
    ocultarModalInicio();
    iniciarPartida();
};
var manejarSeleccionJugador = function (jugador) {
    campoBusqueda.value = jugador.name;
    campoBusqueda.focus();
};
var iniciarAplicacion = function () {
    inicializarModales();
    inicializarAutocompletado(manejarSeleccionJugador);
    inicializarJuego();
    formularioInicio.addEventListener('submit', manejarEnvioNombre);
    mostrarModalInicio();
};
document.addEventListener('DOMContentLoaded', iniciarAplicacion);
