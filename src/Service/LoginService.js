import axios from "axios";
import { jwtDecode } from "jwt-decode";

const API_URL = "http://localhost:8080/login";

export const loginRequest = async (correo, password) => {
  try {
    const response = await axios.post(API_URL, { correo, password });

    // El backend devuelve solo el token
    const token = response.data.access_token;

    // Decodificamos el rol desde el JWT
    const decoded = jwtDecode(token); 
    const rol = decoded.role;

    return { token, rol };
  } catch (error) {
    console.error("Error al hacer login:", error.response || error);
    throw error;
  }
};
