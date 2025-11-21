import React, { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  // Try to read user info from localStorage
  const [user, setUser] = useState(() =>
    JSON.parse(localStorage.getItem("user") || "null")
  );

  // Register user (demo: email/password saved to localStorage)
  const register = ({ email, password }) => {
    localStorage.setItem("registeredUser", JSON.stringify({ email, password }));
    setUser({ email });
    localStorage.setItem("user", JSON.stringify({ email }));
  };

  // Login user
  const login = ({ email, password }) => {
    const reg = JSON.parse(localStorage.getItem("registeredUser") || "{}");
    if (reg.email === email && reg.password === password) {
      setUser({ email });
      localStorage.setItem("user", JSON.stringify({ email }));
      return true;
    }
    return false;
  };

  // Logout user
  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider value={{ user, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
