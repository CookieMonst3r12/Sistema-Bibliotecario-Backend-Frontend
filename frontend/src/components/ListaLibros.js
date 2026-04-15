import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { FaTrash, FaEdit } from 'react-icons/fa';

const ListaLibros = ({ refresh }) => {
  const [libros, setLibros] = useState([]);
  const [loading, setLoading] = useState(true);

  const cargarLibros = async () => {
    try {
      const response = await axios.get('http://localhost:4000/api/libros');
      setLibros(response.data.data);
    } catch (error) {
      toast.error('Error al cargar libros');
    } finally {
      setLoading(false);
    }
  };

  const eliminarLibro = async (id, titulo) => {
    if (window.confirm(`¿Eliminar "${titulo}"?`)) {
      try {
        const response = await axios.delete(`http://localhost:4000/api/libros/${id}`);
        toast.success(response.data.mensaje);
        cargarLibros();
      } catch (error) {
        toast.error('Error al eliminar libro');
      }
    }
  };

  useEffect(() => {
    cargarLibros();
  }, [refresh]);

  if (loading) return <div>Cargando libros...</div>;

  return (
    <div className="lista">
      <h2>📚 Lista de Libros</h2>
      {libros.length === 0 ? (
        <p>No hay libros registrados</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Título</th>
              <th>Autor</th>
              <th>ISBN</th>
              <th>Disponibles</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {libros.map((libro) => (
              <tr key={libro._id}>
                <td>{libro.titulo}</td>
                <td>{libro.autor}</td>
                <td>{libro.isbn || '-'}</td>
                <td>{libro.disponibles}</td>
                <td>
                  <button onClick={() => eliminarLibro(libro._id, libro.titulo)}>
                    <FaTrash /> Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ListaLibros;