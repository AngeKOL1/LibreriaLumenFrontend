import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Header } from "./Components/Header";
import { ListaLibros } from "./Components/ListaLibros";
import { Login } from "./Components/Login";
import { AuthProvider } from "./Context/AuthContext";
import "./App.css";


function App() {
  return (
    <AuthProvider>
      <Router>
        <Header />
        <Routes>
          <Route path="/" element={<ListaLibros />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
