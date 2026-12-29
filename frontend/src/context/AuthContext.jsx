import { useState } from "react";
import { AuthContext } from "./authContext";
import { loginUser, registerUser } from "../api/authApi";


const getInitialAuth = () => {
  try {
    const token = localStorage.getItem("token");
    const savedUser = localStorage.getItem("user");

    if (token && savedUser) {
      return {
        token,
        user: JSON.parse(savedUser),
      };
    }
  } catch {
    console.error("Invalid authentication data in localStorage");
  }

  localStorage.removeItem("token");
  localStorage.removeItem("user");

  return {
    token: null,
    user: null,
  };
};

export const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState(getInitialAuth);

  const login = async (userData) => {
    const response = await loginUser(userData);

    localStorage.setItem("token", response.token);
    localStorage.setItem("user", JSON.stringify(response.user));

    setAuth({
      token: response.token,
      user: response.user,
    });

    return response;
  };

  const register = async (userData) => {
    return await registerUser(userData);
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setAuth({
      token: null,
      user: null,
    });
  };

  return (
    <AuthContext.Provider
      value={{
        user: auth.user,
        token: auth.token,
        loading: false,
        isAuthenticated: Boolean(auth.token),
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
