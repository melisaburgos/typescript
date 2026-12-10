import type { Asignatura } from "./asignatura.js";

export interface MatriculaActiva {
    tipo: "ACTIVA";
    asignaturas: Asignatura[];
}
export interface MatriculaSuspendida {
    tipo: "SUSPENDIDA";
    motivo: string;
}
export interface MatriculaFinalizada {
    tipo: "FINALIZADA";
    notaMedia: number;

}
export type EstadoMatricula =
| MatriculaActiva
| MatriculaSuspendida
| MatriculaFinalizada

export function generarReporte(estado: EstadoMatricula): string {
    switch (estado.tipo) {
        case "ACTIVA":
            return `Matricula activa con ${estado.asignaturas.length} asignaturas.`;

            case "SUSPENDIDA":
                return `Matricula suspendida. Motivo: ${estado.motivo}. `;

                case "FINALIZADA":
                    return `Matricula finalizada. Nota media: ${estado.notaMedia}.`;

                    default:
                        const comprobacionExhaustiva: never = estado;
                        throw new Error( `Estado no contemplado: ${comprobacionExhaustiva}` );
                    
    }
}