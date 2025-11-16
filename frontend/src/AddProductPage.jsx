// Di dalam file: frontend/src/AddProductPage.jsx
import React, { useState, useEffect } from 'react';
import axiosInstance from './utils/axiosInstance';
import { useAuth } from './AuthContext';
import { useNavigate } from 'react-router-dom';

function AddProductPage() {
  const [categories, setCategories] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    base_price: '',
    category: '', // Ini akan menyimpan ID kategori
    image_url: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { user } = useAuth();
  const navigate = useNavigate();

  // 1. Ambil daftar kategori saat halaman dimuat
  useEffect(() => {
    if (user?.role !== 'ADMIN') return; // Hanya admin yg boleh fetch

    const fetchCategories = async () => {
      try {
        const response = await axiosInstance.get('/store/categories/');
        setCategories(response.data);
        // Set kategori default jika ada
        if (response.data.length > 0) {
          setFormData(prev => ({ ...prev, category: response.data[0].id }));
        }
      } catch (err) {
        console.error("Gagal mengambil kategori:", err);
        setError("Gagal memuat kategori. Coba refresh.");
      }
    };
    fetchCategories();
  }, [user]);

  // 2. Fungsi untuk handle perubahan form
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // 3. Fungsi untuk submit form
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Panggil API POST untuk membuat produk baru
      await axiosInstance.post('/store/products/', {
        ...formData,
        // Pastikan base_price adalah angka jika API memerlukannya
        base_price: parseFloat(formData.base_price) 
      });

      setLoading(false);
      alert('Produk baru berhasil ditambahkan!');
      navigate('/'); // Arahkan kembali ke Home

    } catch (err) {
      setLoading(false);
      console.error("Gagal menambah produk:", err.response.data);
      setError(`Gagal menambah produk: ${JSON.stringify(err.response.data)}`);
    }
  };

  // 4. Proteksi Halaman
  if (user?.role !== 'ADMIN') {
    return <div className="text-center p-10 text-red-500">Akses Ditolak. Halaman ini hanya untuk Admin.</div>;
  }

  return (
    <div className="flex items-center justify-center py-12 px-4">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-2xl">
        <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">Tambah Produk Baru</h2>

        <form onSubmit={handleSubmit}>
          {/* Nama Produk */}
          <div className="mb-4">
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Nama Produk</label>
            <input type="text" name="name" id="name" value={formData.name} onChange={handleChange} required
                   className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" />
          </div>

          {/* Deskripsi */}
          <div className="mb-4">
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">Deskripsi</label>
            <textarea name="description" id="description" value={formData.description} onChange={handleChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            {/* Harga Dasar */}
            <div>
              <label htmlFor="base_price" className="block text-sm font-medium text-gray-700 mb-1">Harga Dasar (Rp)</label>
              <input type="number" name="base_price" id="base_price" value={formData.base_price} onChange={handleChange} required
                     className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" />
            </div>

            {/* Kategori */}
            <div>
              <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">Kategori</label>
              <select name="category" id="category" value={formData.category} onChange={handleChange} required
                      className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500">
                {categories.length === 0 ? (
                  <option disabled>Memuat kategori...</option>
                ) : (
                  categories.map(cat => (
                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                  ))
                )}
              </select>
            </div>
          </div>

          {/* Image URL */}
          <div className="mb-6">
            <label htmlFor="image_url" className="block text-sm font-medium text-gray-700 mb-1">URL Gambar (Opsional)</label>
            <input type="text" name="image_url" id="image_url" value={formData.image_url} onChange={handleChange}
                   className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" />
          </div>

          {error && <p className="text-red-500 text-sm text-center mb-4">{error}</p>}

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-md focus:outline-none focus:shadow-outline disabled:bg-gray-400"
          >
            {loading ? 'Menyimpan...' : 'Tambah Produk'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddProductPage;