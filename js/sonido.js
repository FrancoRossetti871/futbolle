'use strict';
// Sonidos del juego generados con la Web Audio API.
var CLAVE_SONIDO = 'futbolle-sonido';
var VOLUMEN_MAXIMO = 0.15;
var NOTAS_VICTORIA = [523.25, 659.25, 783.99, 1046.5];
var NOTAS_DERROTA = [392, 349.23, 311.13, 261.63];
var contextoAudio = null;
var sonidoActivado = true;
var botonSonido;
var obtenerContextoAudio = function () {
    var claseContexto = window.AudioContext || window.webkitAudioContext;
    if (contextoAudio === null && claseContexto) {
        contextoAudio = new claseContexto();
    }
    if (contextoAudio !== null && contextoAudio.state === 'suspended') {
        contextoAudio.resume();
    }
    return contextoAudio;
};
var tocarNota = function (frecuencia, retraso, duracion, tipoOnda) {
    var contexto;
    var oscilador;
    var volumen;
    var inicio;
    if (!sonidoActivado) {
        return;
    }
    contexto = obtenerContextoAudio();
    if (contexto === null) {
        return;
    }
    oscilador = contexto.createOscillator();
    volumen = contexto.createGain();
    inicio = contexto.currentTime + retraso;
    oscilador.type = tipoOnda;
    oscilador.frequency.value = frecuencia;
    volumen.gain.setValueAtTime(0.0001, inicio);
    volumen.gain.exponentialRampToValueAtTime(VOLUMEN_MAXIMO, inicio + 0.02);
    volumen.gain.exponentialRampToValueAtTime(0.0001, inicio + duracion);
    oscilador.connect(volumen);
    volumen.connect(contexto.destination);
    oscilador.start(inicio);
    oscilador.stop(inicio + duracion + 0.05);
};
var tocarMelodia = function (notas, separacion, duracion) {
    var i;
    for (i = 0; i < notas.length; i++) {
        tocarNota(notas[i], i * separacion, duracion, 'triangle');
    }
};
var sonarAciertos = function (cantidad) {
    var i;
    if (cantidad === 0) {
        tocarNota(220, 0, 0.2, 'triangle');
        return;
    }
    for (i = 0; i < cantidad; i++) {
        tocarNota(660 + i * 110, i * 0.1, 0.12, 'sine');
    }
};
var sonarVictoria = function () {
    tocarMelodia(NOTAS_VICTORIA, 0.15, 0.3);
};
var sonarDerrota = function () {
    tocarMelodia(NOTAS_DERROTA, 0.25, 0.35);
};
var leerPreferenciaSonido = function () {
    try {
        return localStorage.getItem(CLAVE_SONIDO) !== 'apagado';
    } catch (error) {
        return true;
    }
};
var guardarPreferenciaSonido = function () {
    try {
        localStorage.setItem(CLAVE_SONIDO, sonidoActivado ? 'encendido' : 'apagado');
    } catch (error) {
        return;
    }
};
var actualizarBotonSonido = function () {
    var textoBoton = sonidoActivado ? 'Silenciar sonidos' : 'Activar sonidos';
    botonSonido.textContent = sonidoActivado ? '🔊' : '🔇';
    botonSonido.setAttribute('title', textoBoton);
    botonSonido.setAttribute('aria-label', textoBoton);
};
var manejarClickSonido = function () {
    sonidoActivado = !sonidoActivado;
    guardarPreferenciaSonido();
    actualizarBotonSonido();
    tocarNota(880, 0, 0.1, 'sine');
};
// Los navegadores solo habilitan el audio durante una acción del usuario.
var desbloquearAudio = function () {
    if (sonidoActivado) {
        obtenerContextoAudio();
    }
};
var inicializarSonido = function () {
    botonSonido = document.getElementById('boton-sonido');
    sonidoActivado = leerPreferenciaSonido();
    actualizarBotonSonido();
    botonSonido.addEventListener('click', manejarClickSonido);
    document.addEventListener('pointerdown', desbloquearAudio);
    document.addEventListener('keydown', desbloquearAudio);
};
