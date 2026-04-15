import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

const FormularioLibro = ({ onLibroCreado }) => {
  const [titulo, setTitulo] = useState('');
  const [autor, setAutor] = useState('');
  const [isbn, setIsbn] = useState('');
  const [editorial, setEditorial] = useState('');
  const [anioPublicacion, setAnioPublicacion] = useState('');
  const [disponibles, setDisponibles] = useState(1);
  const [categoria, setCategoria] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post('http://localhost:4000/api/libros', {
        titulo,
        autor,
        isbn,
        editorial,
        anioPublicacion,
        disponibles,
        categoria
      });

      toast.success(response.data.mensaje);

      // Limpiar formulario
      setTitulo('');
      setAutor('');
      setIsbn('');
      setEditorial('');
      setAnioPublicacion('');
      setDisponibles(1);
      setCategoria('');

      // Actualizar lista
      if (onLibroCreado) onLibroCreado();

    } catch (error) {
      toast.error(error.response?.data?.message || 'Error al crear libro');
    }
  };

  return (
    <div className="formulario">
      <h2>📖 Agregar Nuevo Libro</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Título *"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Autor *"
          value={autor}
          onChange={(e) => setAutor(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="ISBN"
          value={isbn}
          onChange={(e) => setIsbn(e.target.value)}
        />
        <input
          type="text"
          placeholder="Editorial"
          value={editorial}
          onChange={(e) => setEditorial(e.target.value)}
        />
        <input
          type="number"
          placeholder="Año de publicación"
          value={anioPublicacion}
          onChange={(e) => setAnioPublicacion(e.target.value)}
        />
        <input
          type="number"
          placeholder="Ejemplares disponibles"
          value={disponibles}
          onChange={(e) => setDisponibles(e.target.value)}
          min="0"
        />
        <input
          type="text"
          placeholder="Categoría"
          value={categoria}
          onChange={(e) => setCategoria(e.target.value)}
        />
        <button type="submit">➕ Agregar Libro</button>
      </form>
    </div>
  );
};

export default FormularioLibro;