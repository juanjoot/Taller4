// Función para capitalizar la primera letra de cada palabra y poner el resto en minúsculas
const capitalizarPrimeraLetra = str => str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();

// Función para generar el nombre completo de un integrante
const generarNombreCompleto = (primerNombre, segundoNombre, primerApellido, segundoApellido) => {
    return `${primerNombre} ${segundoNombre} ${primerApellido} ${segundoApellido}`.trim();
}

// Función para resaltar coincidencias y mostrar mensaje debajo del campo
const mostrarCoincidencia = (idCampo, mensaje) => {
    const mensajeElemento = document.getElementById(idCampo);
    mensajeElemento.textContent = mensaje;
    mensajeElemento.style.color = 'red';
}

// Evento "submit" del formulario
document.getElementById("formulario").addEventListener("submit", function(event) {
    event.preventDefault();  // Evita que el formulario recargue la página

    // Obtener los valores del formulario
    const primerNombre1 = capitalizarPrimeraLetra(document.getElementById('nombre1').value.trim());
    const primerNombre2 = capitalizarPrimeraLetra(document.getElementById('nombre2').value.trim());
    const segundoNombre1 = capitalizarPrimeraLetra(document.getElementById('segundoNombre1').value.trim());
    const segundoNombre2 = capitalizarPrimeraLetra(document.getElementById('segundoNombre2').value.trim());
    const primerApellido1 = capitalizarPrimeraLetra(document.getElementById('apellido1').value.trim());
    const primerApellido2 = capitalizarPrimeraLetra(document.getElementById('apellido2').value.trim());
    const segundoApellido1 = capitalizarPrimeraLetra(document.getElementById('segundoApellido1').value.trim());
    const segundoApellido2 = capitalizarPrimeraLetra(document.getElementById('segundoApellido2').value.trim());

    // Generar los nombres completos para cada integrante usando la función
    const nombreCompleto1 = generarNombreCompleto(primerNombre1, segundoNombre1, primerApellido1, segundoApellido1);
    const nombreCompleto2 = generarNombreCompleto(primerNombre2, segundoNombre2, primerApellido2, segundoApellido2);

    // Mostrar los resultados en la consola respetando la primera letra en mayúscula y el resto en minúsculas
    console.log("-----");
    console.log(`Integrante 1: "${nombreCompleto1}"`);
    console.log(`Integrante 2: "${nombreCompleto2}"`);
    console.log("-----");

    // Comparar los nombres (primer nombre y segundo nombre, sin importar el orden)
    let coincidencia = false;
    if (primerNombre1 === primerNombre2 || primerNombre1 === segundoNombre2 || segundoNombre1 === primerNombre2 || segundoNombre1 === segundoNombre2) {
        console.log("Hubo coincidencias en los nombres.");
        coincidencia = true;

        // Mostrar mensaje debajo del campo si hay coincidencia
        if (primerNombre1 === primerNombre2 || primerNombre1 === segundoNombre2) {
            mostrarCoincidencia('mensajeNombre1', '¡Coincidencia de nombres!');
            mostrarCoincidencia('mensajeNombre2', '¡Coincidencia de nombres!');
        }

        if (segundoNombre1 === primerNombre2 || segundoNombre1 === segundoNombre2) {
            mostrarCoincidencia('mensajeSegundoNombre1', '¡Coincidencia de nombres!');
            mostrarCoincidencia('mensajeSegundoNombre2', '¡Coincidencia de nombres!');
        }
    } else {
        console.log("No hubo coincidencias en los nombres.");
    }

    // Consultar si se desea comparar los apellidos
    if (confirm("¿Deseas comparar los apellidos?")) {
        // Comparar los apellidos con el mismo criterio de coincidencia
        if (primerApellido1 === primerApellido2 || primerApellido1 === segundoApellido2 || segundoApellido1 === primerApellido2 || segundoApellido1 === segundoApellido2) {
            console.log("Hubo coincidencias en los apellidos.");
            coincidencia = true;

            // Mostrar mensaje debajo del campo si hay coincidencia
            if (primerApellido1 === primerApellido2 || primerApellido1 === segundoApellido2) {
                mostrarCoincidencia('mensajeApellido1', '¡Coincidencia de apellidos!');
                mostrarCoincidencia('mensajeApellido2', '¡Coincidencia de apellidos!');
            }

            if (segundoApellido1 === primerApellido2 || segundoApellido1 === segundoApellido2) {
                mostrarCoincidencia('mensajeSegundoApellido1', '¡Coincidencia de apellidos!');
                mostrarCoincidencia('mensajeSegundoApellido2', '¡Coincidencia de apellidos!');
            }
        } else {
            console.log("No hubo coincidencias en los apellidos.");
        }
    }

    // Si no hubo coincidencias, borrar cualquier mensaje de coincidencia anterior
    if (!coincidencia) {
        const camposMensaje = document.querySelectorAll('span');
        camposMensaje.forEach(campo => {
            campo.textContent = '';
        });
    }
});
