import React, { createContext, useState, useContext } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState({ token: null, rol: null });

  const login = (token, rol) => {
    setAuth({ token, rol });
    localStorage.setItem("auth", JSON.stringify({ token, rol }));
  };

  const logout = () => {
    setAuth({ token: null, rol: null });
    localStorage.removeItem("auth");
  };

  return (
    <AuthContext.Provider value={{ auth, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
