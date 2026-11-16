import { Request, Response } from "express";
import { PerroService } from "./perro.service";
 
export class PerroController {
 
    private readonly perroService = new PerroService();
 
    create = async (req: Request, res: Response): Promise<void> => {
        const perro = await this.perroService.create(req.body);
        res.status(201).json(perro);
    };
 
    findAll = async (_req: Request, res: Response): Promise<void> => {
        const perros = await this.perroService.findAll();
        res.status(200).json(perros);
    };
 
    findById = async (req: Request<{ id: string }>, res: Response): Promise<void> => {
        const perro = await this.perroService.findById(req.params.id);
        res.status(200).json(perro);
    };
 
    update = async (req: Request<{ id: string }>, res: Response): Promise<void> => {
        const perro = await this.perroService.update(req.params.id, req.body);
        res.status(200).json(perro);
    };
 
    delete = async (req: Request<{ id: string }>, res: Response): Promise<void> => {
        await this.perroService.delete(req.params.id);
        res.status(204).send();
    };
}