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
var iniciarAplicacion = function () {
    inicializarModales();
    inicializarJuego();
    formularioInicio.addEventListener('submit', manejarEnvioNombre);
    mostrarModalInicio();
};
document.addEventListener('DOMContentLoaded', iniciarAplicacion);
