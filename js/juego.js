'use strict';
// Lógica principal: comparación de atributos, intentos, victoria y derrota.
var MINIMO_LETRAS_NOMBRE = 3;
var MAXIMO_INTENTOS = 8;
var CLAVE_NOMBRE = 'futbolle-nombre';
var nombreJugador = '';
var jugadorSecreto = null;
var intentos = [];
var partidaTerminada = false;
var numeroPartida = 0;
var elementoNombreJugador;
var elementoIntentosRestantes;
var campoBusqueda;
var errorBusqueda;
var mensajeCarga;
// Se declara antes porque manejarErrorJugadorSecreto la usa para reintentar.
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
    try {
        sessionStorage.setItem(CLAVE_NOMBRE, nombre);
    } catch (error) {
        return;
    }
};
var leerNombreGuardado = function () {
    var nombre = null;
    try {
        nombre = sessionStorage.getItem(CLAVE_NOMBRE);
    } catch (error) {
        nombre = null;
    }
    if (nombre === null || validarNombreJugador(nombre) !== '') {
        return '';
    }
    return nombre;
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
        jugador: intento.id === secreto.id ? 'acierto' : null,
        nacionalidad: compararTexto(intento.nationality, secreto.nationality),
        club: compararTexto(intento.club, secreto.club),
        posicion: compararTexto(intento.position, secreto.position),
        edad: compararNumero(intento.age, secreto.age),
        overall: compararNumero(intento.overall, secreto.overall),
        altura: compararNumero(intento.heightCm, secreto.heightCm)
    };
};
var buscarJugadorExacto = function (jugadores, texto) {
    var i;
    var textoBuscado = normalizarTexto(texto);
    for (i = 0; i < jugadores.length; i++) {
        if (normalizarTexto(jugadores[i].name) === textoBuscado) {
            return jugadores[i];
        }
    }
    return null;
};
var estaRepetido = function (jugador) {
    var i;
    for (i = 0; i < intentos.length; i++) {
        if (intentos[i].name.toLowerCase() === jugador.name.toLowerCase()) {
            return true;
        }
    }
    return false;
};
var validarIntento = function (jugador) {
    if (jugadorSecreto === null) {
        return 'Esperá a que se cargue el jugador secreto.';
    }
    if (partidaTerminada) {
        return 'La partida terminó. Apretá Reiniciar para jugar otra vez.';
    }
    if (estaRepetido(jugador)) {
        return 'Ya probaste con ' + jugador.name + '. Elegí otro jugador.';
    }
    return '';
};
var actualizarIntentosRestantes = function () {
    elementoIntentosRestantes.textContent = MAXIMO_INTENTOS - intentos.length;
};
var terminarPartida = function (gano) {
    var cantidad = intentos.length;
    var textoIntentos = cantidad === 1 ? ' intento' : ' intentos';
    var tiempo;
    var puntaje;
    partidaTerminada = true;
    campoBusqueda.disabled = true;
    detenerTemporizador();
    tiempo = formatearTiempo(segundosTranscurridos);
    puntaje = calcularPuntaje(gano, dificultadActual, cantidad, segundosTranscurridos);
    revelarFoto();
    guardarPartida({
        nombre: nombreJugador,
        dificultad: dificultadActual,
        gano: gano,
        intentos: cantidad,
        fecha: Date.now(),
        duracion: segundosTranscurridos,
        puntaje: puntaje
    });
    if (gano) {
        sonarVictoria();
        mostrarModal('¡Ganaste, ' + nombreJugador + '!', 'Adivinaste a ' + jugadorSecreto.name + ' en ' + cantidad + textoIntentos + ' y ' + tiempo + ' de juego. Puntaje: ' + puntaje + ' puntos.');
    } else {
        sonarDerrota();
        mostrarModal('Perdiste', 'Se terminaron los ' + MAXIMO_INTENTOS + ' intentos en ' + tiempo + '. El jugador secreto era ' + jugadorSecreto.name + ' (' + jugadorSecreto.club + ', ' + jugadorSecreto.nationality + '). Puntaje: 0 puntos.');
    }
};
var contarAciertos = function (comparacion) {
    var atributos = ['nacionalidad', 'club', 'posicion', 'edad', 'overall', 'altura'];
    var cantidad = 0;
    var i;
    for (i = 0; i < atributos.length; i++) {
        if (comparacion[atributos[i]] === 'acierto') {
            cantidad = cantidad + 1;
        }
    }
    return cantidad;
};
var registrarIntento = function (jugador) {
    var error = validarIntento(jugador);
    var comparacion;
    if (error !== '') {
        return error;
    }
    intentos.push(jugador);
    if (intentos.length === 1) {
        iniciarTemporizador();
    }
    comparacion = compararJugadores(jugador, jugadorSecreto);
    agregarFilaIntento(jugador, comparacion);
    actualizarIntentosRestantes();
    if (jugador.id === jugadorSecreto.id) {
        terminarPartida(true);
    } else if (intentos.length === MAXIMO_INTENTOS) {
        terminarPartida(false);
    } else {
        sonarAciertos(contarAciertos(comparacion));
        actualizarPistas(intentos.length);
    }
    return '';
};
var mostrarErrorBusqueda = function (mensaje) {
    errorBusqueda.textContent = mensaje;
    errorBusqueda.classList.remove('oculto');
};
var ocultarErrorBusqueda = function () {
    errorBusqueda.textContent = '';
    errorBusqueda.classList.add('oculto');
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
    mostrarPistasIniciales(jugador);
    ocultarCarga();
};
var manejarErrorJugadorSecreto = function () {
    mensajeCarga.classList.add('oculto');
    mostrarModal('Error de conexión', 'No se pudo obtener el jugador secreto. Revisá tu conexión a internet y aceptá para intentar de nuevo.', iniciarPartida);
};
// Si se reinició mientras se esperaba la respuesta, se ignora la de la partida anterior.
var crearManejadorJugadorSecreto = function (numero) {
    var manejarJugadorSecreto = function (jugador) {
        if (numero === numeroPartida) {
            guardarJugadorSecreto(jugador);
        }
    };
    return manejarJugadorSecreto;
};
var crearManejadorErrorPartida = function (numero) {
    var manejarErrorPartida = function () {
        if (numero === numeroPartida) {
            manejarErrorJugadorSecreto();
        }
    };
    return manejarErrorPartida;
};
iniciarPartida = function () {
    numeroPartida = numeroPartida + 1;
    jugadorSecreto = null;
    intentos = [];
    partidaTerminada = false;
    reiniciarTemporizador();
    limpiarTablero();
    prepararPistas();
    actualizarIntentosRestantes();
    ocultarErrorBusqueda();
    campoBusqueda.value = '';
    mostrarCarga('Buscando el jugador secreto… El servidor puede tardar hasta un minuto en responder.');
    pedirJugadorAleatorio().then(crearManejadorJugadorSecreto(numeroPartida)).catch(crearManejadorErrorPartida(numeroPartida));
};
var inicializarJuego = function () {
    elementoNombreJugador = document.getElementById('nombre-jugador');
    elementoIntentosRestantes = document.getElementById('intentos-restantes');
    campoBusqueda = document.getElementById('campo-busqueda');
    errorBusqueda = document.getElementById('error-busqueda');
    mensajeCarga = document.getElementById('mensaje-carga');
};
