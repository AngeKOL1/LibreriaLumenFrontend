import React, { useState } from "react";
import { createLibro } from "../Service/LibrosService";

export default function NuevoLibro() {
  const [nombre, setNombre] = useState("");
  const [autor, setAutor] = useState("");
  const [precio, setPrecio] = useState("");
  const [imagenURL, setImagenURL] = useState("");
  const [stock, setStock] = useState("");
  const [mensaje, setMensaje] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const nuevoLibro = {
      nombre,
      autor,
      precio: parseFloat(precio),
      imagenURL,
      stock: parseInt(stock),
    };

    try {
      await createLibro(nuevoLibro);
      setMensaje("✅ Libro agregado correctamente");

      // Limpiar formulario
      setNombre("");
      setAutor("");
      setPrecio("");
      setImagenURL("");
      setStock("");
    } catch (error) {
      setMensaje("❌ Error al agregar el libro");
    }
  };

  return (
    <div className="form-container">
      <h2>Agregar Nuevo Libro</h2>
      <form onSubmit={handleSubmit} className="form-libro">
        <div className="form-group">
          <label htmlFor="nombre">Nombre:</label>
          <input
            type="text"
            id="nombre"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="autor">Autor:</label>
          <input
            type="text"
            id="autor"
            value={autor}
            onChange={(e) => setAutor(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="precio">Precio:</label>
          <input
            type="number"
            step="0.01"
            id="precio"
            value={precio}
            onChange={(e) => setPrecio(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="imagenURL">Imagen URL:</label>
          <input
            type="text"
            id="imagenURL"
            value={imagenURL}
            onChange={(e) => setImagenURL(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="stock">Stock:</label>
          <input
            type="number"
            id="stock"
            value={stock}
            onChange={(e) => setStock(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="btn-guardar">Guardar</button>
      </form>

      {mensaje && <p className="mensaje">{mensaje}</p>}
    </div>
  );
}
