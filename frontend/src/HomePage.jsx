// Di dalam file: frontend/src/HomePage.jsx

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function HomePage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  // Fungsi untuk mengambil produk
  const fetchProducts = async (categoryId, search) => {
    setLoading(true);
    try {
      // Gunakan URLSearchParams untuk membuat query string
      const params = new URLSearchParams();
      if (categoryId) {
        params.append('category', categoryId);
      }
      if (search) {
        params.append('search', search);
      }
      
      const url = `http://127.0.0.1:8000/api/store/products/?${params.toString()}`;
      
      const response = await axios.get(url);
      setProducts(response.data);
    } catch (error) {
      console.error("Gagal mengambil data produk:", error);
    } finally {
      setLoading(false);
    }
  };
  
  // Ambil kategori saat halaman pertama kali dimuat
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axios.get('http://127.0.0.1:8000/api/store/categories/');
        setCategories(response.data);
      } catch (error) {
        console.error("Gagal mengambil kategori:", error);
      }
    };
    
    fetchCategories();
    fetchProducts('', ''); // Ambil semua produk saat pertama kali
  }, []); // [] = Hanya berjalan sekali saat load

  // Handler untuk form pencarian
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchProducts(selectedCategory, searchTerm);
  };

  // Handler untuk filter dropdown
  const handleCategoryChange = (e) => {
    const newCategoryId = e.target.value;
    setSelectedCategory(newCategoryId);
    fetchProducts(newCategoryId, searchTerm);
  };

  // Tampilan loading awal (sebelum kategori dimuat)
  if (loading && categories.length === 0) {
    return <div className="text-center p-10">Memuat data...</div>;
  }

  return (
    <div>
      {/* --- HERO UNIT (BANNER) --- */}
      <div className="bg-white shadow-md rounded-lg p-8 md:p-12 mb-8 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-blue-600 mb-4">
          Belanja Cerdas, Harga Terbaik.
        </h1>
        <p className="text-lg text-gray-700 mb-6 max-w-2xl mx-auto">
          Kami membandingkan harga dari ribuan toko online dan menyediakan Jasa Checkout (Jastip) agar Anda selalu mendapatkan penawaran termurah.
        </p>
        <Link 
          to="/about" 
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-md text-lg transition-colors"
        >
          Pelajari Lebih Lanjut
        </Link>
      </div>
      
      {/* --- FORM FILTER & SEARCH --- */}
      <div className="bg-white shadow-md rounded-lg p-4 mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Form Pencarian */}
          <form onSubmit={handleSearchSubmit} className="flex-grow">
            <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-1">
              Cari Produk
            </label>
            <div className="flex">
              <input type="text" id="search" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
                     placeholder="Cari nama atau deskripsi..."
                     className="w-full px-3 py-2 border border-gray-300 rounded-l-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"/>
              <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-r-md focus:outline-none focus:shadow-outline">
                Cari
              </button>
            </div>
          </form>
          {/* Dropdown Kategori */}
          <div className="w-full md:w-1/3">
            <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">
              Filter Kategori
            </label>
            <select id="category" name="category" onChange={handleCategoryChange} value={selectedCategory}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500">
              <option value="">Semua Kategori</option>
              {categories.map(cat => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
          </div>
        </div>
      </div>
      {/* -------------------- */}

      <h2 className="text-2xl font-semibold text-gray-700 mb-4">Daftar Produk:</h2>
      
      {/* --- BAGIAN TAMPILAN PRODUK --- */}
      {loading ? (
        <div className="text-center p-10">Memuat produk...</div>
      ) : products.length === 0 ? (
        <p className="text-gray-500">Produk tidak ditemukan.</p>
      ) : (
        // INI KODE KARTU YANG SUDAH DIPERBAIKI (TIDAK ADA '...')
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map(product => (
            <div 
              key={product.id} 
              className="bg-white rounded-lg shadow-md overflow-hidden transition-shadow duration-300 hover:shadow-xl"
            >
              <Link to={`/products/${product.id}`}>
                <img 
                  src={product.image_url || 'https://via.placeholder.com/300x200?text=No+Image'} 
                  alt={product.name}
                  className="w-full h-48 object-cover"
                />
              </Link>
              <div className="p-5">
                <Link 
                  to={`/products/${product.id}`} 
                  className="text-xl font-semibold text-blue-600 hover:underline"
                >
                  {product.name}
                </Link>
                <p className="text-lg text-gray-900 font-bold my-2">
                  Rp {parseFloat(product.base_price).toLocaleString('id-ID')}
                </p>
                {product.links && product.links.length > 0 && (
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <strong className="text-sm text-gray-600">Perbandingan Harga:</strong>
                    <div className="mt-2 space-y-1">
                      {product.links.map(link => (
                        <div key={link.id} className="flex justify-between text-sm">
                          <span className="text-gray-500">{link.marketplace}:</span>
                          <span className="font-semibold text-gray-800">
                            Rp {parseFloat(link.scraped_price).toLocaleString('id-ID')}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default HomePage;