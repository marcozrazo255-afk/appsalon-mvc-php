/**
 * Inicializa la aplicación y registra todos los eventos.
 */
const iniciarApp = () => {
    buscarFecha();
};

/**
 * Busca cambios en el campo de fecha y recarga la página.
 */
const buscarFecha = () => {
    const inputFecha = document.querySelector("#fecha");

    // Reemplazamos 'n' por 'e' (evento) para claridad
    inputFecha.addEventListener("input", (e) => {
        const fechaSeleccionada = e.target.value;
        
        // Redireccionamos a la misma URL con la nueva fecha como parámetro
        window.location = `?fecha=${fechaSeleccionada}`;
    });
};

// Espera a que el documento HTML se haya cargado completamente antes de ejecutar iniciarApp
document.addEventListener("DOMContentLoaded", iniciarApp);