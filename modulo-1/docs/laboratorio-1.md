# Laboratorio práctico 1: Inicialización y lógica pura

## 1. Objetivo

Desarrollar un proyecto con TypeScript utilizando tipado estricto, implementar funciones matemáticas para el análisis estadístico y comprobar su funcionamiento mediante datos de prueba y casos límite.

## 2. Configuración del entorno

Se ha inicializado un proyecto independiente dentro de la carpeta `modulo-1` y se han instalado las siguientes herramientas:

- **TypeScript:** compilación y comprobación estática de tipos.
- **TSX:** ejecución directa de archivos TypeScript durante el desarrollo.
- **Node.js y npm:** entorno de ejecución y gestión de dependencias.

Se ha configurado el archivo `tsconfig.json` siguiendo las indicaciones del enunciado, activando el modo estricto mediante `"strict": true`.

## 3. Funciones implementadas

Las funciones se encuentran en el archivo `src/math-utils.ts`.

| Función | Descripción | Tipo de retorno |
|---|---|---|
| `calcularMedia` | Calcula la media aritmética. | `number` o `null` |
| `calcularMediana` | Calcula el valor central de un conjunto de números ordenados. | `number` o `null` |
| `filtrarAtipicos` | Filtra los valores cuya distancia respecto a la media supera el límite establecido. | `number[]` |

## 4. Gestión de casos límite

Se han contemplado las siguientes situaciones:

- Arrays vacíos.
- Arrays con una cantidad par o impar de elementos.
- Límites negativos o no finitos en el filtrado.
- Conservación del array original al ordenar los datos.
- Tipado explícito de los parámetros y valores de retorno.

## 5. Ejecución y resultados

Se ha creado el archivo `src/index.ts` para importar las funciones e introducir datos de prueba.

La ejecución se ha realizado mediante el comando `npx tsx src/index.ts`.

| Prueba | Resultado obtenido |
|---|---|
| Datos originales | `[10, 11, 12, 40]` |
| Media | `18.25` |
| Mediana | `11.5` |
| Filtrado de atípicos | `[10, 11, 12]` |
| Media de array vacío | `null` |
| Mediana de array vacío | `null` |
| Filtrado de array vacío | `[]` |
| Mediana de cantidad impar | `20` |

Todos los resultados mostrados coinciden con los valores esperados.

## 6. Compilación a JavaScript

Se ha ejecutado el comando `npx tsc`, generando automáticamente los siguientes archivos en la carpeta `dist/`:

- `index.js`
- `math-utils.js`

Durante la revisión del código generado se han observado las siguientes diferencias:

- En TypeScript se exporta cada función mediante `export function`, mientras que en el JavaScript generado se agrupan las exportaciones al principio del archivo utilizando CommonJS.
- Las declaraciones de tipos, como `number[]` y `number | null`, desaparecen después de la compilación.
- La lógica de las funciones se mantiene.
- Los archivos generados tienen extensión `.js` en lugar de `.ts`.

## 7. Verificación final

- Ejecución de las funciones: correcta.
- Resultados de las pruebas realizadas: correctos.
- Compilación a JavaScript: correcta.
- Errores detectados en Visual Studio Code: 0.
- Advertencias detectadas en Visual Studio Code: 0.

## 8. Conclusión

Este laboratorio me ha permitido comprender cómo funciona el tipado estricto de TypeScript y cómo ayuda a detectar errores antes de la ejecución.

Al comparar los archivos originales con los generados por el compilador, he podido comprobar que las declaraciones de tipos desaparecen y que la estructura de las exportaciones cambia, conservándose la lógica del programa.

El uso de TypeScript facilita el desarrollo de código más seguro, organizado y mantenible.