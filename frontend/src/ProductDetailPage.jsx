// Di dalam file: frontend/src/ProductDetailPage.jsx
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import axiosInstance from './utils/axiosInstance';
import { useAuth } from './AuthContext';


function ProductDetailPage() {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await axios.get(`http://127.0.0.1:8000/api/store/products/${id}/`);
        setProduct(response.data);
      } catch (err) {
        console.error("Gagal ambil detail produk:", err);
        setError('Gagal memuat produk.');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleCheckout = async (checkoutType) => {
    if (!user) {
      alert("Anda harus login untuk checkout.");
      navigate('/login');
      return;
    }
    
    if (user.role !== 'PEMBELI') {
      alert("Hanya role Pembeli yang bisa checkout.");
      return;
    }

    if (!window.confirm(`Anda akan checkout ${product.name} menggunakan ${checkoutType === 'JASA_CO' ? 'Jasa Admin' : 'Checkout Sendiri'}. Lanjutkan?`)) {
      return;
    }

    const orderData = {
      checkout_type: checkoutType,
      items: [{ product_id: product.id, quantity: 1 }]
    };

    try {
      await axiosInstance.post('/orders/checkout/', orderData);
      alert('Checkout berhasil! Order Anda sedang diproses.');
      navigate('/');
    } catch (err) {
      console.error("Gagal checkout:", err);
      alert("Terjadi kesalahan saat checkout.");
    }
  };

  if (loading) return <div className="text-center p-10">Memuat...</div>;
  if (error) return <div className="text-center p-10 text-red-500">{error}</div>;
  if (!product) return <div className="text-center p-10">Produk tidak ditemukan.</div>;

  return (
    // Kartu Kontainer Utama
    <div className="bg-white rounded-lg shadow-md overflow-hidden max-w-4xl mx-auto">
      <img 
        src={product.image_url || 'https://via.placeholder.com/800x400?text=No+Image'} 
        alt={product.name}
        className="w-full h-64 object-cover" // Style gambar detail
      />
      <div className="p-8">
        
        {/* Judul Produk */}
        <h1 className="text-3xl font-bold text-gray-800 mb-4">{product.name}</h1>
        
        {/* Deskripsi */}
        <p className="text-gray-600 mb-6">{product.description || "Tidak ada deskripsi untuk produk ini."}</p>
        
        {/* Harga Kami */}
        <h3 className="text-2xl font-bold text-gray-900 mb-4">
          Harga Kami: Rp {parseFloat(product.base_price).toLocaleString('id-ID')}
        </h3>

        {/* Perbandingan Harga */}
        {product.links && product.links.length > 0 && (
          <div className="mb-6 p-4 bg-gray-50 rounded-md border border-gray-200">
            <strong className="text-base font-semibold text-gray-700">Perbandingan Harga:</strong>
            <div className="mt-3 space-y-2">
              {product.links.map(link => (
                <div key={link.id} className="flex justify-between text-sm">
                  <span className="text-gray-500">{link.marketplace}:</span>
                  <a 
                    href={link.url} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="font-semibold text-gray-800 hover:text-blue-500 hover:underline"
                  >
                    Rp {parseFloat(link.scraped_price).toLocaleString('id-ID')}
                  </a>
                </div>
              ))}
            </div>
          </div>
        )}
        
        {/* Tombol Checkout */}
        <div className="mt-8 pt-6 border-t border-gray-200">
          <h2 className="text-xl font-semibold mb-4 text-gray-800">Opsi Checkout</h2>
          <p className="text-sm text-gray-600 mb-4">Silakan pilih metode checkout Anda:</p>
          <div className="flex flex-col sm:flex-row">
            <button 
              className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-md focus:outline-none focus:shadow-outline mb-3 sm:mb-0 sm:mr-4 disabled:bg-gray-400"
              onClick={() => handleCheckout('JASA_CO')}
              disabled={!user || user.role !== 'PEMBELI'}
            >
              Gunakan Jasa Checkout Admin
            </button>
            <button 
              className="w-full sm:w-auto bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-3 px-6 rounded-md focus:outline-none focus:shadow-outline disabled:bg-gray-400"
              onClick={() => handleCheckout('SELF')}
              disabled={!user || user.role !== 'PEMBELI'}
            >
              Checkout Sendiri
            </button>
          </div>
          {!user && (
             <p className="text-red-500 text-sm mt-4">Anda harus <Link to="/login" className="font-bold hover:underline">login</Link> untuk checkout.</p>
          )}
          {user && user.role !== 'PEMBELI' && (
             <p className="text-red-500 text-sm mt-4">Hanya Pembeli yang bisa checkout.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProductDetailPage;