# Actividad 4 - TypeScript

Bootcamp Corner Estudios

## Descripción

Proyecto orientado al aprendizaje de TypeScript mediante
laboratorios prácticos de tipado estricto, lógica matemática,
modelado de datos, uniones discriminadas y genéricos.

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
│   └── docs/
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

## Módulo 2: Modelado de datos y genéricos

Pendiente de desarrollo.

## Repositorio relacionado

El módulo 3 de la Actividad 4 se desarrollará en un
repositorio independiente:

[React - Actividad 4](https://github.com/melisaburgos/react)

## Estado del proyecto

- [x] Laboratorio práctico 1.
- [ ] Laboratorio práctico 2.
- [ ] Laboratorio práctico 3 (React).

## Autora

Melisa Estefanía Burgos López