// src/routes/inventoryRoutes.js

import express from "express"; // 1. Usar 'import' en lugar de 'require'
// 2. Importar los middlewares usando la sintaxis de ES Modules
import { authenticateToken } from "../middlewares/authMiddleware.js";
import { authorizeRoles } from "../middlewares/roleMiddleware.js";

const router = express.Router();

// Simulamos los controladores CRUD de inventario (reemplaza con tus controladores reales)
const InventoryCtrl = {
    list: (req, res) => res.json({ message: "Listado de inventarios. Acceso para: " + req.user.role }),
    create: (req, res) => res.json({ message: "Inventario creado por: " + req.user.role }),
    update: (req, res) => res.json({ message: "Inventario actualizado por: " + req.user.role }),
    delete: (req, res) => res.json({ message: "Inventario eliminado por: " + req.user.role }),
};

// 1. Listar Inventarios: Docente y Administrador (Requisito 3)
router.get(
    "/", 
    authenticateToken, 
    authorizeRoles("administrador", "docente"), 
    InventoryCtrl.list
);

// 2. Crear, Editar, Eliminar Inventarios: Solo Administrador (Requisito 2)
router.post(
    "/", 
    authenticateToken, 
    authorizeRoles("administrador"), 
    InventoryCtrl.create
);

router.put(
    "/:id", 
    authenticateToken, 
    authorizeRoles("administrador"), 
    InventoryCtrl.update
);

router.delete(
    "/:id", 
    authenticateToken, 
    authorizeRoles("administrador"), 
    InventoryCtrl.delete
);

// 3. ¡CAMBIO CLAVE! Exportar usando sintaxis de ES Modules
export default router;