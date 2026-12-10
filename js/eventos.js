'use strict';
// Manejadores de eventos e inicio de la aplicación.
var LIMITE_BUSQUEDA_EXACTA = 25;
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
    var error = registrarIntento(jugador);
    campoBusqueda.value = '';
    if (error !== '') {
        mostrarErrorBusqueda(error);
    } else {
        ocultarErrorBusqueda();
    }
    campoBusqueda.focus();
};
var crearManejadorBusquedaExacta = function (texto, numero) {
    var manejarBusquedaExacta = function (jugadores) {
        var jugador = buscarJugadorExacto(jugadores, texto);
        if (numero !== numeroPartida) {
            return;
        }
        if (jugador === null) {
            mostrarErrorBusqueda('No existe ningún jugador llamado ' + texto + '. Elegí uno de la lista de sugerencias.');
            return;
        }
        manejarSeleccionJugador(jugador);
    };
    return manejarBusquedaExacta;
};
var manejarErrorBusquedaExacta = function () {
    mostrarModal('Error de conexión', 'No se pudo verificar el jugador. Revisá tu conexión a internet e intentá de nuevo.');
};
var manejarEnvioBusqueda = function (texto) {
    if (texto === '') {
        mostrarErrorBusqueda('Escribí el nombre de un jugador antes de apretar Enter.');
        return;
    }
    buscarJugadores(texto, LIMITE_BUSQUEDA_EXACTA).then(crearManejadorBusquedaExacta(texto, numeroPartida)).catch(manejarErrorBusquedaExacta);
};
var manejarClickReiniciar = function () {
    cancelarBusqueda();
    iniciarPartida();
};
var manejarCambioDificultad = function () {
    cambiarDificultad(selectorDificultad.value);
    manejarClickReiniciar();
};
var iniciarAplicacion = function () {
    var botonReiniciar = document.getElementById('boton-reiniciar');
    var nombreGuardado;
    inicializarTema();
    inicializarModales();
    inicializarInicio();
    inicializarAutocompletado(manejarSeleccionJugador, manejarEnvioBusqueda);
    inicializarTablero();
    inicializarTemporizador();
    inicializarSonido();
    inicializarDificultad();
    inicializarHistorial();
    inicializarJuego();
    formularioInicio.addEventListener('submit', manejarEnvioNombre);
    campoBusqueda.addEventListener('input', ocultarErrorBusqueda);
    botonReiniciar.addEventListener('click', manejarClickReiniciar);
    selectorDificultad.addEventListener('change', manejarCambioDificultad);
    nombreGuardado = leerNombreGuardado();
    if (nombreGuardado !== '') {
        guardarNombreJugador(nombreGuardado);
        iniciarPartida();
    } else {
        mostrarModalInicio();
    }
};
document.addEventListener('DOMContentLoaded', iniciarAplicacion);
