
import { createContext, useContext, useState } from "react";
import adminApi from "../services/adminApi";

const AdminContext = createContext(null);

export function AdminProvider({ children }) {
  const [admin, setAdmin] = useState(() => {
    const savedAdmin = sessionStorage.getItem("admin");
    return savedAdmin ? JSON.parse(savedAdmin) : null;
  });

  const [token, setToken] = useState(() => {
    return sessionStorage.getItem("adminToken") || null;
  });

  const login = async (email, password) => {
    const response = await adminApi.post("/login", {
      email,
      password,
    });

    const { token: newToken, admin: adminData } = response.data;

    sessionStorage.setItem("adminToken", newToken);
    sessionStorage.setItem("admin", JSON.stringify(adminData));

    setToken(newToken);
    setAdmin(adminData);

    return response.data;
  };

  const logout = () => {
    sessionStorage.removeItem("adminToken");
    sessionStorage.removeItem("admin");

    setToken(null);
    setAdmin(null);
  };

  return (
    <AdminContext.Provider
      value={{
        admin,
        token,
        isAuthenticated: Boolean(token && admin),
        login,
        logout,
      }}
    >
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const context = useContext(AdminContext);

  if (!context) {
    throw new Error("useAdmin must be used within an AdminProvider");
  }

  return context;
}
