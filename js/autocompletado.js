'use strict';
// Lista de sugerencias del buscador de jugadores.
var ESPERA_BUSQUEDA = 300;
var MINIMO_CARACTERES_BUSQUEDA = 2;
var LIMITE_SUGERENCIAS = 8;
var zonaBusqueda;
var campoAutocompletado;
var listaSugerencias;
var temporizadorBusqueda = null;
var numeroBusqueda = 0;
var sugerenciasActuales = [];
var alSeleccionarSugerencia = null;
var alEnviarTexto = null;
var vaciarSugerencias = function () {
    listaSugerencias.textContent = '';
    listaSugerencias.classList.add('oculto');
    sugerenciasActuales = [];
};
var crearElementoSugerencia = function (jugador, indice) {
    var elemento = document.createElement('li');
    var nombre = document.createElement('span');
    var detalle = document.createElement('span');
    elemento.className = 'item-sugerencia';
    elemento.setAttribute('data-indice', indice);
    nombre.className = 'nombre-sugerencia';
    nombre.textContent = jugador.name;
    detalle.className = 'detalle-sugerencia';
    detalle.textContent = jugador.club + ' · ' + jugador.nationality;
    elemento.appendChild(nombre);
    elemento.appendChild(detalle);
    return elemento;
};
var mostrarSugerencias = function (jugadores) {
    var i;
    var sinResultados;
    vaciarSugerencias();
    if (jugadores.length === 0) {
        sinResultados = document.createElement('li');
        sinResultados.className = 'item-sin-resultados';
        sinResultados.textContent = 'No se encontraron jugadores.';
        listaSugerencias.appendChild(sinResultados);
    } else {
        for (i = 0; i < jugadores.length; i++) {
            listaSugerencias.appendChild(crearElementoSugerencia(jugadores[i], i));
        }
    }
    sugerenciasActuales = jugadores;
    listaSugerencias.classList.remove('oculto');
};
// Solo se muestra la respuesta de la búsqueda más reciente; las que llegan tarde se descartan.
var crearManejadorResultados = function (numero) {
    var manejarResultados = function (jugadores) {
        if (numero === numeroBusqueda) {
            mostrarSugerencias(jugadores);
        }
    };
    return manejarResultados;
};
var manejarErrorBusqueda = function () {
    vaciarSugerencias();
    mostrarModal('Error de conexión', 'No se pudo buscar jugadores. Revisá tu conexión a internet e intentá de nuevo.');
};
var ejecutarBusqueda = function () {
    var texto = campoAutocompletado.value.trim();
    numeroBusqueda = numeroBusqueda + 1;
    buscarJugadores(texto, LIMITE_SUGERENCIAS).then(crearManejadorResultados(numeroBusqueda)).catch(manejarErrorBusqueda);
};
var cancelarBusqueda = function () {
    clearTimeout(temporizadorBusqueda);
    numeroBusqueda = numeroBusqueda + 1;
    vaciarSugerencias();
};
// Espera ESPERA_BUSQUEDA ms sin escribir antes de consultar la API (debounce).
var manejarEscrituraBusqueda = function () {
    var texto = campoAutocompletado.value.trim();
    clearTimeout(temporizadorBusqueda);
    if (texto.length < MINIMO_CARACTERES_BUSQUEDA) {
        cancelarBusqueda();
        return;
    }
    temporizadorBusqueda = setTimeout(ejecutarBusqueda, ESPERA_BUSQUEDA);
};
var manejarClickSugerencia = function (evento) {
    var elemento = evento.target.closest('.item-sugerencia');
    var jugador;
    if (elemento === null) {
        return;
    }
    jugador = sugerenciasActuales[Number(elemento.getAttribute('data-indice'))];
    vaciarSugerencias();
    if (alSeleccionarSugerencia !== null) {
        alSeleccionarSugerencia(jugador);
    }
};
var manejarTeclaBusqueda = function (evento) {
    if (evento.key === 'Escape') {
        vaciarSugerencias();
    } else if (evento.key === 'Enter') {
        evento.preventDefault();
        cancelarBusqueda();
        if (alEnviarTexto !== null) {
            alEnviarTexto(campoAutocompletado.value.trim());
        }
    }
};
var cerrarSugerenciasAlClickFuera = function (evento) {
    if (!zonaBusqueda.contains(evento.target)) {
        vaciarSugerencias();
    }
};
var inicializarAutocompletado = function (alSeleccionar, alEnviar) {
    zonaBusqueda = document.getElementById('zona-busqueda');
    campoAutocompletado = document.getElementById('campo-busqueda');
    listaSugerencias = document.getElementById('lista-sugerencias');
    alSeleccionarSugerencia = alSeleccionar;
    alEnviarTexto = alEnviar;
    campoAutocompletado.addEventListener('input', manejarEscrituraBusqueda);
    campoAutocompletado.addEventListener('keydown', manejarTeclaBusqueda);
    listaSugerencias.addEventListener('click', manejarClickSugerencia);
    document.addEventListener('click', cerrarSugerenciasAlClickFuera);
};
