import { Router } from "express";
import { PerroController } from "./perro.controller";
import { asyncHandler } from "../../../shared/middlewares/asyncHandler";
 
const router = Router();
const perroController = new PerroController();
 
router.post("/", asyncHandler(perroController.create));
router.get("/", asyncHandler(perroController.findAll));
router.get("/:id", asyncHandler(perroController.findById));
router.put("/:id", asyncHandler(perroController.update));
router.delete("/:id", asyncHandler(perroController.delete));
 
export default router;
 