// src/middlewares/authMiddleware.js

import jwt from 'jsonwebtoken'; // 1. Usar 'import' en lugar de 'const jwt = require(...)'

export function authenticateToken(req, res, next) { // 2. Usar 'export' para la función
    const header = req.headers["authorization"];
    if (!header) return res.status(401).json({ message: "Token no enviado." });

    const token = header.split(" ")[1];
    if (!token) return res.status(401).json({ message: "Token inválido." });

    jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
        if (err) {
            return res.status(403).json({ message: "Token expirado o inválido." });
        }
        // Adjuntar la data del usuario (con role) a la petición
        req.user = user; 
        next();
    });
}
// 3. Eliminar 'module.exports = { authenticateToken };'