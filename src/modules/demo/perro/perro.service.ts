import { ObjectId } from "mongodb";
import { Perro, PerroDTO, TAMANOS, Tamano } from "./perro.model";
import { PerroRepository } from "./perro.repository";
import { BadRequestError, NotFoundError } from "../../../shared/errors/AppError";
 
export class PerroService {
 
    private readonly perroRepository = new PerroRepository();
 
    async create(data: PerroDTO): Promise<Perro> {
        const nombre = this.requireString(data?.nombre, "nombre");
        const edad = this.requireEdad(data?.edad);
        const tamano = this.requireTamano(data?.tamano);
        const raza = this.requireString(data?.raza, "raza");
 
        const now = new Date();
        return this.perroRepository.create({
            nombre,
            edad,
            tamano,
            raza,
            createdAt: now,
            updatedAt: now,
            active: false
        });
    }
 
    async findAll(): Promise<Perro[]> {
        return this.perroRepository.findAll();
    }
 
    async findById(id: string): Promise<Perro> {
        const perro = await this.perroRepository.findById(this.toObjectId(id));
        if (!perro) {
            throw new NotFoundError("Registro no encontrado");
        }
        return perro;
    }
 
    async update(id: string, data: PerroDTO): Promise<Perro> {
        const objectId = this.toObjectId(id);
        const changes: Partial<Perro> = {};
 
        if (data.nombre !== undefined) changes.nombre = this.requireString(data.nombre, "nombre");
        if (data.edad !== undefined) changes.edad = this.requireEdad(data.edad);
        if (data.tamano !== undefined) changes.tamano = this.requireTamano(data.tamano);
        if (data.raza !== undefined) changes.raza = this.requireString(data.raza, "raza");
 
        if (Object.keys(changes).length === 0) {
            throw new BadRequestError("No se enviaron campos para actualizar");
        }
        changes.updatedAt = new Date();
 
        const updated = await this.perroRepository.update(objectId, changes);
        if (!updated) {
            throw new NotFoundError("Registro no encontrado");
        }
        return updated;
    }
 
    async delete(id: string): Promise<void> {
        const deleted = await this.perroRepository.delete(this.toObjectId(id));
        if (!deleted) {
            throw new NotFoundError("Registro no encontrado");
        }
    }
 
    private requireString(value: unknown, field: string): string {
        if (typeof value !== "string" || value.trim() === "") {
            throw new BadRequestError(`El campo '${field}' es obligatorio y debe ser un texto no vacío`);
        }
        return value.trim();
    }
 
    private requireEdad(value: unknown): number {
        if (typeof value !== "number" || !Number.isInteger(value) || value < 0) {
            throw new BadRequestError("El campo 'edad' es obligatorio y debe ser un número entero mayor o igual a 0");
        }
        return value;
    }
 
    private requireTamano(value: unknown): Tamano {
        const tamano = this.requireString(value, "tamano").toLowerCase();
        if (!(TAMANOS as readonly string[]).includes(tamano)) {
            throw new BadRequestError(`El campo 'tamano' debe ser uno de: ${TAMANOS.join(", ")}`);
        }
        return tamano as Tamano;
    }
 
    private toObjectId(id: string): ObjectId {
        if (!ObjectId.isValid(id)) {
            throw new BadRequestError(`Identificador inválido: ${id}`);
        }
        return new ObjectId(id);
    }
}