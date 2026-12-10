'use strict';
var MINIMO_LETRAS_NOMBRE = 3;
var nombreJugador = '';
var jugadorSecreto = null;
var intentos = [];
var elementoNombreJugador;
var campoBusqueda;
var mensajeCarga;
var iniciarPartida;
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
var compararTexto = function (valorIntento, valorSecreto) {
    return valorIntento === valorSecreto ? 'acierto' : 'fallo';
};
var compararNumero = function (valorIntento, valorSecreto) {
    if (valorIntento === valorSecreto) {
        return 'acierto';
    }
    return valorSecreto > valorIntento ? 'mayor' : 'menor';
};
var compararJugadores = function (intento, secreto) {
    return {
        nacionalidad: compararTexto(intento.nationality, secreto.nationality),
        club: compararTexto(intento.club, secreto.club),
        posicion: compararTexto(intento.position, secreto.position),
        edad: compararNumero(intento.age, secreto.age),
        overall: compararNumero(intento.overall, secreto.overall),
        altura: compararNumero(intento.heightCm, secreto.heightCm)
    };
};
var registrarIntento = function (jugador) {
    if (jugadorSecreto === null) {
        return;
    }
    intentos.push(jugador);
    agregarFilaIntento(jugador, compararJugadores(jugador, jugadorSecreto));
};
var mostrarCarga = function (mensaje) {
    mensajeCarga.textContent = mensaje;
    mensajeCarga.classList.remove('oculto');
    campoBusqueda.disabled = true;
};
var ocultarCarga = function () {
    mensajeCarga.classList.add('oculto');
    campoBusqueda.disabled = false;
    campoBusqueda.focus();
};
var guardarJugadorSecreto = function (jugador) {
    jugadorSecreto = jugador;
    ocultarCarga();
};
var manejarErrorJugadorSecreto = function () {
    mensajeCarga.classList.add('oculto');
    mostrarModal('Error de conexión', 'No se pudo obtener el jugador secreto. Revisá tu conexión a internet y aceptá para intentar de nuevo.', iniciarPartida);
};
iniciarPartida = function () {
    jugadorSecreto = null;
    intentos = [];
    limpiarTablero();
    mostrarCarga('Buscando el jugador secreto… El servidor puede tardar hasta un minuto en responder.');
    pedirJugadorAleatorio().then(guardarJugadorSecreto).catch(manejarErrorJugadorSecreto);
};
var inicializarJuego = function () {
    elementoNombreJugador = document.getElementById('nombre-jugador');
    campoBusqueda = document.getElementById('campo-busqueda');
    mensajeCarga = document.getElementById('mensaje-carga');
};
