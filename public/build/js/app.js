


/**
 * *********************************************************
 * VARIABLES GLOBALES
 * *********************************************************
 */
let paso = 1;
const pasoInicial = 1;
const pasoFinal = 3;

// Objeto Global para almacenar la información de la cita
const cita = {
    id: "",
    nombre: "",
    fecha: "",
    hora: "",
    servicios: []
};

/**
 * *********************************************************
 * FUNCIONES DE INICIO Y FLUJO
 * *********************************************************
 */

/**
 * Inicializa la aplicación registrando todos los eventos y funciones necesarias.
 */
const iniciarApp = () => {
    mostrarSeccion();
    tabs();
    botonesPaginador();
    paginaSiguiente();
    paginaAnterior();
    consultarAPI();
    nombreCliente(); // Asigna el nombre al objeto cita
    idCliente();     // Asigna el ID al objeto cita
    seleccionarFecha();
    seleccionarHora();
    mostrarResumen();
};

// Se ejecuta una vez que el DOM está completamente cargado.
document.addEventListener("DOMContentLoaded", iniciarApp);


/**
 * *********************************************************
 * CONTROL DE VISTAS (PAGINADOR)
 * *********************************************************
 */

/**
 * Muestra la sección actual y cambia la clase 'actual' en el tab.
 */
const mostrarSeccion = () => {
    // Ocultar la sección anterior
    const seccionAnterior = document.querySelector(".mostrar");
    if (seccionAnterior) {
        seccionAnterior.classList.remove("mostrar");
    }

    // Mostrar la sección nueva
    document.querySelector(`#paso-${paso}`).classList.add("mostrar");

    // Quitar clase 'actual' del tab anterior
    const tabAnterior = document.querySelector(".actual");
    if (tabAnterior) {
        tabAnterior.classList.remove("actual");
    }

    // Poner clase 'actual' al tab actual
    document.querySelector(`[data-paso="${paso}"]`).classList.add("actual");
};

/**
 * Registra eventos en los botones de navegación (tabs).
 */
const tabs = () => {
    document.querySelectorAll(".tabs button").forEach(boton => {
        boton.addEventListener("click", function (e) {
            paso = parseInt(e.target.dataset.paso);
            mostrarSeccion();
            botonesPaginador();

            // Si estamos en el último paso, mostrar el resumen
            if (paso === pasoFinal) {
                mostrarResumen();
            }
        });
    });
};

/**
 * Muestra u oculta los botones de Anterior y Siguiente.
 */
const botonesPaginador = () => {
    const botonAnterior = document.querySelector("#anterior");
    const botonSiguiente = document.querySelector("#siguiente");

    if (paso === pasoInicial) {
        botonSiguiente.classList.remove("ocultar");
        botonAnterior.classList.add("ocultar");
    } else if (paso === 2) {
        botonAnterior.classList.remove("ocultar");
        botonSiguiente.classList.remove("ocultar");
    } else if (paso === pasoFinal) {
        botonAnterior.classList.remove("ocultar");
        botonSiguiente.classList.add("ocultar");
    }
};

/**
 * Avanza al paso anterior al hacer clic en el botón.
 */
const paginaAnterior = () => {
    document.querySelector("#anterior").addEventListener("click", function () {
        if (paso <= pasoInicial) return;
        paso--;
        botonesPaginador();
    });
};

/**
 * Avanza al paso siguiente al hacer clic en el botón.
 */
const paginaSiguiente = () => {
    document.querySelector("#siguiente").addEventListener("click", function () {
        if (paso >= pasoFinal) return;
        paso++;
        botonesPaginador();
    });
};

/**
 * *********************************************************
 * FUNCIONES DE DATOS (API)
 * *********************************************************
 */

/**
 * Consulta la API para obtener la lista de servicios.
 */
async function consultarAPI() {
    try {
        const url = "/api/servicios";
        const respuesta = await fetch(url);
        mostrarServicios(await respuesta.json());
    } catch (error) {
        console.log(error);
    }
}

/**
 * Itera los servicios y los inyecta en el HTML.
 */
function mostrarServicios(servicios) {
    servicios.forEach(servicio => {
        const { id, nombre, precio } = servicio;

        const nombreServicio = document.createElement("P");
        nombreServicio.classList.add("nombre-servicio");
        nombreServicio.textContent = nombre;

        const precioServicio = document.createElement("P");
        precioServicio.classList.add("precio-servicio");
        const precioFormateado = new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN" }).format(Number(precio));
        precioServicio.textContent = precioFormateado;

        const divServicio = document.createElement("DIV");
        divServicio.classList.add("servicio");
        divServicio.dataset.idServicio = id;
        
        // Función de callback para seleccionar
        divServicio.onclick = function () {
            seleccionarServicio(servicio);
        };

        divServicio.appendChild(nombreServicio);
        divServicio.appendChild(precioServicio);
        
        document.querySelector("#servicios").appendChild(divServicio);
    });
}

/**
 * Añade o quita un servicio del objeto 'cita'.
 */
function seleccionarServicio(servicio) {
    const { id } = servicio;
    const { servicios } = cita;
    
    // Referencia al div HTML para cambiar la clase
    const divServicio = document.querySelector(`[data-id-servicio="${id}"]`);

    // Comprobar si un servicio ya está seleccionado (existe en el array)
    if (servicios.some(srv => srv.id === id)) {
        // Eliminar el servicio
        cita.servicios = servicios.filter(srv => srv.id !== id);
        divServicio.classList.remove("seleccionado");
    } else {
        // Agregar el servicio
        cita.servicios = [...servicios, servicio];
        divServicio.classList.add("seleccionado");
    }
}

/**
 * *********************************************************
 * FUNCIONES DE ENTRADA DE DATOS
 * *********************************************************
 */

/**
 * Asigna el nombre del cliente al objeto 'cita'.
 */
const nombreCliente = () => {
    const inputNombre = document.querySelector("#nombre");
    if (inputNombre) {
        cita.nombre = inputNombre.value.trim();
    }
};

/**
 * Asigna el ID del cliente al objeto 'cita'.
 */
const idCliente = () => {
    const inputId = document.querySelector("#id");
    if (inputId) {
        cita.id = inputId.value.trim();
    }
};

/**
 * Valida la fecha seleccionada por el cliente.
 */
const seleccionarFecha = () => {
    document.querySelector("#fecha").addEventListener("input", function (e) {
        // Obtener el día de la semana (0: Domingo, 6: Sábado)
        const diaSemana = new Date(e.target.value).getUTCDay();

        if ([6, 0].includes(diaSemana)) {
            e.target.value = "";
            mostrarAlerta("Fines de semana no abrimos", "error", ".formulario", false);
        } else {
            cita.fecha = e.target.value;
            Swal.fire("Correcto", "Fecha disponible", "success");
        }
    });
};

/**
 * Valida la hora seleccionada por el cliente.
 */
const seleccionarHora = () => {
    document.querySelector("#hora").addEventListener("input", function (e) {
        // Obtener solo la hora (ej: 14)
        const horaSeleccionada = e.target.value.split(":")[0];

        // Rango de servicio: 10:00 a 18:00
        if (horaSeleccionada < 10 || horaSeleccionada > 18) {
            e.target.value = "";
            mostrarAlerta("Hora no válida. Horario de 10:00 a 18:00 hrs.", "error", ".formulario", false);
        } else {
            cita.hora = e.target.value;
        }
    });
};

/**
 * Muestra mensajes de alerta en el DOM.
 */
const mostrarAlerta = (mensaje, tipo, elemento, remueve = true) => {
    // Evitar que se generen más de una alerta a la vez
    if (document.querySelector(".alerta")) return;

    const divAlerta = document.createElement("DIV");
    divAlerta.textContent = mensaje;
    divAlerta.classList.add("alerta");
    divAlerta.classList.add(tipo);

    document.querySelector(elemento).appendChild(divAlerta);

    // Remover la alerta después de 3 segundos
    if (remueve) {
        setTimeout(() => {
            divAlerta.remove();
        }, 3000);
    }
};

/**
 * *********************************************************
 * FUNCIONES DE RESUMEN Y RESERVA
 * *********************************************************
 */

/**
 * Muestra el resumen de la cita en el último paso.
 */
const mostrarResumen = () => {
    const { nombre, fecha, hora, servicios } = cita;
    const resumenDiv = document.querySelector(".contenido-resumen");
    
    // Limpiar el HTML anterior
    resumenDiv.innerHTML = "";
    
    // Validar si faltan datos
    if (Object.values(cita).includes("") || servicios.length === 0) {
        return mostrarAlerta("Faltan datos de servicios, fecha u hora", "error", ".contenido-resumen", false);
    }

    // --- Resumen de Servicios ---
    const headingServicios = document.createElement("H3");
    headingServicios.textContent = "Resumen de Servicios";
    resumenDiv.appendChild(headingServicios);

    servicios.forEach(servicio => {
        const { nombre, precio } = servicio;
        
        const contenedorServicio = document.createElement("DIV");
        contenedorServicio.classList.add("contenedor-servicio");
        
        const textoServicio = document.createElement("P");
        textoServicio.textContent = nombre;
        
        const precioP = document.createElement("P");
        const precioFormateado = new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN" }).format(Number(precio));
        precioP.textContent = precioFormateado;
        
        contenedorServicio.appendChild(textoServicio);
        contenedorServicio.appendChild(precioP);
        resumenDiv.appendChild(contenedorServicio);
    });

    // --- Resumen de Cita ---
    const headingCita = document.createElement("H3");
    headingCita.textContent = "Resumen de Cita";
    resumenDiv.appendChild(headingCita);

    // Nombre
    const nombreP = document.createElement("P");
    // Se usa toLocaleUpperCase para asegurar que siempre aparezca en mayúsculas
    nombreP.innerHTML = `<span>Nombre:</span> ${(nombre || "").toLocaleUpperCase("es-MX")}`;
    
    // Fecha
    const fechaObj = new Date(fecha);
    const fechaFormateada = new Intl.DateTimeFormat("es-MX", { dateStyle: "long" }).format(fechaObj);
    const fechaP = document.createElement("P");
    fechaP.innerHTML = `<span>Fecha:</span> ${fechaFormateada}`;
    
    // Hora
    const horaP = document.createElement("P");
    horaP.innerHTML = `<span>Hora:</span> ${hora} hrs`;
    
    resumenDiv.appendChild(nombreP);
    resumenDiv.appendChild(fechaP);
    resumenDiv.appendChild(horaP);
    
    // Botón de Reserva
    const botonReservar = document.createElement("BUTTON");
    botonReservar.classList.add("boton");
    botonReservar.textContent = "Reservar Cita";
    botonReservar.onclick = reservarCita; // Asignación de función (no se llama con paréntesis)
    resumenDiv.appendChild(botonReservar);
};

/**
 * Envía la cita a la API para guardarla en la base de datos.
 */
async function reservarCita() {
    const { id: usuarioId, fecha, hora, servicios } = cita;
    
    // Obtener solo los IDs de los servicios para enviar al servidor
    const serviciosId = servicios.map(servicio => servicio.id);

    // Crear un objeto FormData para enviar los datos como si fuera un formulario
    const datos = new FormData();
    datos.append("usuarioId", usuarioId);
    datos.append("fecha", fecha);
    datos.append("hora", hora);
    datos.append("servicios", serviciosId.toString());

    try {
        const url = '/api/citas';
        const respuesta = await fetch(url, {
            method: "POST",
            body: datos
        });

        const resultado = await respuesta.json();
        
        if (resultado.resultado) {
            Swal.fire({
                title: "Cita creada",
                text: "Tu cita fue creada correctamente",
                icon: "success",
                button: "OK"
            }).then(() => {
                setTimeout(() => {
                    window.location.reload(); // Recarga la página después de 3 segundos
                }, 3000);
            });
        }
    } catch (error) {
        Swal.fire({
            title: "Error",
            text: "Hubo un error al crear la cita",
            icon: "error",
            button: "OK"
        });
    }
}



















