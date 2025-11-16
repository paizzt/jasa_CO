// Di dalam file: frontend/src/Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
  // Dapatkan tahun saat ini secara dinamis
  const currentYear = new Date().getFullYear(); 

  return (
    <footer className="bg-gray-800 text-gray-300 mt-16">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Kolom 1: Tentang */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Marketplace </h3>
            <p className="text-sm">
              Platform perbandingan harga dan jasa checkout terpercaya Anda. Belanja cerdas, hemat waktu, dan dapatkan penawaran terbaik.
            </p>
          </div>

          {/* Kolom 2: Link Navigasi Cepat */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Navigasi</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-white hover:underline">Home</Link></li>
              <li><Link to="/about" className="hover:text-white hover:underline">Tentang Kami</Link></li>
              <li><Link to="/register" className="hover:text-white hover:underline">Daftar</Link></li>
              <li><Link to="/login" className="hover:text-white hover:underline">Login</Link></li>
            </ul>
          </div>

          {/* Kolom 3: Kontak (Contoh) */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Hubungi Kami</h3>
            <ul className="space-y-2 text-sm">
              <li>Email: dppl@marketplace.com</li>
              <li>Telepon: (021) 5345723642</li>
              <li>Alamat: samata, Indonesia</li>
            </ul>
          </div>

        </div>

        {/* Bagian Bawah Footer (Hak Cipta) */}
        <div className="mt-8 pt-8 border-t border-gray-700 text-center text-sm">
          <p>&copy; {currentYear} DPPL. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;