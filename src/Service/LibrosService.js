import axios from "axios";

const API_URL = "http://localhost:8080/libros";

export const getLibros = async () => {
  try {
    const response = await axios.get(API_URL);
    return response.data;
  } catch (error) {
    console.error("Error al obtener libros:", error);
    return [];
  }
};

export const restarStockLibro = async (id, token) => {
  try {
    const response = await axios.put(
      `${API_URL}/stockLibro/${id}`,
      {}, // body vacío
      {
        headers: {
          Authorization: `Bearer ${token}`, 
        },
      }
    );
    return response.data;
  } catch (error) {
    console.error("Error al restar stock:", error);
    throw error;
  }
};

export const createLibro = async (libro, token) => {
  try {
    const response = await axios.post(API_URL, libro, {
      headers: {
        Authorization: `Bearer ${token}`, 
      },
    });
    return response.data;
  } catch (error) {
    console.error("Error al crear libro:", error);
    throw error;
  }
};
