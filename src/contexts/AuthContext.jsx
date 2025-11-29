import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext(undefined);

export function AuthProvider({ children }) {
  const [admin, setAdmin] = useState(null);

  useEffect(() => {
    const savedAdmin = localStorage.getItem("currentAdmin");
    if (savedAdmin) {
      setAdmin(JSON.parse(savedAdmin));
    }

    const adminsData = localStorage.getItem("admins");
    if (!adminsData) {
      const dummyAdmins = [
        {
          id: "1",
          name: "Admin Test",
          email: "admin@test.com",
          phone: "081234567890",
          location: "Jakarta",
          password: "123456",
        },
        {
          id: "2",
          name: "Satrio Tanjung",
          email: "satrio@test.com",
          phone: "082345678901",
          location: "Bandung",
          password: "123456",
        },
      ];
      localStorage.setItem("admins", JSON.stringify(dummyAdmins));
    }
  }, []);

  const register = async (name, email, phone, location, password) => {
    try {
      const adminsData = localStorage.getItem("admins");
      const admins = adminsData ? JSON.parse(adminsData) : [];

      const existingAdmin = admins.find((a) => a.email === email);
      if (existingAdmin) return false;

      const newAdmin = { id: Date.now().toString(), name, email, phone, location, password };
      admins.push(newAdmin);
      localStorage.setItem("admins", JSON.stringify(admins));
      return true;
    } catch (error) {
      console.error("Register error:", error);
      return false;
    }
  };

  const login = async (email, password) => {
    try {
      const adminsData = localStorage.getItem("admins");
      const admins = adminsData ? JSON.parse(adminsData) : [];

      const foundAdmin = admins.find((a) => a.email === email && a.password === password);
      if (foundAdmin) {
        const adminData = { id: foundAdmin.id, name: foundAdmin.name, phone: foundAdmin.phone, location: foundAdmin.location, email: foundAdmin.email };
        setAdmin(adminData);
        localStorage.setItem("currentAdmin", JSON.stringify(adminData));
        return true;
      }
      return false;
    } catch (error) {
      console.error("Login error:", error);
      return false;
    }
  };

  const logout = () => {
    setAdmin(null);
    localStorage.removeItem("currentAdmin");
  };

  return (
    <AuthContext.Provider value={{ admin, login, register, logout, isAuthenticated: !!admin }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
