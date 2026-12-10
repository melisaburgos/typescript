import {
    calcularMedia,
    calcularMediana,
    filtrarAtipicos
} from "./math-utils.js";

// Datos de prueba
const datos: number[] = [10, 11, 12, 40];

// Pruebas de las funciones matemáticas
console.log("Datos originales:", datos);
console.log("Media:", calcularMedia(datos));
console.log("Mediana:", calcularMediana(datos));
console.log("Sin atipicos:", filtrarAtipicos(datos, 10));

// Pruebas de casos limite
console.log("Media de array vacio:", calcularMedia([]));
console.log("Mediana de array vacio:", calcularMediana([]));
console.log("Filtrado de array vacio:", filtrarAtipicos([], 10));

// Mediana con cantidad impar de elementos
console.log("Mediana impar:", calcularMediana([10, 20, 30]));