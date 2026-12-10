'use strict';
// Modal de mensajes reutilizable, usado en lugar de alert.
var modalMensaje;
var tituloModalMensaje;
var textoModalMensaje;
var botonModalMensaje;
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
var inicializarModales = function () {
    modalMensaje = document.getElementById('modal-mensaje');
    tituloModalMensaje = document.getElementById('titulo-modal-mensaje');
    textoModalMensaje = document.getElementById('texto-modal-mensaje');
    botonModalMensaje = document.getElementById('boton-modal-mensaje');
    botonModalMensaje.addEventListener('click', cerrarModal);
    document.addEventListener('keydown', cerrarModalConEscape);
};
