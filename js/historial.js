'use strict';
// Historial de partidas guardado en localStorage.
var CLAVE_HISTORIAL = 'futbolle-historial';
var MAXIMO_PARTIDAS_GUARDADAS = 100;
var modalHistorial;
var selectorOrdenHistorial;
var cuerpoTablaHistorial;
var contenedorTablaHistorial;
var mensajeHistorialVacio;
var leerHistorial = function () {
    var historial;
    try {
        historial = JSON.parse(localStorage.getItem(CLAVE_HISTORIAL));
    } catch (error) {
        historial = null;
    }
    return Array.isArray(historial) ? historial : [];
};
var guardarPartida = function (partida) {
    var historial = leerHistorial();
    historial.push(partida);
    if (historial.length > MAXIMO_PARTIDAS_GUARDADAS) {
        historial = historial.slice(historial.length - MAXIMO_PARTIDAS_GUARDADAS);
    }
    try {
        localStorage.setItem(CLAVE_HISTORIAL, JSON.stringify(historial));
    } catch (error) {
        return;
    }
};
var compararPorFecha = function (partidaA, partidaB) {
    return partidaB.fecha - partidaA.fecha;
};
var compararPorIntentos = function (partidaA, partidaB) {
    if (partidaA.intentos !== partidaB.intentos) {
        return partidaA.intentos - partidaB.intentos;
    }
    return compararPorFecha(partidaA, partidaB);
};
var ordenarHistorial = function (historial, criterio) {
    var copia = historial.slice();
    copia.sort(criterio === 'intentos' ? compararPorIntentos : compararPorFecha);
    return copia;
};
var completarConCero = function (numero) {
    return ('0' + numero).slice(-2);
};
var formatearFecha = function (marcaDeTiempo) {
    var fecha = new Date(marcaDeTiempo);
    return completarConCero(fecha.getDate()) + '/' + completarConCero(fecha.getMonth() + 1) + '/' + fecha.getFullYear() + ' ' + completarConCero(fecha.getHours()) + ':' + completarConCero(fecha.getMinutes());
};
var crearCeldaHistorial = function (texto, claseExtra) {
    var celda = document.createElement('td');
    celda.className = 'celda-historial';
    if (claseExtra) {
        celda.classList.add(claseExtra);
    }
    celda.textContent = texto;
    return celda;
};
var crearFilaHistorial = function (partida) {
    var fila = document.createElement('tr');
    fila.appendChild(crearCeldaHistorial(formatearFecha(partida.fecha)));
    fila.appendChild(crearCeldaHistorial(partida.nombre));
    fila.appendChild(crearCeldaHistorial(NOMBRES_DIFICULTAD[partida.dificultad] || '-'));
    fila.appendChild(crearCeldaHistorial(partida.gano ? 'Ganó' : 'Perdió', partida.gano ? 'resultado-gano' : 'resultado-perdio'));
    fila.appendChild(crearCeldaHistorial(String(partida.intentos)));
    fila.appendChild(crearCeldaHistorial(formatearTiempo(partida.duracion)));
    fila.appendChild(crearCeldaHistorial(typeof partida.puntaje === 'number' ? String(partida.puntaje) : '-'));
    return fila;
};
var mostrarHistorial = function () {
    var partidas = ordenarHistorial(leerHistorial(), selectorOrdenHistorial.value);
    var i;
    cuerpoTablaHistorial.textContent = '';
    if (partidas.length === 0) {
        mensajeHistorialVacio.classList.remove('oculto');
        contenedorTablaHistorial.classList.add('oculto');
        return;
    }
    mensajeHistorialVacio.classList.add('oculto');
    contenedorTablaHistorial.classList.remove('oculto');
    for (i = 0; i < partidas.length; i++) {
        cuerpoTablaHistorial.appendChild(crearFilaHistorial(partidas[i]));
    }
};
var abrirHistorial = function () {
    mostrarHistorial();
    modalHistorial.classList.remove('oculto');
    selectorOrdenHistorial.focus();
};
var cerrarHistorial = function () {
    modalHistorial.classList.add('oculto');
};
var cerrarHistorialConEscape = function (evento) {
    if (evento.key === 'Escape' && !modalHistorial.classList.contains('oculto')) {
        cerrarHistorial();
    }
};
var inicializarHistorial = function () {
    var botonHistorial = document.getElementById('boton-historial');
    var botonCerrarHistorial = document.getElementById('boton-cerrar-historial');
    modalHistorial = document.getElementById('modal-historial');
    selectorOrdenHistorial = document.getElementById('orden-historial');
    cuerpoTablaHistorial = document.getElementById('cuerpo-tabla-historial');
    contenedorTablaHistorial = document.getElementById('contenedor-tabla-historial');
    mensajeHistorialVacio = document.getElementById('historial-vacio');
    botonHistorial.addEventListener('click', abrirHistorial);
    botonCerrarHistorial.addEventListener('click', cerrarHistorial);
    selectorOrdenHistorial.addEventListener('change', mostrarHistorial);
    document.addEventListener('keydown', cerrarHistorialConEscape);
};
