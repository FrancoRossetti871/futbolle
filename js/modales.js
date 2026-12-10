'use strict';
var modalMensaje;
var tituloModalMensaje;
var textoModalMensaje;
var botonModalMensaje;
var modalInicio;
var formularioInicio;
var campoNombre;
var errorNombre;
var accionAlCerrarModal = null;
var mostrarModal = function (titulo, mensaje, alCerrar) {
    tituloModalMensaje.textContent = titulo;
    textoModalMensaje.textContent = mensaje;
    accionAlCerrarModal = alCerrar || null;
    modalMensaje.classList.remove('oculto');
    botonModalMensaje.focus();
};
var cerrarModal = function () {
    var accion = accionAlCerrarModal;
    modalMensaje.classList.add('oculto');
    accionAlCerrarModal = null;
    if (accion !== null) {
        accion();
    }
};
var cerrarModalConEscape = function (evento) {
    if (evento.key === 'Escape' && !modalMensaje.classList.contains('oculto')) {
        cerrarModal();
    }
};
var ocultarErrorNombre = function () {
    errorNombre.textContent = '';
    errorNombre.classList.add('oculto');
};
var mostrarErrorNombre = function (mensaje) {
    errorNombre.textContent = mensaje;
    errorNombre.classList.remove('oculto');
    campoNombre.focus();
};
var mostrarModalInicio = function () {
    campoNombre.value = '';
    ocultarErrorNombre();
    modalInicio.classList.remove('oculto');
    campoNombre.focus();
};
var ocultarModalInicio = function () {
    modalInicio.classList.add('oculto');
};
var inicializarModales = function () {
    modalMensaje = document.getElementById('modal-mensaje');
    tituloModalMensaje = document.getElementById('titulo-modal-mensaje');
    textoModalMensaje = document.getElementById('texto-modal-mensaje');
    botonModalMensaje = document.getElementById('boton-modal-mensaje');
    modalInicio = document.getElementById('modal-inicio');
    formularioInicio = document.getElementById('formulario-inicio');
    campoNombre = document.getElementById('campo-nombre');
    errorNombre = document.getElementById('error-nombre');
    botonModalMensaje.addEventListener('click', cerrarModal);
    document.addEventListener('keydown', cerrarModalConEscape);
};
