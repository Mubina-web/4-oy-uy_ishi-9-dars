import { Router } from "express";
import controller from "../controllers/category.controller.js";
import validateBody from "../middlewares/validateBody.js";

const router = Router();

router
    .post("/", validateBody, controller.create)
    .get("/", controller.findAll)
    .get("/:id", controller.findOne)
    .put("/:id", validateBody, controller.update)
    .delete("/:id", controller.delete);

export default router;
