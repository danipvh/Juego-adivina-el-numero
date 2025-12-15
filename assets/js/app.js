window.alert("¡Bienvenido al juego de Adivinar el Número! Estoy pensando en un número entre 1 y 10, tienes 3 intentos para adivinarlo.");

const numAzar = Math.floor(Math.random() * 10) + 1;
let lista = [];

for (let i = 0; i < 3; i++) {

    let num = parseInt(prompt("Intento número " + (i + 1) + ":"));

    // Validar rango
    if (num > 10 || num < 1 || isNaN(num)) {
        window.alert("Por favor ingresa un número válido entre 1 y 10.");
        i--; // Repetir este intento
        continue;
    }

    // Revisar si ya ingresó ese número
    if (!revisarLista(lista, num)) {
        i--; // Repetir este intento
        continue;
    }

    // VERIFICACIÓN
    if (num === numAzar) {
        window.alert("¡Felicidades! ¡Has adivinado el número correcto!");
        document.writeln("¡Ganaste el juego!");
        break;
    } else {
        window.alert("No acertaste! Intenta de nuevo.");
        if (i === 2) {
            document.writeln("Lo siento, has agotado tus intentos<br>");
            document.writeln("El número correcto era: " + numAzar);
        }
    }
}

// Función que revisa si ya ingresó ese número
function revisarLista(lista, numero) {
    if (lista.includes(numero)) {
        window.alert("Ya ingresaste este número, por favor intenta con otro.");
        return false;
    } else {
        lista.push(numero);
        return true;
    }
}