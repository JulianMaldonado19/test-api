import { ObjectId } from "mongodb";
 
export const TAMANOS = ["pequeño", "mediano", "grande"] as const;
export type Tamano = typeof TAMANOS[number];
 
export interface Perro {
    _id?: ObjectId;
    nombre: string;
    edad: number;
    tamano: Tamano;
    raza: string;
    active: boolean;
    createdAt: Date;
    updatedAt: Date;
}
 
/**
 * Datos que el cliente puede enviar sobre un perro.
 * Todos los campos son opcionales; el servicio valida qué es
 * obligatorio según la operación (crear vs. actualizar).
 */
export interface PerroDTO {
    nombre?: string;
    edad?: number;
    tamano?: string;
    raza?: string;
}