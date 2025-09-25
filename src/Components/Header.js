import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../Context/AuthContext";

export const Header = () => {
  const { auth, logout } = useAuth();
  const navigate = useNavigate();

  const handleLoginClick = () => {
    navigate("/login");
  };

  const handleLogoutClick = () => {
    logout();
    navigate("/"); // vuelve al inicio después de cerrar sesión
  };

  return (
    <header className="header">
      <div className="header-logo">LUMIA</div>
      {!auth.token ? (
        <button className="header-login-btn" onClick={handleLoginClick}>
          Login
        </button>
      ) : (
        <button className="header-logout-btn" onClick={handleLogoutClick}>
          Cerrar Sesión
        </button>
      )}
    </header>
  );
};
