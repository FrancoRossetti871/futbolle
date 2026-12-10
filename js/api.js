'use strict';
var URL_API = 'https://futbolle-daw-uai-2026.onrender.com/api/players';
var procesarRespuesta = function (respuesta) {
    if (!respuesta.ok) {
        throw new Error('El servidor respondió con el código ' + respuesta.status);
    }
    return respuesta.json();
};
var pedirJugadorAleatorio = function () {
    return fetch(URL_API + '/random').then(procesarRespuesta);
};
var buscarJugadores = function (texto, limite) {
    var url = URL_API + '/search?q=' + encodeURIComponent(texto) + '&limit=' + limite;
    return fetch(url).then(procesarRespuesta);
};
