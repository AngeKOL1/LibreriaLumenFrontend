import React, { useEffect, useState } from 'react';
import { getLibros } from '../Service/LibrosService';
import { useAuth } from '../Context/AuthContext';

export const ListaLibros = () => {
  const [libros, setLibros] = useState([]);
  const { auth } = useAuth();

  useEffect(() => {
    const fetchLibros = async () => {
      const data = await getLibros();
      setLibros(data);
    };
    fetchLibros();
  }, []);

  return (
    <div className="lista-libros-container">
      <h1 className="titulo-libros">Lista de Libros</h1>
      {libros.length === 0 ? (
        <p className="mensaje-vacio">No hay libros disponibles</p>
      ) : (
        <ul className="lista-libros">
          {libros.map((libro) => (
            <li key={libro.id} className="libro-item">
              <h2 className="libro-titulo">{libro.titulo}</h2>
              <p className="libro-autor">Autor: {libro.autor}</p>
              <p className="libro-anio">Año: {libro.anio}</p>

              {/* Mostrar botones según rol */}
              {auth.token && auth.rol === "USUARIO" && (
                <div className="acciones-libro">
                  <button className="btn-ver">Ver más</button>
                  <button className="btn-comprar">Comprar</button>
                </div>
              )}
              {auth.token && auth.rol === "ADMIN" && (
                <div className="acciones-libro">
                  <button className="btn-agregar">Agregar Libro</button>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
