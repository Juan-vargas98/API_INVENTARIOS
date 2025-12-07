require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");

const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const inventoryRoutes = require("./routes/inventoryRoutes");

const app = express();

app.use(cors());
app.use(bodyParser.json());

// Rutas
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/inventories", inventoryRoutes);

// Conectar BD y arrancar servidor
mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("Mongo conectado");
    app.listen(process.env.PORT, () =>
      console.log("Servidor corriendo en puerto", process.env.PORT)
    );
  })
  .catch(err => console.error("Error Mongo:", err));
