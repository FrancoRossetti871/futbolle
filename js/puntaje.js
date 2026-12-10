'use strict';
// Cálculo del puntaje de cada partida.
var PUNTOS_BASE = {
    facil: 60,
    medio: 80,
    dificil: 100
};
var PUNTOS_POR_INTENTO_EXTRA = 10;
var PUNTAJE_MINIMO_GANADOR = 10;
var calcularBonusTiempo = function (segundos) {
    if (segundos < 60) {
        return 20;
    }
    if (segundos < 120) {
        return 10;
    }
    return 0;
};
var calcularPuntaje = function (gano, dificultad, intentosUsados, segundos) {
    var puntaje;
    if (!gano) {
        return 0;
    }
    puntaje = PUNTOS_BASE[dificultad] - (intentosUsados - 1) * PUNTOS_POR_INTENTO_EXTRA + calcularBonusTiempo(segundos);
    return Math.max(puntaje, PUNTAJE_MINIMO_GANADOR);
};
