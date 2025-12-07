// src/controllers/authController.js

// 1. Usar 'import' en lugar de 'require'
import User from '../models/User.js'; 
import { hashPassword, comparePassword } from '../services/hashService.js';
import jwt from 'jsonwebtoken';

// -----------------------------------------------------
// FUNCIÓN LOGIN (Genera JWT)
// -----------------------------------------------------
export async function login(req, res) { // 2. Usar 'export'
    try {
        const { email, password } = req.body;
        
        const user = await User.findOne({ email });
        if (!user) return res.status(401).json({ message: "Credenciales inválidas" });

        const ok = await comparePassword(password, user.password);
        if (!ok) return res.status(401).json({ message: "Credenciales inválidas" });

        // Generar JWT (IMPORTANTE: incluir el rol)
        const token = jwt.sign(
            { id: user._id, role: user.role, name: user.name, email: user.email },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES_IN || '1h' }
        );

        res.json({ token, user: { id: user._id, role: user.role, email: user.email } });
    } catch (err) {
        res.status(500).json({ message: "Error interno del servidor" });
    }
}

// -----------------------------------------------------
// FUNCIÓN CREAR USUARIO (Encripta la contraseña)
// -----------------------------------------------------
export async function createUser(req, res) { // 3. Usar 'export'
    try {
        const { name, email, password, role } = req.body;

        if (!password || !role) {
            return res.status(400).json({ message: "La contraseña y el rol son requeridos." });
        }
        
        let user = await User.findOne({ email });
        if (user) return res.status(400).json({ message: "El usuario ya existe." });

        // Encriptar la contraseña antes de guardar
        const hashedPassword = await hashPassword(password);

        user = new User({
            name,
            email,
            password: hashedPassword, // Se guarda el hash
            role: role.toLowerCase() 
        });

        await user.save();
        res.status(201).json(user);

    } catch (err) {
        res.status(500).json({ message: "Error al crear usuario", error: err.message });
    }
}

// 4. ELIMINAR la línea 'module.exports = { login, createUser };'