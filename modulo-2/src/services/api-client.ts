import type { Estudiante} from "../domain/types/estudiante.js";
import type { Asignatura } from "../domain/types/asignatura.js";
import type { RespuestaAPI } from "../domain/types/respuesta-api.js";


export class ApiClient {

    simularPeticion(): Promise<string> {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve("Datos recuperados correctamente");
            }, 1000);
        });
    }
    async obtenerRecurso<T>(endopoint: string): Promise<RespuestaAPI<T>> {

        const estudiantes: Estudiante[] = [
            {
                id: "E001",
                nombre: "Laura",
                apellidos: "Garcia López",
                email: "laura@example.com",
                fechaNacimiento: new Date("2003-05-15"),
                carrera: "Ingenieria Informática"
            }
        ];
        const asignaturas: Asignatura[] = [
            {
                id: "A001",
                nombre: "Programación",
                creditos: 6,
                profesor: "Daniel Pérez",
                curso: 1
            }
        ];
        await this.simularPeticion();
       switch (endopoint) {
        case "/estudiantes":
            return {
                codigoEstado: 200,
                exito: true,
                datos: estudiantes as T
            };

            case "/asignaturas":
                return {
                    codigoEstado: 200,
                    exito: true,
                    datos: asignaturas as T
                };

                default:
                    throw new Error("Recurso no encontrado")
       }
    }
}