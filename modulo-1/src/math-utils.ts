// Calcula la media aritmética
export function calcularMedia(array: number[]): number | null {
    if (array.length === 0) {
        return null;
        }
       const suma = array.reduce((total, numero) => total + numero, 0);
       return suma / array.length;

    }
    //Calcula la mediana 
    export function calcularMediana(array: number[]): number| null {
        if (array.length === 0) {
            return null;
        }
    const ordenado = [...array].sort((a, b) => a - b);
    const centro = Math.floor(ordenado.length / 2);

    if (ordenado.length % 2 !== 0) {
        return ordenado[centro];
    }
    return (ordenado[centro - 1] + ordenado[centro]) / 2;
}
 
//Filtra los valores atípicos
export function filtrarAtipicos(
    array: number[],
    limite: number
): number[] {
    if (!Number.isFinite(limite) || limite < 0) {
        throw new RangeError("El limite debe ser un número finito no negativo");
     }
     const media = calcularMedia(array);

     if (media === null) {
        return [];
     }
     return array.filter(
        numero => Math.abs(numero - media) <= limite
     );
}