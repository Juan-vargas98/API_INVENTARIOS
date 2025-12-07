// src/models/User.js

import mongoose from 'mongoose'; // 1. Usar 'import' en lugar de 'require'

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true }, // Contraseña encriptada
    role: {
        type: String,
        enum: ['administrador', 'docente'],
        default: 'docente'
    },
    dateCreated: { type: Date, default: Date.now },
    dateUpdated: { type: Date, default: Date.now },
});

// 2. Usar 'export default' para exportar el modelo
const User = mongoose.model('User', userSchema);
export default User;
