import { Router } from "express";
import CategoryController from "../controllers/category.controller.js";
import CategoryService from "../../application/use-cases/category.service.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { roleMiddleware } from "../middlewares/role.middleware.js";

// Importamos el repositorio de MySQL y el servicio de Mail
import CategoryMySQLRepository from "../../infrastructure/database/mysql/category.mysql.repository.js";

// inyeccion de dependencias
const categoryRepository = new CategoryMySQLRepository();
const categoryService = new CategoryService(categoryRepository);
const categoryController = new CategoryController(categoryService);

const router = Router();

router.post("/", authMiddleware, categoryController.createCategory);

router.get("/", authMiddleware, categoryController.getCategoriesByUserId);

router.put("/:id", authMiddleware, categoryController.updateCategory);

export default router;
