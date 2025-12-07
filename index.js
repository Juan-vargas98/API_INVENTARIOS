// index.js (Asumiendo que estás usando ES Modules con "type": "module" en package.json)

import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";

// Importación de Middlewares (Asegúrate de que tus archivos usan 'export' si usas 'import')
import { authenticateToken } from "./src/middlewares/authMiddleware.js";

// Importación de Rutas
import productoRoutes from "./src/routes/productoRoutes.js";
import authRoutes from "./src/routes/authRoutes.js"; // ¡IMPORTANTE!
import inventoryRoutes from "./src/routes/inventoryRoutes.js"; // ¡IMPORTANTE!

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Conexión a MongoDB
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("✔ Conectado a MongoDB"))
  .catch((err) => console.error("❌ Error al conectar a MongoDB:", err));

// Ruta pública (Home)
app.get("/", (req, res) => {
  res.send("API Inventarios funcionando");
});

// --- USO DE RUTAS PROTEGIDAS Y PÚBLICAS ---

// 1. RUTAS DE AUTENTICACIÓN (PÚBLICAS: /login y /register)
app.use("/api/v1/auth", authRoutes); // SOLUCIONA EL 404

// 2. RUTAS PROTEGIDAS DE INVENTARIOS
app.use("/api/v1/inventarios", inventoryRoutes);

// 3. OTRAS RUTAS (Ej: Productos)
app.use("/api/productos", productoRoutes); 

// Puerto
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});