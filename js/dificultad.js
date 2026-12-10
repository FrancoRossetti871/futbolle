'use strict';
// Selector de dificultad y pistas extra de cada nivel.
var CLAVE_DIFICULTAD = 'futbolle-dificultad';
var DIFICULTAD_FACIL = 'facil';
var DIFICULTAD_MEDIO = 'medio';
var DIFICULTAD_DIFICIL = 'dificil';
var NOMBRES_DIFICULTAD = {
    facil: 'Fácil',
    medio: 'Medio',
    dificil: 'Difícil'
};
var MAXIMO_NIVEL_DESENFOQUE = 7;
var dificultadActual = DIFICULTAD_MEDIO;
var jugadorConPistas = null;
var selectorDificultad;
var zonaPista;
var fotoSecreta;
var listaPistas;
var zonaTablero;
var leerDificultadGuardada = function () {
    var dificultad = null;
    try {
        dificultad = localStorage.getItem(CLAVE_DIFICULTAD);
    } catch (error) {
        dificultad = null;
    }
    if (NOMBRES_DIFICULTAD.hasOwnProperty(dificultad)) {
        return dificultad;
    }
    return DIFICULTAD_MEDIO;
};
var cambiarDificultad = function (dificultad) {
    dificultadActual = dificultad;
    try {
        localStorage.setItem(CLAVE_DIFICULTAD, dificultad);
    } catch (error) {
        return;
    }
};
var crearTextosPistas = function (jugador) {
    return [
        'Altura: ' + jugador.heightCm + ' cm',
        'Edad: ' + jugador.age + ' años',
        'Overall: ' + jugador.overall,
        'Posición: ' + jugador.position,
        'Nacionalidad: ' + jugador.nationality
    ];
};
var prepararPistas = function () {
    jugadorConPistas = null;
    zonaPista.classList.add('oculto');
    fotoSecreta.classList.add('oculto');
    listaPistas.classList.add('oculto');
    listaPistas.textContent = '';
    zonaTablero.classList.toggle('sin-club', dificultadActual === DIFICULTAD_DIFICIL);
};
var mostrarPistasIniciales = function (jugador) {
    jugadorConPistas = jugador;
    if (dificultadActual === DIFICULTAD_FACIL) {
        fotoSecreta.className = 'foto-secreta desenfoque-0 oculto';
        fotoSecreta.src = jugador.photo;
    }
};
var revelarPistaMedia = function (fallos) {
    var textos = crearTextosPistas(jugadorConPistas);
    var elemento;
    if (fallos > textos.length) {
        return;
    }
    elemento = document.createElement('li');
    elemento.className = 'item-pista';
    elemento.textContent = textos[fallos - 1];
    listaPistas.appendChild(elemento);
    listaPistas.classList.remove('oculto');
    zonaPista.classList.remove('oculto');
};
var actualizarPistas = function (fallos) {
    var nivel = Math.min(fallos, MAXIMO_NIVEL_DESENFOQUE);
    if (jugadorConPistas === null) {
        return;
    }
    if (dificultadActual === DIFICULTAD_FACIL) {
        fotoSecreta.classList.remove('desenfoque-' + (nivel - 1));
        fotoSecreta.classList.add('desenfoque-' + nivel);
    } else if (dificultadActual === DIFICULTAD_MEDIO) {
        revelarPistaMedia(fallos);
    }
};
var revelarFoto = function () {
    var i;
    for (i = 0; i <= MAXIMO_NIVEL_DESENFOQUE; i++) {
        fotoSecreta.classList.remove('desenfoque-' + i);
    }
};
var manejarCargaFoto = function () {
    if (dificultadActual === DIFICULTAD_FACIL && jugadorConPistas !== null) {
        fotoSecreta.classList.remove('oculto');
        zonaPista.classList.remove('oculto');
    }
};
var manejarErrorFoto = function () {
    fotoSecreta.classList.add('oculto');
    zonaPista.classList.add('oculto');
};
var inicializarDificultad = function () {
    selectorDificultad = document.getElementById('selector-dificultad');
    zonaPista = document.getElementById('zona-pista');
    fotoSecreta = document.getElementById('foto-secreta');
    listaPistas = document.getElementById('lista-pistas');
    zonaTablero = document.getElementById('zona-tablero');
    dificultadActual = leerDificultadGuardada();
    selectorDificultad.value = dificultadActual;
    fotoSecreta.addEventListener('load', manejarCargaFoto);
    fotoSecreta.addEventListener('error', manejarErrorFoto);
};
