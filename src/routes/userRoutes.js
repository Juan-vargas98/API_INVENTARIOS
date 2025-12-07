// src/routes/userRoutes.js
const express = require("express");
const router = express.Router();
const { authenticateToken } = require("../middlewares/authMiddleware");
const { authorizeRoles } = require("../middlewares/roleMiddleware");
const { createUser } = require("../controllers/authController"); // Reutilizamos createUser

// Simulamos el controlador de listado
const UserCtrl = {
    list: (req, res) => res.json({ message: "Listado de usuarios. Acceso para: " + req.user.role }),
};

// 1. Crear Usuario: Solo Administrador (Requisito)
router.post(
    "/", 
    authenticateToken, 
    authorizeRoles("administrador"), 
    createUser
);

// 2. Listar Usuarios: Solo Administrador
router.get(
    "/", 
    authenticateToken, 
    authorizeRoles("administrador"), 
    UserCtrl.list
);

module.exports = router;