import React, { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
    const [libros, setLibros] = useState([]);
    const [titulo, setTitulo] = useState("");
    const [autor, setAutor] = useState("");
    const [anio, setAnio] = useState("");
    const [cantidad, setCantidad] = useState(1);

    // Cargar libros al iniciar
    useEffect(() => {
        cargarLibros();
    }, []);

    const cargarLibros = async () => {
        try {
            const res = await axios.get("http://localhost:5000/api/libros");
            if (res.data.success) {
                setLibros(res.data.data);
            }
        } catch (error) {
            console.error("Error al cargar libros:", error);
            alert("Error al cargar la lista de libros");
        }
    };

    // Agregar libro
    const agregarLibro = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post("http://localhost:5000/api/libros", {
                titulo,
                autor,
                anioPublicacion: anio,
                disponibles: cantidad
            });
            alert(res.data.mensaje);
            setTitulo("");
            setAutor("");
            setAnio("");
            setCantidad(1);
            cargarLibros();
        } catch (error) {
            console.error("Error:", error);
            if (error.response) {
                alert(`Error: ${error.response.data.message}`);
            } else {
                alert("Error al crear el libro");
            }
        }
    };

    // Eliminar libro
    const eliminarLibro = async (id) => {
        if (!id) {
            alert("ID de libro no válido");
            return;
        }

        if (window.confirm("¿Eliminar este libro?")) {
            try {
                const res = await axios.delete(`http://localhost:5000/api/libros/${id}`);
                alert(res.data.mensaje);
                cargarLibros();
            } catch (error) {
                console.error("Error detallado:", error);
                if (error.response) {
                    alert(`Error: ${error.response.data.message || "No se pudo eliminar"}`);
                } else if (error.request) {
                    alert("Error: No se pudo conectar con el servidor");
                } else {
                    alert(`Error: ${error.message}`);
                }
            }
        }
    };

    return (
        <div className="App">
            <h1>📚 Sistema de Gestión Bibliotecario</h1>

            <form onSubmit={agregarLibro}>
                <input
                    type="text"
                    placeholder="Título"
                    value={titulo}
                    onChange={(e) => setTitulo(e.target.value)}
                    required
                />
                <input
                    type="text"
                    placeholder="Autor"
                    value={autor}
                    onChange={(e) => setAutor(e.target.value)}
                    required
                />
                <input
                    type="number"
                    placeholder="Año de publicación"
                    value={anio}
                    onChange={(e) => setAnio(e.target.value)}
                    min="1900"
                    max="2026"
                />
                <input
                    type="number"
                    placeholder="Cantidad de ejemplares"
                    value={cantidad}
                    onChange={(e) => setCantidad(e.target.value)}
                    min="1"
                    max="100"
                    required
                />
                <button type="submit">➕ Agregar Libro</button>
            </form>

            <h2>Lista de Libros</h2>
            {libros.length === 0 ? (
                <p>No hay libros registrados</p>
            ) : (
                <table border="1">
                    <thead>
                        <tr>
                            <th>Título</th>
                            <th>Autor</th>
                            <th>Año</th>
                            <th>Disponibles</th>
                            <th>Acción</th>
                        </tr>
                    </thead>
                    <tbody>
                        {libros.map((libro) => (
                            <tr key={libro._id}>
                                <td>{libro.titulo}</td>
                                <td>{libro.autor}</td>
                                <td>{libro.anioPublicacion || "-"}</td>
                                <td style={{
                                    textAlign: "center",
                                    fontWeight: "bold",
                                    color: libro.disponibles > 0 ? "#4CAF50" : "#f44336"
                                }}>
                                    {libro.disponibles || 0}
                                </td>
                                <td>
                                    <button onClick={() => eliminarLibro(libro._id)}>
                                        🗑️ Eliminar
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}

export default App;