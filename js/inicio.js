'use strict';
// Modal de inicio que pide el nombre del jugador.
var modalInicio;
var formularioInicio;
var campoNombre;
var errorNombre;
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
var inicializarInicio = function () {
    modalInicio = document.getElementById('modal-inicio');
    formularioInicio = document.getElementById('formulario-inicio');
    campoNombre = document.getElementById('campo-nombre');
    errorNombre = document.getElementById('error-nombre');
};
