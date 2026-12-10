'use strict';
// Comunicación con la API de jugadores de la cátedra.
var URL_API = 'https://futbolle-daw-uai-2026.onrender.com/api/players';
var MAXIMO_VARIANTES_TILDE = 8;
var LETRAS_CON_TILDE = {
    a: ['á'],
    e: ['é'],
    i: ['í'],
    o: ['ó'],
    u: ['ú', 'ü'],
    n: ['ñ']
};
// Pasa a minúsculas, quita tildes y cambia el espacio especial (\u00a0) por uno común.
var normalizarTexto = function (texto) {
    return texto.toLowerCase()
        .replace(/\u00a0/g, ' ')
        .replace(/[áàäâã]/g, 'a')
        .replace(/[éèëê]/g, 'e')
        .replace(/[íìïî]/g, 'i')
        .replace(/[óòöôõ]/g, 'o')
        .replace(/[úùüû]/g, 'u')
        .replace(/ñ/g, 'n')
        .replace(/ç/g, 'c');
};
var generarVariantesConTilde = function (texto) {
    var variantes = [];
    var i;
    var j;
    var opciones;
    for (i = 0; i < texto.length; i++) {
        opciones = LETRAS_CON_TILDE[texto.charAt(i).toLowerCase()];
        if (opciones !== undefined) {
            for (j = 0; j < opciones.length; j++) {
                variantes.push(texto.slice(0, i) + opciones[j] + texto.slice(i + 1));
                if (variantes.length === MAXIMO_VARIANTES_TILDE) {
                    return variantes;
                }
            }
        }
    }
    return variantes;
};
var unirJugadores = function (jugadoresIniciales, listasExtra, limite) {
    var resultado = jugadoresIniciales.slice(0, limite);
    var idsAgregados = {};
    var i;
    var j;
    var jugador;
    for (i = 0; i < resultado.length; i++) {
        idsAgregados[resultado[i].id] = true;
    }
    for (i = 0; i < listasExtra.length; i++) {
        for (j = 0; j < listasExtra[i].length; j++) {
            jugador = listasExtra[i][j];
            if (resultado.length < limite && idsAgregados[jugador.id] !== true) {
                idsAgregados[jugador.id] = true;
                resultado.push(jugador);
            }
        }
    }
    return resultado;
};
var procesarRespuesta = function (respuesta) {
    if (!respuesta.ok) {
        throw new Error('El servidor respondió con el código ' + respuesta.status);
    }
    return respuesta.json();
};
var pedirJugadorAleatorio = function () {
    return fetch(URL_API + '/random').then(procesarRespuesta);
};
var consultarBusqueda = function (texto, limite) {
    var url = URL_API + '/search?q=' + encodeURIComponent(texto) + '&limit=' + limite;
    return fetch(url).then(procesarRespuesta);
};
var crearUnificadorResultados = function (jugadoresIniciales, limite) {
    var unificarResultados = function (listasExtra) {
        return unirJugadores(jugadoresIniciales, listasExtra, limite);
    };
    return unificarResultados;
};
var crearCompletadorConTildes = function (texto, limite) {
    var completarConTildes = function (jugadores) {
        var variantes;
        var pedidos = [];
        var i;
        if (jugadores.length >= limite) {
            return jugadores;
        }
        variantes = generarVariantesConTilde(texto);
        for (i = 0; i < variantes.length; i++) {
            pedidos.push(consultarBusqueda(variantes[i], limite));
        }
        return Promise.all(pedidos).then(crearUnificadorResultados(jugadores, limite));
    };
    return completarConTildes;
};
// El servidor distingue tildes: si hay pocos resultados, se prueban variantes con tilde.
var buscarJugadores = function (texto, limite) {
    var textoConsulta = texto.replace(/^\d+\s+/, '');
    return consultarBusqueda(textoConsulta, limite).then(crearCompletadorConTildes(textoConsulta, limite));
};
