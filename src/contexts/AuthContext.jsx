import React, { createContext, useState, useEffect } from "react";
import { login as apiLogin, register as apiRegister } from "../services/api";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedAuth = localStorage.getItem("user");
    if (storedAuth) {
      const authData = JSON.parse(storedAuth);
      if (authData.user) {
        setUser(authData.user);
      }
    }
    setLoading(false);
  }, []);

  const login = async (credentials) => {
    const response = await apiLogin(credentials);
    localStorage.setItem("user", JSON.stringify(response.data));
    if (response.data.user) {
      setUser(response.data.user);
      return response.data.user;
    }
    return null;
  };

  const register = async (userData) => {
    const response = await apiRegister(userData);
    localStorage.setItem("user", JSON.stringify(response.data));
    if (response.data.user) {
      setUser(response.data.user);
      return response.data.user;
    }
    return null;
  };

  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
