import React, { createContext, useState, useContext, useEffect } from "react";
import { authAPI } from "../utils/api";

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState({
    show: false,
    message: "",
    type: "success",
  });

  const showToast = (message, type = "success") => {
    setToast({ show: true, message, type });
    // auto hide
    setTimeout(
      () => setToast({ show: false, message: "", type: "success" }),
      5000
    );
  };

  // new helper to hide immediately (used by Toast close button)
  const hideToast = () =>
    setToast({ show: false, message: "", type: "success" });

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      authAPI.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      checkAuth();
    } else {
      setLoading(false);
    }
  }, []);

  const checkAuth = async () => {
    try {
      const response = await authAPI.get("/me");
      setUser(response.data.user);
    } catch (error) {
      localStorage.removeItem("token");
      delete authAPI.defaults.headers.common["Authorization"];
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    try {
      const response = await authAPI.post("/login", { email, password });
      const { token, user } = response.data;

      localStorage.setItem("token", token);
      authAPI.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      setUser(user);

      showToast("Login successful!", "success");
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.message || "Login failed";
      showToast(message, "error");
      return { success: false, message };
    }
  };

  const register = async (userData) => {
    try {
      const response = await authAPI.post("/register", userData);
      const { token, user } = response.data;

      localStorage.setItem("token", token);
      authAPI.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      setUser(user);

      showToast("Registration successful!", "success");
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.message || "Registration failed";
      showToast(message, "error");
      return { success: false, message };
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    delete authAPI.defaults.headers.common["Authorization"];
    setUser(null);
    showToast("Logged out successfully", "success");
  };

  const updateProfile = async (profileData) => {
    try {
      const response = await authAPI.put("/profile", profileData);
      setUser(response.data.user);
      showToast("Profile updated successfully!", "success");
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.message || "Profile update failed";
      showToast(message, "error");
      return { success: false, message };
    }
  };

  const value = {
    user,
    login,
    register,
    logout,
    updateProfile,
    loading,
    toast,
    showToast,
    hideToast,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
