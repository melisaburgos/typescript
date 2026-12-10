import {generarReporte} from "./domain/types/estado-matricula.js";
import {ApiClient} from "./services/api-client.js";
import type { Estudiante } from "./domain/types/estudiante.js";
import type {Asignatura} from "./domain/types/asignatura.js";

async function main(): Promise<void> {

    console.log("=== PRUEBAS DE MATRÍCULAS ===");

    console.log(generarReporte({
        tipo: "ACTIVA",
        asignaturas: []
    }));

    console.log(generarReporte({
        tipo: "SUSPENDIDA",
        motivo: "Impago"
    }));

    console.log(generarReporte({
        tipo: "FINALIZADA",
        notaMedia: 8.5
    }));

    console.log("\n=== PRUEBAS DE SERVICIO API ===");

    const api = new ApiClient();
    const estudiantes =
    await api.obtenerRecurso<Estudiante[]>("/estudiantes");

    console.log("Estudiantes:", estudiantes);

    const asignaturas =
    await api.obtenerRecurso<Asignatura[]>("/asignaturas");

    console.log("Asignaturas:", asignaturas);

    try {
        await api.obtenerRecurso<unknown>("/inexistente");
    } catch (error) {
        console.log("Error controlado:", error);
    }
    }
    main().catch(console.error);