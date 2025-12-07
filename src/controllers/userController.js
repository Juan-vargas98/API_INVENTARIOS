const User = require('../models/User');
const { hashPassword } = require('../services/hashService');

async function createUser(req, res) {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password)
      return res.status(400).json({ message: "Faltan datos" });

    const allowed = ['administrador', 'docente'];
    if (role && !allowed.includes(role))
      return res.status(400).json({ message: "Rol no válido" });

    const exists = await User.findOne({ email });
    if (exists) return res.status(409).json({ message: "Email ya registrado" });

    const hashed = await hashPassword(password);

    const user = new User({
      name,
      email,
      password: hashed,
      role: role || "docente"
    });

    await user.save();

    res.status(201).json({ message: "Usuario creado", user: {
      id: user._id, name: user.name, email: user.email, role: user.role
    }});
  } catch (err) {
    res.status(500).json({ message: "Error interno" });
  }
}

module.exports = { createUser };
