import React, { useEffect, useState } from "react";
import { getLibros, restarStockLibro } from "../Service/LibrosService";
import { useAuth } from "../Context/AuthContext";
import { useNavigate } from "react-router-dom";

export const ListaLibros = () => {
  const [libros, setLibros] = useState([]);
  const { auth } = useAuth();
  const navigate = useNavigate();

  const fetchLibros = async () => {
    const data = await getLibros();
    setLibros(data);
  };

  useEffect(() => {
    fetchLibros();
  }, []);

  const handleComprar = async (id) => {
    try {
      await restarStockLibro(id, auth.token); // 👈 ahora con token
      fetchLibros(); // recargar lista actualizada
    } catch (error) {
      console.error("Error al comprar libro:", error);
    }
  };

  const handleAgregarLibro = () => {
    navigate("/nuevo-libro");
  };

  return (
    <div className="lista-libros-container">
      <h1 className="titulo-libros">Lista de Libros</h1>
      {libros.length === 0 ? (
        <p className="mensaje-vacio">No hay libros disponibles</p>
      ) : (
        <ul className="lista-libros">
          {libros.map((libro) => (
            <li key={libro.idLibro} className="libro-item">
              <h2 className="libro-titulo">{libro.nombre}</h2>
              <p className="libro-autor">Autor: {libro.autor}</p>
              <p className="libro-precio">Precio: ${libro.precio}</p>
              <p className="libro-stock">Stock: {libro.stock}</p>
              <img
                src={libro.imagenURL}
                alt={libro.nombre}
                className="libro-imagen"
              />

              {/* Mostrar botones según rol */}
              {auth.token && auth.rol === "USUARIO" && (
                <div className="acciones-libro">
                  <button className="btn-ver">Ver más</button>
                  <button
                    className="btn-comprar"
                    onClick={() => handleComprar(libro.idLibro)}
                    disabled={libro.stock === 0}
                  >
                    {libro.stock === 0 ? "Agotado" : "Comprar"}
                  </button>
                </div>
              )}
            </li>
          ))}

          {/* Botón de agregar libro solo para ADMIN */}
          {auth.token && auth.rol === "ADMIN" && (
            <div className="acciones-libro">
              <button className="btn-agregar" onClick={handleAgregarLibro}>
                Agregar Libro
              </button>
            </div>
          )}
        </ul>
      )}
    </div>
  );
};
