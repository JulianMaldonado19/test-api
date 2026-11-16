import { Router } from "express";
import demoRoutes from "../../modules/demo/demo.routes";
import productRoutes from "../../modules/demo/product/product.routes";
import perroRoutes from "../../modules/demo/perro/perro.routes";

const router = Router();

router.use("/demo", demoRoutes);
router.use("/product", productRoutes);
router.use("/perro", perroRoutes);

export default router;
