'use strict';
// Validación y envío del formulario de contacto.
var EMAIL_DESTINO = 'franco.rossetti@alumnos.uai.edu.ar';
var MINIMO_CARACTERES_MENSAJE = 5;
var formularioContacto;
var campoNombreContacto;
var campoEmailContacto;
var campoMensajeContacto;
var errorNombreContacto;
var errorEmailContacto;
var errorMensajeContacto;
var validarNombreContacto = function (nombre) {
    if (nombre === '') {
        return 'Ingresá tu nombre.';
    }
    if (!/^[a-zA-Z0-9áéíóúÁÉÍÓÚñÑüÜ ]+$/.test(nombre)) {
        return 'El nombre solo puede tener letras, números y espacios.';
    }
    return '';
};
var validarEmailContacto = function (email) {
    if (email === '') {
        return 'Ingresá tu mail.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
        return 'Ingresá un mail válido, por ejemplo nombre@dominio.com.';
    }
    return '';
};
var validarMensajeContacto = function (mensaje) {
    if (mensaje === '') {
        return 'Escribí un mensaje.';
    }
    if (mensaje.length <= MINIMO_CARACTERES_MENSAJE) {
        return 'El mensaje debe tener más de ' + MINIMO_CARACTERES_MENSAJE + ' caracteres.';
    }
    return '';
};
var mostrarErrorCampo = function (elementoError, mensaje) {
    elementoError.textContent = mensaje;
    if (mensaje === '') {
        elementoError.classList.add('oculto');
    } else {
        elementoError.classList.remove('oculto');
    }
};
var armarEnlaceCorreo = function (nombre, email, mensaje) {
    var asunto = 'Contacto desde Futbolle - ' + nombre;
    var cuerpo = mensaje + '\n\n' + nombre + ' (' + email + ')';
    return 'mailto:' + EMAIL_DESTINO + '?subject=' + encodeURIComponent(asunto) + '&body=' + encodeURIComponent(cuerpo);
};
var manejarEnvioContacto = function (evento) {
    var nombre = campoNombreContacto.value.trim();
    var email = campoEmailContacto.value.trim();
    var mensaje = campoMensajeContacto.value.trim();
    var mensajeErrorNombre = validarNombreContacto(nombre);
    var mensajeErrorEmail = validarEmailContacto(email);
    var mensajeErrorMensaje = validarMensajeContacto(mensaje);
    evento.preventDefault();
    mostrarErrorCampo(errorNombreContacto, mensajeErrorNombre);
    mostrarErrorCampo(errorEmailContacto, mensajeErrorEmail);
    mostrarErrorCampo(errorMensajeContacto, mensajeErrorMensaje);
    if (mensajeErrorNombre !== '') {
        campoNombreContacto.focus();
    } else if (mensajeErrorEmail !== '') {
        campoEmailContacto.focus();
    } else if (mensajeErrorMensaje !== '') {
        campoMensajeContacto.focus();
    } else {
        window.location.href = armarEnlaceCorreo(nombre, email, mensaje);
        formularioContacto.reset();
        mostrarModal('¡Gracias, ' + nombre + '!', 'Tu programa de correo se va a abrir con el mensaje listo. Si el navegador te pide permiso, aceptalo y después enviá el correo.');
    }
};
var inicializarContacto = function () {
    formularioContacto = document.getElementById('formulario-contacto');
    campoNombreContacto = document.getElementById('campo-nombre-contacto');
    campoEmailContacto = document.getElementById('campo-email-contacto');
    campoMensajeContacto = document.getElementById('campo-mensaje-contacto');
    errorNombreContacto = document.getElementById('error-nombre-contacto');
    errorEmailContacto = document.getElementById('error-email-contacto');
    errorMensajeContacto = document.getElementById('error-mensaje-contacto');
    formularioContacto.addEventListener('submit', manejarEnvioContacto);
};
var iniciarPaginaContacto = function () {
    inicializarTema();
    inicializarModales();
    inicializarContacto();
};
document.addEventListener('DOMContentLoaded', iniciarPaginaContacto);
