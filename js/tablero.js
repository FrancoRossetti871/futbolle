'use strict';
// Filas y celdas del tablero de intentos.
var tableroIntentos;
var TEXTOS_FLECHA = {
    mayor: 'El jugador secreto tiene un valor mayor',
    menor: 'El jugador secreto tiene un valor menor'
};
var crearCelda = function (texto, resultado) {
    var celda = document.createElement('div');
    var valor = document.createElement('span');
    var flecha;
    celda.className = 'celda';
    valor.className = 'valor-celda';
    valor.textContent = texto;
    celda.appendChild(valor);
    if (resultado === 'acierto') {
        celda.classList.add('celda-acierto');
    } else if (resultado === 'fallo') {
        celda.classList.add('celda-fallo');
    } else if (resultado === 'mayor' || resultado === 'menor') {
        celda.classList.add('celda-fallo');
        flecha = document.createElement('span');
        flecha.className = 'flecha';
        flecha.textContent = resultado === 'mayor' ? '↑' : '↓';
        celda.setAttribute('title', TEXTOS_FLECHA[resultado]);
        celda.appendChild(flecha);
    } else {
        celda.classList.add('celda-jugador');
    }
    return celda;
};
var agregarFilaIntento = function (jugador, comparacion) {
    var fila = document.createElement('div');
    var celdaClub = crearCelda(jugador.club, comparacion.club);
    fila.className = 'fila-intento';
    celdaClub.classList.add('columna-club');
    fila.appendChild(crearCelda(jugador.name, comparacion.jugador));
    fila.appendChild(crearCelda(jugador.nationality, comparacion.nacionalidad));
    fila.appendChild(celdaClub);
    fila.appendChild(crearCelda(jugador.position, comparacion.posicion));
    fila.appendChild(crearCelda(String(jugador.age), comparacion.edad));
    fila.appendChild(crearCelda(String(jugador.overall), comparacion.overall));
    fila.appendChild(crearCelda(jugador.heightCm + ' cm', comparacion.altura));
    tableroIntentos.appendChild(fila);
};
var limpiarTablero = function () {
    tableroIntentos.textContent = '';
};
var inicializarTablero = function () {
    tableroIntentos = document.getElementById('tablero-intentos');
};
