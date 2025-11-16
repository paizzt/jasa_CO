// Di dalam file: frontend/src/App.jsx
import React from 'react';
import { Link, Outlet } from 'react-router-dom';
import { useAuth } from './AuthContext';
import Footer from './Footer.jsx';

function App() {
  const { user, logoutUser } = useAuth();

  return (
    // Beri warna latar abu-abu
    <div className="min-h-screen flex flex-col bg-gray-100">

      {/* --- NAVBAR BARU DENGAN TAILWIND --- */}
      <nav className="bg-white shadow-md">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex justify-between items-center h-16">

            {/* Navigasi Kiri (Role-based) */}
            <div className="flex space-x-4">
              <Link to="/" className="text-gray-700 hover:text-blue-500 px-3 py-2 rounded-md text-sm font-medium">Home</Link>
              <Link to="/about" className="text-gray-700 hover:text-blue-500 px-3 py-2 rounded-md text-sm font-medium">Tentang Kami</Link>
              {user && user.role === 'ADMIN' && (
                <>
                <Link to="/dashboard" className="text-red-600 hover:bg-red-50 px-3 py-2 rounded-md text-sm font-medium">
                  Dashboard Admin
                </Link>
                {/* <Link to="/add-product" className="text-green-600 hover:bg-green-50 px-3 py-2 rounded-md text-sm font-medium">
                    + Tambah Produk
                  </Link> */}
                  </>
              )}
              {user && user.role === 'JASA_CHECKOUT' && (
                <Link to="/jasa-co" className="text-blue-600 hover:bg-blue-50 px-3 py-2 rounded-md text-sm font-medium">
                  Pekerjaan Jasa CO
                </Link>
              )}
            </div>

            {/* Navigasi Kanan (Auth-based) */}
            <div className="flex items-center space-x-4">
              {user ? (
                <>
                  <span className="text-gray-700 text-sm">
                    Halo, {user.nama_lengkap || user.email}!
                  </span>
                  {/* Tombol Logout baru */}
                  <button 
                    onClick={logoutUser} 
                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded-md text-sm font-medium"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="text-gray-700 hover:text-blue-500 px-3 py-2 rounded-md text-sm font-medium">Login</Link>
                  <Link to="/register" className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-2 rounded-md text-sm font-medium">
                    Daftar
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Konten Halaman */}
      <main className="max-w-6xl mx-auto p-4 w-full flex-grow">
        <Outlet /> 
      </main>
              <Footer />
    </div>
  );
}

export default App;