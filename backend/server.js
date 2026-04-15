const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const mongoose = require("mongoose");

dotenv.config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Conectar a MongoDB
mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log("✅ MongoDB conectado correctamente"))
    .catch((err) => console.error("❌ Error al conectar a MongoDB:", err.message));

// Ruta de prueba
app.get("/", (req, res) => {
    res.json({
        mensaje: "API del Sistema de Gestión Bibliotecario",
        version: "1.0",
        endpoints: {
            libros: "/api/libros"
        }
    });
});

// Rutas de la API
app.use("/api/libros", require("./routes/libros"));

// Manejo de rutas no encontradas
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "La ruta no existe"
    });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});