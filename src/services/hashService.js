// src/services/hashService.js

import bcrypt from 'bcryptjs'; // 1. Usar 'import' en lugar de 'require'

// 2. Usar 'export' para la primera función
export async function hashPassword(plain) { 
    const salt = await bcrypt.genSalt(10);
    return await bcrypt.hash(plain, salt);
}

// 3. Usar 'export' para la segunda función
export async function comparePassword(plain, hashed) { 
    return await bcrypt.compare(plain, hashed);
}

// 4. ¡ELIMINAR la línea 'module.exports = { hashPassword, comparePassword };'!