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

export const updateLibros = async() =>{
    try{
        const response = await axios.put(API_URL);
        return response.data;
    }catch(error){
        console.error("Error al actualizar data", error);
        return [];
    }
}