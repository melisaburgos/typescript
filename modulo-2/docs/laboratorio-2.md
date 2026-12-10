# Laboratorio práctico 2 – Arquitectura de acceso a datos

## 1. Objetivo

Desarrollar una arquitectura de acceso a datos utilizando TypeScript, aplicando interfaces, uniones discriminadas, genéricos y programación asíncrona.

Para ello, se ha utilizado como caso práctico un sistema de gestión universitario que permite representar estudiantes, asignaturas y diferentes estados de matrícula, así como simular peticiones a una base de datos.

## 2. Estructura del proyecto

```text
modulo-2/
├── docs/
│   └── laboratorio-2.md
└── src/
    ├── domain/
    │   └── types/
    │       ├── asignatura.ts
    │       ├── estudiante.ts
    │       ├── estado-matricula.ts
    │       └── respuesta-api.ts
    ├── services/
    │   └── api-client.ts
    └── index.ts
```
El archivo index.ts actúa como punto de entrada para ejecutar las pruebas funcionales y verificar el comportamiento de los modelos de datos y del servicio genérico.

La estructura permite separar el modelado del dominio de la lógica de acceso a datos, facilitando el mantenimiento, la reutilización y la ampliación del código.

## 3. Modelado del dominio

Se han definido dos entidades principales del sistema de gestión universitario: `Estudiante` y `Asignatura`.

### 3.1. Entidad Estudiante

La interfaz `Estudiante` representa la información personal y académica de un estudiante.

| Propiedad | Tipo | Descripción |
|---|---|---|
| id | string | Identificador de solo lectura. |
| nombre | string | Nombre del estudiante. |
| apellidos | string | Apellidos del estudiante. |
| email | string | Correo electrónico. |
| fechaNacimiento | Date | Fecha de nacimiento. |
| carrera | string | Titulación universitaria. |

### 3.2. Entidad Asignatura

La interfaz `Asignatura` representa la información académica de una asignatura.

| Propiedad | Tipo | Descripción |
|---|---|---|
| id | string | Identificador de solo lectura. |
| nombre | string | Nombre de la asignatura. |
| creditos | number | Número de créditos. |
| profesor | string | Profesor responsable. |
| curso | number | Curso académico. |

### 3.3. Uso de readonly

Los identificadores de ambas entidades se han declarado mediante `readonly`.

Esta decisión permite proteger los identificadores frente a modificaciones accidentales mediante TypeScript después de su inicialización, favoreciendo la integridad del modelo de datos.

## 4. Justificación del uso de interfaces y tipos

Se ha elegido `interface` para representar las entidades `Estudiante` y `Asignatura` porque permite definir contratos claros sobre las propiedades que deben tener los objetos.

Las interfaces facilitan:

- La definición de estructuras de datos.
- La reutilización de modelos.
- La extensión de entidades.
- La detección de incompatibilidades durante el desarrollo.
- El mantenimiento y la escalabilidad del proyecto.

Aunque un alias `type` también permite representar objetos, se ha reservado su utilización para definir la unión de los diferentes estados de matrícula.

De esta manera, se utiliza cada herramienta de TypeScript según las necesidades del modelo.

## 5. Unión discriminada EstadoMatricula

Se ha implementado una unión discriminada denominada `EstadoMatricula`, formada por tres interfaces:

| Interfaz | Discriminante | Información específica |
|---|---|---|
| MatriculaActiva | ACTIVA | Array de asignaturas. |
| MatriculaSuspendida | SUSPENDIDA | Motivo de suspensión. |
| MatriculaFinalizada | FINALIZADA | Nota media. |

```typescript
export type EstadoMatricula =
    | MatriculaActiva
    | MatriculaSuspendida
    | MatriculaFinalizada;
```

La propiedad `tipo` actúa como discriminante y permite a TypeScript identificar qué propiedades están disponibles en cada estado.

Esta estructura evita representar todos los estados mediante un único objeto con múltiples propiedades opcionales y reduce la posibilidad de generar combinaciones de datos incompatibles.

## 6. Función generarReporte

Se ha implementado la función `generarReporte`, que recibe un objeto de tipo `EstadoMatricula` y devuelve un texto descriptivo.

Mediante una estructura `switch`, se evalúa la propiedad `tipo` y se accede a las propiedades correspondientes a cada estado.

Este procedimiento permite aprovechar el estrechamiento de tipos de TypeScript, conocido como *type narrowing*.

La función contempla los tres estados definidos. Su mejora mediante una comprobación exhaustiva se realizará en el módulo 3.

## 7. Servicio de datos genérico

Se ha creado la clase `ApiClient` en el archivo `src/services/api-client.ts`.

Esta clase centraliza la lógica de acceso a datos y simula la comunicación con una base de datos mediante información almacenada en memoria.

Los recursos disponibles son:

| Endpoint | Información recuperada |
|---|---|
| /estudiantes | Array de estudiantes. |
| /asignaturas | Array de asignaturas. |

La separación del servicio respecto al dominio permite modificar la lógica de acceso a datos sin necesidad de cambiar las definiciones de las entidades.

## 8. Programación asíncrona

Para simular el tiempo de respuesta de una petición, se ha utilizado `setTimeout` con un retraso de 1000 milisegundos.

La utilización de `Promise`, `async` y `await` permite representar operaciones asíncronas similares a las realizadas en aplicaciones que se comunican con servidores o bases de datos.

En este laboratorio no se utiliza una base de datos real, ya que el objetivo es simular su comportamiento.

## 9. Genéricos y abstracción de las respuestas

Se ha implementado el método genérico `obtenerRecurso<T>`, que permite recuperar diferentes tipos de información mediante una misma estructura.

```typescript
async obtenerRecurso<T>(
    endpoint: string
): Promise<RespuestaAPI<T>>
```

También se ha definido la interfaz genérica `RespuestaAPI<T>`:

```typescript
export interface RespuestaAPI<T> {
    codigoEstado: number;
    exito: boolean;
    datos: T;
}
```

El parámetro genérico `T` permite adaptar el tipo de los datos según el recurso solicitado, manteniendo una estructura de respuesta común.

Por ejemplo:

```typescript
api.obtenerRecurso<Estudiante[]>("/estudiantes");

api.obtenerRecurso<Asignatura[]>("/asignaturas");
```

Gracias a los genéricos, no es necesario crear una interfaz de respuesta ni un método de consulta diferente para cada entidad.

Las principales ventajas son:

- Reutilización del código.
- Reducción de duplicidades.
- Uniformidad de las respuestas.
- Mayor claridad en los tipos de retorno.
- Facilidad para incorporar nuevos recursos.

## 10. Validaciones y gestión de errores

El servicio utiliza la interfaz `RespuestaAPI<T>` para establecer una estructura común de las respuestas satisfactorias.

Cada respuesta contiene:

- Un código de estado.
- Un indicador de éxito.
- Los datos recuperados.

Cuando se solicita un endpoint inexistente, se genera una excepción mediante `throw new Error`.

La implementación utiliza conversiones de tipo mediante `as T`. Estas permiten expresar el tipo esperado, pero no realizan una validación de los datos durante la ejecución ni garantizan que el tipo solicitado coincida con el endpoint.

Esta limitación deberá tenerse en cuenta si el servicio se conecta posteriormente a una API real.

## 11. Pruebas y verificación del funcionamiento

Se ha creado el archivo `src/index.ts` para verificar el funcionamiento de los modelos de datos y del servicio genérico.

Para ejecutar las pruebas, se ha reutilizado la instalación de TypeScript y TSX del módulo 1, evitando duplicar dependencias.

### Resultados obtenidos

| Prueba realizada | Resultado | Estado |
|---|---|---|
| Matrícula activa | 0 asignaturas | Correcto |
| Matrícula suspendida | Motivo: Impago | Correcto |
| Matrícula finalizada | Nota media: 8,5 | Correcto |
| Recuperación de estudiantes | Código 200 | Correcto |
| Recuperación de asignaturas | Código 200 | Correcto |
| Estructura RespuestaAPI | Datos, código y éxito | Correcto |
| Endpoint inexistente | Excepción controlada | Correcto |
| Compilación con tipado estricto | Sin errores | Correcto |

### Comandos de verificación

Desde el directorio `modulo-2`:

```bash
../modulo-1/node_modules/.bin/tsx src/index.ts
```

```bash
../modulo-1/node_modules/.bin/tsc --noEmit --strict --target ES2022 --module NodeNext src/index.ts
```

### Resultado final

Las pruebas funcionales realizadas han sido satisfactorias. Se ha verificado el comportamiento de las uniones discriminadas, las respuestas genéricas, las operaciones asíncronas y la gestión de errores.

- Errores de compilación: 0.
- Errores en Visual Studio Code: 0.
- Advertencias en Visual Studio Code: 0.

## 12. Conclusión

El laboratorio ha permitido aplicar conceptos avanzados de TypeScript relacionados con el modelado de datos, las uniones discriminadas, los genéricos y la programación asíncrona.

La arquitectura desarrollada establece una separación clara entre el dominio y los servicios de acceso a datos, favoreciendo la reutilización, el mantenimiento y la escalabilidad del código.

Los conocimientos adquiridos servirán como base para el desarrollo del módulo 3 y su integración con React.

## 13. Refactorización y análisis exhaustivo (Módulo 3)

Se ha mejorado la función `generarReporte` incorporando el patrón de análisis exhaustivo mediante el tipo `never` en el bloque `default` del `switch`.

Para verificar su funcionamiento, se ha añadido temporalmente un cuarto estado denominado `MatriculaCancelada` a la unión discriminada `EstadoMatricula`.

TypeScript ha detectado correctamente que el nuevo estado no estaba contemplado en el `switch`, generando un error de tipado.

Después de eliminar el estado temporal, se han restaurado los tres estados originales y se han ejecutado nuevamente las pruebas funcionales y la comprobación del tipado estricto.

Esta mejora permite detectar estados no contemplados durante el desarrollo, reduciendo el riesgo de errores en tiempo de ejecución y favoreciendo la escalabilidad del código.