const mongoose = require("mongoose");

const LibroSchema = new mongoose.Schema({
    titulo: {
        type: String,
        required: true,
        trim: true
    },
    autor: {
        type: String,
        required: true,
        trim: true
    },
    isbn: {
        type: String,
        unique: true,
        trim: true
    },
    editorial: {
        type: String,
        trim: true
    },
    anioPublicacion: {
        type: Number
    },
    disponibles: {
        type: Number,
        default: 1,
        min: 0
    },
    categoria: {
        type: String,
        default: "General"
    }
}, {
    timestamps: true
});

module.exports = mongoose.model("Libro", LibroSchema);