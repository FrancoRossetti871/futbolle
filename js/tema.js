'use strict';
// Modo oscuro y claro, recordado en localStorage.
var CLAVE_TEMA = 'futbolle-tema';
var TEMA_OSCURO = 'oscuro';
var TEMA_CLARO = 'claro';
var botonTema;
var temaActual = TEMA_CLARO;
var leerTemaGuardado = function () {
    var temaGuardado = null;
    try {
        temaGuardado = localStorage.getItem(CLAVE_TEMA);
    } catch (error) {
        temaGuardado = null;
    }
    if (temaGuardado === TEMA_OSCURO || temaGuardado === TEMA_CLARO) {
        return temaGuardado;
    }
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        return TEMA_OSCURO;
    }
    return TEMA_CLARO;
};
var guardarTema = function (tema) {
    try {
        localStorage.setItem(CLAVE_TEMA, tema);
    } catch (error) {
        return;
    }
};
var aplicarTema = function (tema) {
    var esOscuro = tema === TEMA_OSCURO;
    var textoBoton = esOscuro ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro';
    temaActual = tema;
    document.body.classList.toggle('modo-oscuro', esOscuro);
    botonTema.textContent = esOscuro ? '☀️' : '🌙';
    botonTema.setAttribute('title', textoBoton);
    botonTema.setAttribute('aria-label', textoBoton);
};
var manejarClickTema = function () {
    var nuevoTema = temaActual === TEMA_OSCURO ? TEMA_CLARO : TEMA_OSCURO;
    aplicarTema(nuevoTema);
    guardarTema(nuevoTema);
};
var inicializarTema = function () {
    botonTema = document.getElementById('boton-tema');
    aplicarTema(leerTemaGuardado());
    botonTema.addEventListener('click', manejarClickTema);
};
