import { useState } from "react";

import axios from "axios";
import { AuthContext } from "./auth";

export const AuthProvider = ({ children }) => {
  const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:5000/api/v1";

  const [loading, setLoading] = useState(false);

  const [token, setToken] = useState(() => localStorage.getItem("token"));

  const [user, setUser] = useState(() => {
    try {
      const storedUser = localStorage.getItem("user");
      return storedUser ? JSON.parse(storedUser) : null;
    } catch {
      localStorage.removeItem("user");
      return null;
    }
  });

  const signup = async (data) => {
    setLoading(true);
    try {
      const res = await axios.post(`${apiUrl}/auth/signup`, data, {
        headers: {
          "Content-Type": "application/json",
        },
        timeout: 15000,
      });

      const authData = res.data?.data;

      if (!authData?.token || !authData?.user) {
        throw new Error("The signup response was incomplete. Please try again.");
      }

      const safeUser = { ...authData.user };
      delete safeUser.password;

      setToken(authData.token);
      setUser(safeUser);

      localStorage.setItem("token", authData.token);
      localStorage.setItem("user", JSON.stringify(safeUser));

      return { success: true, user: safeUser };
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        (error.code === "ECONNABORTED"
          ? "Signup is taking too long. Please try again"
          : error?.message || "Signup Failed.");

      return { success: false, message };
    } finally {
      setLoading(false);
    }
  };

  

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  };

  const values = {
    loading,
    token,
    user,
    signup,
    logout,
  };

  return <AuthContext.Provider value={values}>{children}</AuthContext.Provider>;
};
