'use strict';
var MINIMO_LETRAS_NOMBRE = 3;
var nombreJugador = '';
var elementoNombreJugador;
var validarNombreJugador = function (nombre) {
    var cantidadLetras;
    if (nombre === '') {
        return 'Ingresá tu nombre para empezar.';
    }
    if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ ]+$/.test(nombre)) {
        return 'El nombre solo puede tener letras y espacios.';
    }
    cantidadLetras = nombre.replace(/ /g, '').length;
    if (cantidadLetras < MINIMO_LETRAS_NOMBRE) {
        return 'El nombre debe tener al menos ' + MINIMO_LETRAS_NOMBRE + ' letras.';
    }
    return '';
};
var guardarNombreJugador = function (nombre) {
    nombreJugador = nombre;
    elementoNombreJugador.textContent = nombre;
};
var inicializarJuego = function () {
    elementoNombreJugador = document.getElementById('nombre-jugador');
};
