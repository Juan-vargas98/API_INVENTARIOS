// src/middlewares/roleMiddleware.js

// 1. Añadir 'export' a la declaración de la función
export function authorizeRoles(...rolesPermitidos) {
    return (req, res, next) => {
        // req.user fue poblado por authenticateToken
        if (!req.user || !req.user.role) 
            return res.status(401).json({ message: "No autenticado o rol no disponible." });

        if (!rolesPermitidos.includes(req.user.role))
            return res.status(403).json({ message: "Acceso denegado por rol." });

        next();
    };
}

// 2. ¡ELIMINAR ESTA LÍNEA! (O la versión con module.exports)
// module.exports = { authorizeRoles };