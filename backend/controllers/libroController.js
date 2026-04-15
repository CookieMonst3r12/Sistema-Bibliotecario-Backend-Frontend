const Libro = require("../models/Libro");

// Obtener todos los libros
const obtenerLibros = async (req, res) => {
    try {
        const libros = await Libro.find().sort({ createdAt: -1 });
        res.json({
            success: true,
            count: libros.length,
            data: libros
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error al obtener libros"
        });
    }
};

// Obtener un libro por ID (usando _id de MongoDB)
const obtenerLibroPorId = async (req, res) => {
    try {
        const libro = await Libro.findById(req.params.id);
        if (!libro) {
            return res.status(404).json({
                success: false,
                message: "Libro no encontrado"
            });
        }
        res.json({
            success: true,
            data: libro
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error al obtener el libro"
        });
    }
};

// Crear un nuevo libro
const crearLibro = async (req, res) => {
    try {
        const { titulo, autor, isbn, editorial, anioPublicacion, disponibles, categoria } = req.body;

        if (!titulo || !autor) {
            return res.status(400).json({
                success: false,
                message: "El título y autor son obligatorios"
            });
        }

        const nuevoLibro = new Libro({
            titulo,
            autor,
            isbn,
            editorial,
            anioPublicacion,
            disponibles: disponibles || 1,
            categoria
        });

        await nuevoLibro.save();

        res.status(201).json({
            mensaje: "Libro creado exitosamente ✅"
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({
                success: false,
                message: "Ya existe un libro con ese ISBN"
            });
        }
        console.error("Error:", error);
        res.status(500).json({
            success: false,
            message: "Error al crear el libro"
        });
    }
};

// Actualizar un libro por ID (usando _id de MongoDB)
const actualizarLibro = async (req, res) => {
    try {
        const libro = await Libro.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!libro) {
            return res.status(404).json({
                success: false,
                message: "Libro no encontrado"
            });
        }

        res.json({
            mensaje: "Libro actualizado exitosamente ✅"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error al actualizar el libro"
        });
    }
};

// Eliminar un libro por ID (usando _id de MongoDB)
const eliminarLibro = async (req, res) => {
    try {
        const libro = await Libro.findByIdAndDelete(req.params.id);

        if (!libro) {
            return res.status(404).json({
                success: false,
                message: "Libro no encontrado"
            });
        }

        res.json({
            mensaje: "Libro eliminado exitosamente ✅"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error al eliminar el libro"
        });
    }
};

module.exports = {
    obtenerLibros,
    obtenerLibroPorId,
    crearLibro,
    actualizarLibro,
    eliminarLibro
};