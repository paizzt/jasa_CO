// Di dalam file: frontend/src/main.jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';


import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from './HomePage.jsx';
import LoginPage from './LoginPage.jsx';

import ProductDetailPage from './ProductDetailPage.jsx';
import RegisterPage from './RegisterPage.jsx';
import AddProductPage from './AddProductPage.jsx';

// 1. IMPORT HALAMAN BARU
import DashboardPage from './DashboardPage.jsx';
import JasaCoPage from './JasaCoPage.jsx';

import { AuthProvider } from './AuthContext.jsx'; 
import AboutPage from './AboutPage.jsx';


ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<App />}>
            <Route index element={<HomePage />} />
            <Route path="login" element={<LoginPage />} />
            
            {/* 2. TAMBAHKAN ROUTE BARU DI SINI */}
            <Route path="dashboard" element={<DashboardPage />} />
            <Route path="register" element={<RegisterPage />} />
            <Route path="jasa-co" element={<JasaCoPage />} />
            <Route path="products/:id" element={<ProductDetailPage />} />
            <Route path="add-product" element={<AddProductPage />} />
            <Route path="about" element={<AboutPage />} />
          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
