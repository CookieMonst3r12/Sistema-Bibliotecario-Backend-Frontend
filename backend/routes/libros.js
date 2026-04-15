const express = require("express");
const router = express.Router();
const {
    obtenerLibros,
    obtenerLibroPorId,
    crearLibro,
    actualizarLibro,
    eliminarLibro
} = require("../controllers/libroController");

// GET /api/libros - Obtener todos los libros
router.get("/", obtenerLibros);

// GET /api/libros/:id - Obtener un libro por ID
router.get("/:id", obtenerLibroPorId);

// POST /api/libros - Crear un nuevo libro
router.post("/", crearLibro);

// PUT /api/libros/:id - Actualizar un libro
router.put("/:id", actualizarLibro);

// DELETE /api/libros/:id - Eliminar un libro
router.delete("/:id", eliminarLibro);

module.exports = router;