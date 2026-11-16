import { getDb } from "../../../config/database";
import { Perro } from "./perro.model";
import { Collection, ObjectId } from "mongodb";
 
export class PerroRepository {
 
    private collection(): Collection<Perro> {
        return getDb().collection<Perro>("perro");
    }
 
    async create(data: Omit<Perro, "_id">): Promise<Perro> {
        const result = await this.collection().insertOne(data as Perro);
        return { _id: result.insertedId, ...data };
    }
 
    async findAll(): Promise<Perro[]> {
        return this.collection().find().sort({ createdAt: -1 }).toArray();
    }
 
    async findById(id: ObjectId): Promise<Perro | null> {
        return this.collection().findOne({ _id: id });
    }
 
    async update(id: ObjectId, changes: Partial<Perro>): Promise<Perro | null> {
        const result = await this.collection().findOneAndUpdate(
            { _id: id },
            { $set: changes },
            { returnDocument: "after" }
        );
        return result ?? null;
    }
 
    async delete(id: ObjectId): Promise<boolean> {
        const result = await this.collection().deleteOne({ _id: id });
        return result.deletedCount === 1;
    }
}