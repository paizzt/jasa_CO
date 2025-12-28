// Di dalam file: frontend/src/App.jsx
import React, { useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from './AuthContext';
import Footer from './Footer.jsx';

function App() {
  const { user, logoutUser } = useAuth();
  const location = useLocation(); // Untuk mendeteksi halaman aktif
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Fungsi helper untuk mengecek link aktif
  const isActive = (path) => {
    return location.pathname === path ? "text-blue-600 font-bold" : "text-gray-600 hover:text-blue-600";
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 font-sans">
      
      {/* === MODERN NAVBAR === */}
      <nav className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-gray-100 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            
            {/* 1. LOGO & BRAND */}
            <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer">
              <Link to="/" className="flex items-center gap-2 group">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg group-hover:shadow-blue-500/30 transition-all duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                  </svg>
                </div>
                <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600">
                  Market<span className="text-blue-600">Boost</span>
                </span>
              </Link>
            </div>

            {/* 2. DESKTOP NAVIGATION (Tengah) */}
            <div className="hidden md:flex items-center space-x-8">
              <Link to="/" className={`${isActive('/')} text-sm font-medium transition-colors duration-200`}>
                Home
              </Link>
              <Link to="/about" className={`${isActive('/about')} text-sm font-medium transition-colors duration-200`}>
                Tentang Kami
              </Link>
              
              {/* Menu Khusus Admin */}
              {user && user.role === 'ADMIN' && (
                <>
                  <Link to="/dashboard" className={`${isActive('/dashboard')} text-sm font-medium text-purple-600 hover:text-purple-800`}>
                    Dashboard
                  </Link>
                  <Link to="/add-product" className={`${isActive('/add-product')} text-sm font-medium text-green-600 hover:text-green-800`}>
                    + Produk
                  </Link>
                </>
              )}

              {/* Menu Khusus Jasa CO */}
              {user && user.role === 'JASA_CHECKOUT' && (
                <Link to="/jasa-co" className={`${isActive('/jasa-co')} text-sm font-medium text-orange-600 hover:text-orange-800`}>
                  Pekerjaan Saya
                </Link>
              )}
            </div>

            {/* 3. USER ACTIONS (Kanan) */}
            <div className="hidden md:flex items-center gap-4">
              {user ? (
                <div className="flex items-center gap-4">
                  <div className="text-right hidden lg:block">
                    <p className="text-sm font-bold text-gray-800">Halo, {user.nama_lengkap || user.email}</p>
                    <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">{user.role.replace('_', ' ')}</p>
                  </div>
                  <button 
                    onClick={logoutUser}
                    className="bg-gray-100 hover:bg-red-50 text-gray-600 hover:text-red-600 px-5 py-2.5 rounded-full text-sm font-bold transition-all duration-300 border border-transparent hover:border-red-200"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <>
                  <Link to="/login" className="text-gray-600 hover:text-blue-600 font-bold text-sm px-4">
                    Masuk
                  </Link>
                  <Link 
                    to="/register" 
                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-full text-sm font-bold shadow-md hover:shadow-blue-500/30 transition-all transform hover:-translate-y-0.5"
                  >
                    Daftar
                  </Link>
                </>
              )}
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-gray-600 hover:text-blue-600 p-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isMobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 px-4 pt-2 pb-4 shadow-lg">
            <div className="flex flex-col space-y-3 mt-2">
              <Link to="/" className="text-gray-600 font-medium py-2">Home</Link>
              <Link to="/about" className="text-gray-600 font-medium py-2">Tentang Kami</Link>
              {user && (
                 <button onClick={logoutUser} className="text-left text-red-600 font-bold py-2">Logout</button>
              )}
              {!user && (
                <>
                  <Link to="/login" className="text-gray-600 font-medium py-2">Masuk</Link>
                  <Link to="/register" className="text-blue-600 font-bold py-2">Daftar</Link>
                </>
              )}
            </div>
          </div>
        )}
      </nav>

      {/* Konten Halaman */}
      <main className="max-w-7xl mx-auto p-4 w-full flex-grow mt-6">
        <Outlet /> 
      </main>

      <Footer />
      
    </div>
  );
}

export default App;