// Función para capitalizar la primera letra de cada palabra y poner el resto en minúsculas
const capitalizarPrimeraLetra = str => str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();

// Función para generar el nombre completo de un integrante
const generarNombreCompleto = (primerNombre, segundoNombre, primerApellido, segundoApellido) => {
    return `${primerNombre} ${segundoNombre} ${primerApellido} ${segundoApellido}`.trim();
}

// Función para resaltar coincidencias y aplicar color
const resaltarCoincidencias = (indice1, indice2, color) => {
    document.querySelectorAll("dd")[indice1].style.color = color;
    document.querySelectorAll("dd")[indice2].style.color = color;
}

// Leer y mostrar el contenido del <title> en la consola
console.log(document.title);

window.onload = function() {
    // Obtener todos los elementos <dd> que contienen los nombres y apellidos
    // document.querySelectorAll() es un método de JavaScript utilizado para seleccionar todos los elementos que coinciden con un selector CSS específico en el documento HTML. 
    // Este método devuelve una NodeList (que es similar a un arreglo) de todos los elementos que coinciden con el selector proporcionado.
    const nombres = document.querySelectorAll("dd");

    // Asignar los valores de los nombres y apellidos
    const primerNombre1 = capitalizarPrimeraLetra(nombres[0].textContent.trim());
    const primerNombre2 = capitalizarPrimeraLetra(nombres[4].textContent.trim());
    const segundoNombre1 = capitalizarPrimeraLetra(nombres[1].textContent.trim());
    const segundoNombre2 = capitalizarPrimeraLetra(nombres[5].textContent.trim());
    const primerApellido1 = capitalizarPrimeraLetra(nombres[2].textContent.trim());
    const primerApellido2 = capitalizarPrimeraLetra(nombres[6].textContent.trim());
    const segundoApellido1 = capitalizarPrimeraLetra(nombres[3].textContent.trim());
    const segundoApellido2 = capitalizarPrimeraLetra(nombres[7].textContent.trim());

    // Generar los nombres completos para cada integrante usando la función
    const nombreCompleto1 = generarNombreCompleto(primerNombre1, segundoNombre1, primerApellido1, segundoApellido1);
    const nombreCompleto2 = generarNombreCompleto(primerNombre2, segundoNombre2, primerApellido2, segundoApellido2);

    // Mostrar los resultados en la consola respetando la primera letra en mayúscula y el resto en minúsculas
    console.log("-----");
    console.log(`Integrante 1: "${nombreCompleto1}"`);
    console.log(`Integrante 2: "${nombreCompleto2}"`);
    console.log("-----");

    // Comparar los nombres (primer nombre y segundo nombre, sin importar el orden)
    if (primerNombre1 === primerNombre2 || primerNombre1 === segundoNombre2 || segundoNombre1 === primerNombre2 || segundoNombre1 === segundoNombre2) {
        console.log("Hubo coincidencias en los nombres.");
        
        // Pedir un color al usuario para destacar las coincidencias
        const color = prompt("Se detectaron coincidencias. Ingresa un color para destacar los nombres:");

        // Resaltar los nombres coincidentes
        if (primerNombre1 === primerNombre2 || primerNombre1 === segundoNombre2) {
            resaltarCoincidencias(0, 4, color);  // Primer nombre integrante 1 y 2
        }

        if (segundoNombre1 === primerNombre2 || segundoNombre1 === segundoNombre2) {
            resaltarCoincidencias(1, 5, color);  // Segundo nombre integrante 1 y 2
        }
    } else {
        console.log("No hubo coincidencias en los nombres.");
    }

    // Consultar si se desea comparar los apellidos
    if (confirm("¿Deseas comparar los apellidos?")) {
        // Comparar los apellidos con el mismo criterio de coincidencia
        if (primerApellido1 === primerApellido2 || primerApellido1 === segundoApellido2 || segundoApellido1 === primerApellido2 || segundoApellido1 === segundoApellido2) {
            console.log("Hubo coincidencias en los apellidos.");
            const color = prompt("Se detectaron coincidencias. Ingresa un color para destacar los apellidos:");

            // Resaltar los apellidos coincidentes
            if (primerApellido1 === primerApellido2 || primerApellido1 === segundoApellido2) {
                resaltarCoincidencias(2, 6, color);  // Primer apellido integrante 1 y 2
            }

            if (segundoApellido1 === primerApellido2 || segundoApellido1 === segundoApellido2) {
                resaltarCoincidencias(3, 7, color);  // Segundo apellido integrante 1 y 2
            }
        } else {
            console.log("No hubo coincidencias en los apellidos.");
        }
    }
};
