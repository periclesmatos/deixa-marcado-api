import { Router } from "express";
import { clientController } from "./client.wiring.js";

const router = Router();

router.post("/", clientController.create);
router.get("/", clientController.findAll);
router.get("/:phone", clientController.findByPhone);

export { router as clientRoutes };
