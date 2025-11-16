// Di dalam file: frontend/src/AuthContext.jsx
import React, { createContext, useState, useContext, useEffect } from 'react';
import { jwtDecode } from 'jwt-decode'; // Import yang baru di-install
import axios from 'axios';

// Buat Context
const AuthContext = createContext();

// Buat "Provider" (komponen yang akan "membungkus" aplikasi Anda)
export const AuthProvider = ({ children }) => {
  const [authTokens, setAuthTokens] = useState(() => 
    localStorage.getItem('access_token') 
      ? localStorage.getItem('access_token') 
      : null
  );

  const [user, setUser] = useState(() => 
    localStorage.getItem('access_token')
      ? jwtDecode(localStorage.getItem('access_token')) 
      : null
  );

  // Fungsi yang akan dipanggil oleh LoginPage
  const loginUser = (tokens) => {
    setAuthTokens(tokens.access);
    setUser(jwtDecode(tokens.access));
    localStorage.setItem('access_token', tokens.access);
    localStorage.setItem('refresh_token', tokens.refresh);
  };

  // Fungsi untuk Logout
  const logoutUser = () => {
    setAuthTokens(null);
    setUser(null);
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
  };

  // Data yang akan dibagikan ke seluruh aplikasi
  const contextData = {
    user: user,
    authTokens: authTokens,
    loginUser: loginUser,
    logoutUser: logoutUser,
  };

  return (
    <AuthContext.Provider value={contextData}>
      {children}
    </AuthContext.Provider>
  );
};

// Hook custom agar lebih mudah dipakai
export const useAuth = () => {
  return useContext(AuthContext);
};