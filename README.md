# Actividad 4 - TypeScript

Bootcamp Corner Estudios

## Descripción

Proyecto orientado al aprendizaje de TypeScript mediante laboratorios prácticos de tipado estricto, lógica matemática, modelado de datos, uniones discriminadas, genéricos y programación asíncrona.

## Tecnologías utilizadas

- TypeScript
- JavaScript
- Node.js
- npm
- TSX
- Visual Studio Code
- Git y GitHub

## Estructura del proyecto

```text
typescript/
├── modulo-1/
│   ├── src/
│   │   ├── index.ts
│   │   └── math-utils.ts
│   ├── dist/
│   ├── docs/
│   │   └── laboratorio-1.md
│   ├── package.json
│   ├── package-lock.json
│   └── tsconfig.json
├── modulo-2/
│   ├── src/
│   │   ├── domain/
│   │   │   └── types/
│   │   │       ├── asignatura.ts
│   │   │       ├── estudiante.ts
│   │   │       ├── estado-matricula.ts
│   │   │       └── respuesta-api.ts
│   │   ├── services/
│   │   │   └── api-client.ts
│   │   └── index.ts
│   └── docs/
│       └── laboratorio-2.md
├── .gitignore
└── README.md
```

## Módulo 1: Inicialización y lógica pura

Implementación de funciones matemáticas con tipado estricto:

- Cálculo de la media aritmética.
- Cálculo de la mediana.
- Filtrado de valores atípicos.
- Gestión de casos límite.
- Compilación de TypeScript a JavaScript.

### Instalación y ejecución

Desde la raíz del repositorio:

```bash
cd modulo-1
npm install
npx tsx src/index.ts
```

### Comprobación de tipos

```bash
npx tsc --noEmit
```

### Compilación

```bash
npx tsc
```

Los archivos JavaScript se generan en la carpeta `dist/`.

### Documentación

[Laboratorio práctico 1: desarrollo, pruebas y resultados](modulo-1/docs/laboratorio-1.md)

## Módulo 2: Modelado de datos complejo, patrones y genéricos

Desarrollo de una arquitectura de acceso a datos basada en un sistema de gestión universitario.

### Funcionalidades implementadas

- Modelado de las entidades Estudiante y Asignatura mediante interfaces.
- Identificadores protegidos mediante `readonly`.
- Unión discriminada `EstadoMatricula`.
- Representación de matrículas activas, suspendidas y finalizadas.
- Generación de reportes mediante una estructura `switch`.
- Servicio de acceso a datos mediante la clase `ApiClient`.
- Simulación de peticiones mediante `setTimeout` y promesas.
- Implementación del método genérico `obtenerRecurso<T>`.
- Estructura de respuesta mediante `RespuestaAPI<T>`.
- Gestión de errores ante endpoints inexistentes.
- Pruebas funcionales y comprobación del tipado estricto.

### Recursos disponibles

| Endpoint | Descripción |
|---|---|
| `/estudiantes` | Recuperación de estudiantes. |
| `/asignaturas` | Recuperación de asignaturas. |

El servicio simula el acceso a una base de datos mediante información almacenada en memoria, sin necesidad de establecer una conexión real.

### Instalación de dependencias

El módulo 2 reutiliza TypeScript y TSX del módulo 1 para evitar duplicar dependencias.

Si todavía no están instaladas, ejecutar desde la raíz del repositorio:

```bash
cd modulo-1
npm install
cd ..
```

### Ejecución de las pruebas

Desde la raíz del repositorio:

```bash
cd modulo-2
../modulo-1/node_modules/.bin/tsx src/index.ts
```

### Comprobación del tipado estricto

Desde el directorio `modulo-2`:

```bash
../modulo-1/node_modules/.bin/tsc --noEmit --strict --target ES2022 --module NodeNext src/index.ts
```

### Resultados de las pruebas

| Prueba | Resultado |
|---|---|
| Matrícula activa | Correcto |
| Matrícula suspendida | Correcto |
| Matrícula finalizada | Correcto |
| Recuperación de estudiantes | Correcto |
| Recuperación de asignaturas | Correcto |
| Estructura de respuestas genéricas | Correcto |
| Gestión de endpoints inexistentes | Correcto |
| Comprobación del tipado estricto | Sin errores |

Las pruebas realizadas han sido satisfactorias, obteniendo cero errores de compilación y cero errores y advertencias en Visual Studio Code.

### Documentación

[Laboratorio práctico 2: arquitectura de acceso a datos, desarrollo y pruebas](modulo-2/docs/laboratorio-2.md)

## Repositorio relacionado

El módulo 3 de la Actividad 4 se desarrollará en un repositorio independiente:

[React - Actividad 4](https://github.com/melisaburgos/react)

## Estado del proyecto

- [x] Laboratorio práctico 1: Inicialización y lógica pura.
- [x] Laboratorio práctico 2: Arquitectura de acceso a datos.
- [ ] Laboratorio práctico 3: Ecosistemas modernos e integración con React.

## Autora

Melisa Estefanía Burgos López