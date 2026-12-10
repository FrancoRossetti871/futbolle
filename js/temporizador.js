'use strict';
// Reloj de la partida, desde el primer intento hasta el final.
var elementoTemporizador;
var intervaloTemporizador = null;
var tiempoInicio = 0;
var segundosTranscurridos = 0;
var formatearTiempo = function (segundos) {
    var minutos = Math.floor(segundos / 60);
    var resto = segundos % 60;
    return ('0' + minutos).slice(-2) + ':' + ('0' + resto).slice(-2);
};
// Se calcula con la hora de inicio para que el reloj no se atrase.
var actualizarTemporizador = function () {
    segundosTranscurridos = Math.floor((Date.now() - tiempoInicio) / 1000);
    elementoTemporizador.textContent = formatearTiempo(segundosTranscurridos);
};
var iniciarTemporizador = function () {
    if (intervaloTemporizador !== null) {
        return;
    }
    tiempoInicio = Date.now();
    actualizarTemporizador();
    intervaloTemporizador = setInterval(actualizarTemporizador, 1000);
};
var detenerTemporizador = function () {
    if (intervaloTemporizador === null) {
        return;
    }
    clearInterval(intervaloTemporizador);
    intervaloTemporizador = null;
    actualizarTemporizador();
};
var reiniciarTemporizador = function () {
    if (intervaloTemporizador !== null) {
        clearInterval(intervaloTemporizador);
        intervaloTemporizador = null;
    }
    segundosTranscurridos = 0;
    elementoTemporizador.textContent = formatearTiempo(0);
};
var inicializarTemporizador = function () {
    elementoTemporizador = document.getElementById('temporizador');
};
