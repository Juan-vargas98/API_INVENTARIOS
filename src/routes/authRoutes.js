// src/routes/authRoutes.js

import express from "express"; 
// 1. IMPORTAR FUNCIONES: Debes agregar la importación de login y createUser
import { login, createUser } from "../controllers/authController.js"; 

const router = express.Router();

// Rutas
router.post("/login", login); 
router.post("/register", createUser); 

// Exportar por defecto para ES Modules
export default router;